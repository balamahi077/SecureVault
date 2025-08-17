import flask
import cv2
import numpy as np
import base64
import json
import hashlib
from flask_cors import CORS
import os
from datetime import datetime
import pickle
import face_recognition  # Add this for better face recognition
from cryptography.fernet import Fernet
import requests

# --- Configuration ---
app = flask.Flask(__name__)
CORS(app)

# Camera configuration
CAMERA_INDEX = 0  # Use 0 for Raspberry Pi camera, or try 1 if not working
CAMERA_WIDTH = 640
CAMERA_HEIGHT = 480

# Face storage configuration
FACE_DATA_DIR = "/home/pi/face_data"
ENCRYPTED_FACES_DIR = "/home/pi/encrypted_faces"
TEMP_DIR = "/home/pi/temp"

# Create directories if they don't exist
for directory in [FACE_DATA_DIR, ENCRYPTED_FACES_DIR, TEMP_DIR]:
    os.makedirs(directory, exist_ok=True)

# Initialize camera with better error handling
def initialize_camera():
    """Initialize camera with multiple fallback options"""
    camera_sources = [
        0,  # Default camera
        1,  # Secondary camera
        '/dev/video0',  # Direct device path
        'http://localhost:8080/video'  # IP camera fallback
    ]
    
    for source in camera_sources:
        try:
            cap = cv2.VideoCapture(source)
            if cap.isOpened():
                # Test if we can read a frame
                ret, frame = cap.read()
                if ret:
                    cap.release()
                    print(f"Camera initialized successfully with source: {source}")
                    return source
                cap.release()
        except Exception as e:
            print(f"Failed to initialize camera with source {source}: {e}")
            continue
    
    raise Exception("No camera source available")

# Get working camera source
try:
    CAMERA_SOURCE = initialize_camera()
except Exception as e:
    print(f"Camera initialization failed: {e}")
    CAMERA_SOURCE = None

def capture_image():
    """Capture image from camera with better error handling"""
    if CAMERA_SOURCE is None:
        return None
        
    cap = cv2.VideoCapture(CAMERA_SOURCE)
    if not cap.isOpened():
        return None
    
    # Set camera properties
    cap.set(cv2.CAP_PROP_FRAME_WIDTH, CAMERA_WIDTH)
    cap.set(cv2.CAP_PROP_FRAME_HEIGHT, CAMERA_HEIGHT)
    cap.set(cv2.CAP_PROP_FPS, 30)
    
    # Warm up camera
    for _ in range(5):
        ret, frame = cap.read()
        if not ret:
            cap.release()
            return None
    
    # Capture final frame
    ret, frame = cap.read()
    cap.release()
    
    return frame if ret else None

def extract_face_encoding(image):
    """Extract face encoding using face_recognition library"""
    try:
        # Convert BGR to RGB
        rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        
        # Find face locations
        face_locations = face_recognition.face_locations(rgb_image)
        
        if len(face_locations) != 1:
            return None, "Please ensure only one face is visible"
        
        # Extract face encodings
        face_encodings = face_recognition.face_encodings(rgb_image, face_locations)
        
        if len(face_encodings) == 0:
            return None, "Could not extract face features"
        
        return face_encodings[0].tolist(), "Success"
        
    except Exception as e:
        return None, f"Face processing error: {str(e)}"

def encrypt_face_data(face_encoding, user_address):
    """Encrypt face encoding data"""
    try:
        # Generate encryption key from user address (in production, use more secure method)
        key = hashlib.sha256(user_address.encode()).digest()[:32]
        key_b64 = base64.urlsafe_b64encode(key)
        fernet = Fernet(key_b64)
        
        # Prepare face data
        face_data = {
            'encoding': face_encoding,
            'timestamp': datetime.now().isoformat(),
            'user_address': user_address,
            'version': '1.0'
        }
        
        # Encrypt the data
        encrypted_data = fernet.encrypt(json.dumps(face_data).encode())
        
        return encrypted_data, None
        
    except Exception as e:
        return None, f"Encryption error: {str(e)}"

def store_face_locally(user_address, encrypted_data):
    """Store encrypted face data locally as backup"""
    try:
        filename = f"{user_address[:10]}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.enc"
        filepath = os.path.join(ENCRYPTED_FACES_DIR, filename)
        
        with open(filepath, 'wb') as f:
            f.write(encrypted_data)
        
        return filepath
        
    except Exception as e:
        print(f"Local storage error: {e}")
        return None

@app.route('/health', methods=['GET'])
def health_check():
    """Enhanced health check endpoint"""
    camera_status = "available" if CAMERA_SOURCE is not None else "unavailable"
    
    # Test camera if available
    if CAMERA_SOURCE is not None:
        try:
            test_frame = capture_image()
            camera_working = test_frame is not None
        except:
            camera_working = False
    else:
        camera_working = False
    
    return flask.jsonify({
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "camera_status": camera_status,
        "camera_working": camera_working,
        "camera_source": str(CAMERA_SOURCE),
        "face_data_dir": FACE_DATA_DIR,
        "storage_available": os.path.exists(FACE_DATA_DIR)
    })

@app.route('/enroll', methods=['POST'])
def enroll():
    """Enhanced face enrollment endpoint"""
    try:
        print("Starting face enrollment...")
        
        # Get user address from request
        data = flask.request.get_json() or {}
        user_address = data.get('user_address', 'unknown')
        
        # Capture image from camera
        frame = capture_image()
        if frame is None:
            return flask.jsonify({
                "status": "error", 
                "message": "Failed to capture image from camera. Check camera connection."
            })
        
        # Extract face encoding
        face_encoding, message = extract_face_encoding(frame)
        if face_encoding is None:
            return flask.jsonify({
                "status": "error", 
                "message": message
            })
        
        # Encrypt face data
        encrypted_data, error = encrypt_face_data(face_encoding, user_address)
        if encrypted_data is None:
            return flask.jsonify({
                "status": "error", 
                "message": error
            })
        
        # Store locally as backup
        local_path = store_face_locally(user_address, encrypted_data)
        
        # Convert encrypted data to base64 for transmission
        encrypted_b64 = base64.b64encode(encrypted_data).decode('utf-8')
        
        print(f"Face enrolled successfully for user: {user_address[:10]}...")
        
        return flask.jsonify({
            "status": "success", 
            "encoding": face_encoding,  # For immediate use
            "encrypted_data": encrypted_b64,  # For IPFS storage
            "local_backup": local_path is not None,
            "message": "Face enrolled successfully"
        })
        
    except Exception as e:
        print(f"Enrollment error: {str(e)}")
        return flask.jsonify({
            "status": "error", 
            "message": f"Enrollment failed: {str(e)}"
        })

@app.route('/verify', methods=['POST'])
def verify():
    """Enhanced face verification endpoint"""
    try:
        print("Starting face verification...")
        
        # Get stored encoding from request
        data = flask.request.get_json()
        if not data or 'stored_encoding' not in data:
            return flask.jsonify({
                "status": "error", 
                "message": "No stored encoding provided"
            })
        
        stored_encoding = np.array(data['stored_encoding'])
        user_address = data.get('user_address', 'unknown')
        
        # Capture current image
        frame = capture_image()
        if frame is None:
            return flask.jsonify({
                "status": "error", 
                "message": "Failed to capture image from camera"
            })
        
        # Extract current face encoding
        current_encoding, message = extract_face_encoding(frame)
        if current_encoding is None:
            return flask.jsonify({
                "status": "error", 
                "message": message
            })
        
        current_encoding = np.array(current_encoding)
        
        # Calculate face distance (lower is better)
        face_distance = face_recognition.face_distance([stored_encoding], current_encoding)[0]
        similarity = 1 - face_distance  # Convert to similarity score
        
        # Threshold for face matching (adjust based on testing)
        threshold = 0.6  # face_recognition default is 0.6
        
        print(f"Face verification - Distance: {face_distance:.3f}, Similarity: {similarity:.3f}, Threshold: {threshold}")
        
        if face_distance <= threshold:
            return flask.jsonify({
                "status": "success", 
                "match": True,
                "similarity": float(similarity),
                "distance": float(face_distance),
                "message": "Face verification successful"
            })
        else:
            return flask.jsonify({
                "status": "success", 
                "match": False,
                "similarity": float(similarity),
                "distance": float(face_distance),
                "message": "Face verification failed - not a match"
            })
            
    except Exception as e:
        print(f"Verification error: {str(e)}")
        return flask.jsonify({
            "status": "error", 
            "message": f"Verification failed: {str(e)}"
        })

@app.route('/camera/test', methods=['GET'])
def test_camera():
    """Test camera and return sample image"""
    try:
        frame = capture_image()
        if frame is None:
            return flask.jsonify({
                "status": "error", 
                "message": "Camera not accessible"
            })
        
        # Encode image as base64
        _, buffer = cv2.imencode('.jpg', frame)
        img_base64 = base64.b64encode(buffer).decode('utf-8')
        
        return flask.jsonify({
            "status": "success",
            "message": "Camera working properly",
            "image": f"data:image/jpeg;base64,{img_base64}",
            "resolution": f"{frame.shape[1]}x{frame.shape[0]}"
        })
        
    except Exception as e:
        return flask.jsonify({
            "status": "error", 
            "message": f"Camera test failed: {str(e)}"
        })

@app.route('/faces/backup', methods=['GET'])
def list_face_backups():
    """List locally stored face backups"""
    try:
        backups = []
        for filename in os.listdir(ENCRYPTED_FACES_DIR):
            if filename.endswith('.enc'):
                filepath = os.path.join(ENCRYPTED_FACES_DIR, filename)
                stat = os.stat(filepath)
                backups.append({
                    'filename': filename,
                    'size': stat.st_size,
                    'created': datetime.fromtimestamp(stat.st_ctime).isoformat()
                })
        
        return flask.jsonify({
            "status": "success",
            "backups": backups,
            "total": len(backups)
        })
        
    except Exception as e:
        return flask.jsonify({
            "status": "error",
            "message": str(e)
        })

if __name__ == '__main__':
    print("Starting Enhanced Raspberry Pi Face Recognition Server...")
    print(f"Camera source: {CAMERA_SOURCE}")
    print(f"Face data directory: {FACE_DATA_DIR}")
    print(f"Encrypted faces directory: {ENCRYPTED_FACES_DIR}")
    print("Make sure camera is connected and enabled!")
    
    # Run on all interfaces so it's accessible from other devices
    app.run(host='0.0.0.0', port=5000, debug=True)
