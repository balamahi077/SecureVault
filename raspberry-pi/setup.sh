#!/bin/bash

# Enhanced Raspberry Pi Zero W Setup Script for Face Recognition System
# Run this script on your Raspberry Pi Zero W

echo "Setting up Enhanced Raspberry Pi Zero W for Face Recognition System..."

# Update system
echo "Updating system packages..."
sudo apt-get update && sudo apt-get upgrade -y

# Install Python and pip
echo "Installing Python dependencies..."
sudo apt-get install -y python3 python3-pip python3-venv python3-dev

# Install system dependencies for OpenCV and face recognition
echo "Installing system dependencies..."
sudo apt-get install -y \
    build-essential \
    cmake \
    pkg-config \
    libjpeg-dev \
    libtiff5-dev \
    libjasper-dev \
    libpng-dev \
    libavcodec-dev \
    libavformat-dev \
    libswscale-dev \
    libv4l-dev \
    libxvidcore-dev \
    libx264-dev \
    libfontconfig1-dev \
    libcairo2-dev \
    libgdk-pixbuf2.0-dev \
    libpango1.0-dev \
    libgtk2.0-dev \
    libgtk-3-dev \
    libatlas-base-dev \
    gfortran \
    libhdf5-dev \
    libhdf5-serial-dev \
    libhdf5-103 \
    libqtgui4 \
    libqtwebkit4 \
    libqt4-test \
    python3-pyqt5 \
    libopenblas-dev \
    liblapack-dev \
    libblas-dev

# Enable camera and I2C
echo "Enabling camera module..."
sudo raspi-config nonint do_camera 0
sudo raspi-config nonint do_i2c 0

# Add camera modules to boot config
echo "Configuring camera in boot config..."
if ! grep -q "start_x=1" /boot/config.txt; then
    echo "start_x=1" | sudo tee -a /boot/config.txt
fi
if ! grep -q "gpu_mem=128" /boot/config.txt; then
    echo "gpu_mem=128" | sudo tee -a /boot/config.txt
fi

# Create project directory
echo "Creating project directory..."
mkdir -p /home/pi/face-recognition-storage
cd /home/pi/face-recognition-storage

# Create data directories
mkdir -p face_data encrypted_faces temp logs

# Create virtual environment
echo "Creating Python virtual environment..."
python3 -m venv face_recognition_env
source face_recognition_env/bin/activate

# Upgrade pip
pip install --upgrade pip setuptools wheel

# Install Python packages
echo "Installing Python packages (this may take a while on Pi Zero)..."
pip install flask flask-cors

# Install OpenCV (pre-compiled for faster installation)
pip install opencv-python-headless

# Install face recognition dependencies
pip install numpy
pip install Pillow
pip install dlib  # This may take 30+ minutes on Pi Zero
pip install face-recognition

# Install cryptography for encryption
pip install cryptography

# Install additional utilities
pip install requests python-dotenv

# Create configuration file
echo "Creating configuration file..."
cat > config.py << EOF
import os

# Camera Configuration
CAMERA_INDEX = 0
CAMERA_WIDTH = 640
CAMERA_HEIGHT = 480
CAMERA_FPS = 30

# Storage Configuration
BASE_DIR = "/home/pi/face-recognition-storage"
FACE_DATA_DIR = os.path.join(BASE_DIR, "face_data")
ENCRYPTED_FACES_DIR = os.path.join(BASE_DIR, "encrypted_faces")
TEMP_DIR = os.path.join(BASE_DIR, "temp")
LOGS_DIR = os.path.join(BASE_DIR, "logs")

# Security Configuration
FACE_MATCH_THRESHOLD = 0.6
ENCRYPTION_KEY_LENGTH = 32

# Server Configuration
SERVER_HOST = "0.0.0.0"
SERVER_PORT = 5000
DEBUG_MODE = True
EOF

# Create logging configuration
echo "Setting up logging..."
cat > logging_config.py << EOF
import logging
import os
from datetime import datetime

def setup_logging():
    log_dir = "/home/pi/face-recognition-storage/logs"
    os.makedirs(log_dir, exist_ok=True)
    
    log_filename = f"face_recognition_{datetime.now().strftime('%Y%m%d')}.log"
    log_path = os.path.join(log_dir, log_filename)
    
    logging.basicConfig(
        level=logging.INFO,
        format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
        handlers=[
            logging.FileHandler(log_path),
            logging.StreamHandler()
        ]
    )
    
    return logging.getLogger(__name__)
EOF

# Create camera test script
echo "Creating camera test script..."
cat > test_camera.py << EOF
#!/usr/bin/env python3
import cv2
import sys

def test_camera():
    print("Testing camera connection...")
    
    # Try different camera indices
    for i in range(3):
        print(f"Trying camera index {i}...")
        cap = cv2.VideoCapture(i)
        
        if cap.isOpened():
            ret, frame = cap.read()
            if ret:
                print(f"✓ Camera {i} working! Resolution: {frame.shape[1]}x{frame.shape[0]}")
                cap.release()
                return i
            else:
                print(f"✗ Camera {i} opened but can't read frames")
        else:
            print(f"✗ Camera {i} not available")
        
        cap.release()
    
    print("✗ No working camera found!")
    return None

if __name__ == "__main__":
    working_camera = test_camera()
    if working_camera is not None:
        print(f"\nUse camera index {working_camera} in your configuration")
        sys.exit(0)
    else:
        print("\nPlease check camera connection and try again")
        sys.exit(1)
EOF

chmod +x test_camera.py

# Create systemd service for auto-start
echo "Creating systemd service..."
sudo tee /etc/systemd/system/face-recognition.service > /dev/null <<EOF
[Unit]
Description=Face Recognition Server
After=network.target

[Service]
Type=simple
User=pi
WorkingDirectory=/home/pi/face-recognition-storage
Environment=PATH=/home/pi/face-recognition-storage/face_recognition_env/bin
ExecStart=/home/pi/face-recognition-storage/face_recognition_env/bin/python pi_server.py
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
EOF

# Create startup script
echo "Creating startup script..."
cat > start_server.sh << EOF
#!/bin/bash
cd /home/pi/face-recognition-storage
source face_recognition_env/bin/activate
python pi_server.py
EOF

chmod +x start_server.sh

# Create backup script
echo "Creating backup script..."
cat > backup_faces.sh << EOF
#!/bin/bash
BACKUP_DIR="/home/pi/face_backups"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="face_backup_\$DATE.tar.gz"

mkdir -p \$BACKUP_DIR
tar -czf "\$BACKUP_DIR/\$BACKUP_FILE" encrypted_faces/ face_data/

echo "Backup created: \$BACKUP_DIR/\$BACKUP_FILE"
EOF

chmod +x backup_faces.sh

# Set up log rotation
echo "Setting up log rotation..."
sudo tee /etc/logrotate.d/face-recognition > /dev/null <<EOF
/home/pi/face-recognition-storage/logs/*.log {
    daily
    missingok
    rotate 7
    compress
    delaycompress
    notifempty
    copytruncate
}
EOF

# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable face-recognition.service

echo "Setup complete!"
echo ""
echo "IMPORTANT: Please reboot your Raspberry Pi to ensure camera is enabled."
echo ""
echo "After reboot:"
echo "1. Test camera: python3 test_camera.py"
echo "2. Start server manually: ./start_server.sh"
echo "3. Or start as service: sudo systemctl start face-recognition"
echo ""
echo "Server will be available at: http://YOUR_PI_IP:5000"
echo "Find your Pi's IP address with: hostname -I"
echo ""
echo "Directories created:"
echo "- Face data: /home/pi/face-recognition-storage/face_data"
echo "- Encrypted faces: /home/pi/face-recognition-storage/encrypted_faces"
echo "- Logs: /home/pi/face-recognition-storage/logs"
