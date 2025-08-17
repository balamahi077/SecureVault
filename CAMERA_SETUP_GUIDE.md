# Raspberry Pi Camera Setup Guide

## Hardware Connection

### For Raspberry Pi Camera Module:
1. **Power off** your Raspberry Pi completely
2. **Locate the camera connector** on your Pi (between HDMI and audio jack)
3. **Lift the plastic clip** gently
4. **Insert the ribbon cable** with contacts facing away from the HDMI port
5. **Press down the plastic clip** to secure the cable
6. **Power on** your Raspberry Pi

### For USB Camera:
1. Simply plug the USB camera into any available USB port
2. The system will auto-detect it

## Software Configuration

### 1. Enable Camera Interface
\`\`\`bash
sudo raspi-config
\`\`\`
- Navigate to "Interfacing Options"
- Select "Camera"
- Choose "Yes" to enable
- Reboot when prompted

### 2. Test Camera Connection
\`\`\`bash
# Test with raspistill (for Pi camera module)
raspistill -o test.jpg

# Test with our script
cd /home/pi/face-recognition-storage
python3 test_camera.py
\`\`\`

### 3. Check Camera Status
\`\`\`bash
vcgencmd get_camera
# Should return: supported=1 detected=1

# List video devices
ls /dev/video*
# Should show /dev/video0 or similar
\`\`\`

## Face Data Storage Architecture

### 1. **Local Storage (Raspberry Pi)**
\`\`\`
/home/pi/face-recognition-storage/
├── face_data/           # Raw face encodings (temporary)
├── encrypted_faces/     # Encrypted face data (backup)
├── temp/               # Temporary processing files
└── logs/               # System logs
\`\`\`

### 2. **Decentralized Storage (IPFS)**
- **Encrypted face encodings** stored on IPFS
- **Only encrypted data** leaves the Raspberry Pi
- **Pinned on multiple nodes** for redundancy

### 3. **Blockchain Storage (Ethereum)**
- **IPFS hash references** stored in smart contract
- **User wallet addresses** linked to face data
- **Access control** managed by smart contracts

## Security Architecture

### Face Data Flow:
1. **Capture** → Raspberry Pi camera
2. **Process** → Extract face encoding locally
3. **Encrypt** → AES-256 encryption with user-derived key
4. **Store Locally** → Encrypted backup on Pi
5. **Upload to IPFS** → Encrypted data only
6. **Record on Blockchain** → IPFS hash + metadata

### Encryption Details:
```python
# Key derivation from user wallet address
key = hashlib.sha256(user_address.encode()).digest()[:32]

# Face data structure
face_data = {
    'encoding': face_encoding,      # 128-dimensional vector
    'timestamp': datetime.now(),
    'user_address': user_address,
    'version': '1.0'
}

# Encryption
encrypted_data = fernet.encrypt(json.dumps(face_data).encode())
