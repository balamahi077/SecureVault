# Using Face Recognition Access for Metamask Integrated Decentralized Cloud Storage

A comprehensive final year project that combines IoT, blockchain, and decentralized storage technologies to create a secure, biometric-authenticated file storage system.

## 🏗️ Architecture

- **Raspberry Pi Zero W**: Face recognition and biometric authentication
- **Smart Contracts**: Ethereum-based decentralized storage metadata
- **IPFS**: Decentralized file storage
- **React/Next.js**: Web interface with MetaMask integration

## 🚀 Features

- **Biometric Authentication**: Face recognition using Raspberry Pi camera
- **Decentralized Storage**: Files stored on IPFS with blockchain metadata
- **MetaMask Integration**: Wallet-based user authentication
- **Secure Access**: Face verification required for file access
- **File Management**: Upload, download, and delete files
- **Real-time Status**: Live monitoring of system components

## 📋 Hardware Requirements

- Raspberry Pi Zero W
- Raspberry Pi Camera Module
- 8GB+ MicroSD Card
- 5V, 2A Micro-USB Power Supply

## 🛠️ Technology Stack

### Backend (Raspberry Pi)
- Python 3.x
- Flask (Web server)
- OpenCV (Computer vision)
- NumPy (Numerical computing)

### Blockchain
- Solidity (Smart contracts)
- Hardhat (Development framework)
- Ethers.js (Blockchain interaction)

### Frontend
- Next.js 14 (React framework)
- TypeScript
- Tailwind CSS
- shadcn/ui components

### Storage
- IPFS (Decentralized storage)
- Pinata (IPFS pinning service)

## 🔧 Setup Instructions

### 1. Raspberry Pi Setup

1. Flash Raspberry Pi OS Lite to SD card
2. Enable SSH and camera in `raspi-config`
3. Run the setup script:

\`\`\` bash
chmod +x raspberry-pi/setup.sh
./raspberry-pi/setup.sh
\`\`\`

4. Copy `pi_server.py` to your Pi and run:

\`\`\`bash
python pi_server.py
\`\`\`

### 2. Smart Contract Deployment

1. Install dependencies:

\`\`\`bash
cd smart-contracts
npm install
\`\`\`

2. Configure environment variables:

\`\`\`bash
cp .env.example .env
# Edit .env with your configuration
\`\`\`

3. Deploy to testnet:

\`\`\`bash
npm run deploy:sepolia
\`\`\`

### 3. Frontend Setup

1. Install dependencies:

\`\`\`bash
npm install
\`\`\`

2. Configure environment variables:

\`\`\`bash
cp .env.example .env.local
# Update with your contract address and API keys
\`\`\`

3. Run development server:

\`\`\`bash
npm run dev
\`\`\`

## 📱 Usage

### Initial Setup
1. Connect MetaMask wallet
2. Ensure Raspberry Pi is online
3. Enroll your face using the camera

### File Operations
1. Verify your identity with face recognition
2. Upload files to decentralized storage
3. Download or delete files as needed

## 🔒 Security Features

- **Biometric Authentication**: Face recognition prevents unauthorized access
- **Decentralized Storage**: No single point of failure
- **Blockchain Verification**: Immutable access logs
- **Encrypted Metadata**: Face encodings encrypted before IPFS storage

## 🧪 Testing

### Smart Contract Tests
\`\`\`bash
cd smart-contracts
npm run test
\`\`\`

### Raspberry Pi Testing
\`\`\`bash
# Test camera capture
curl http://YOUR_PI_IP:5000/capture

# Test health endpoint
curl http://YOUR_PI_IP:5000/health
\`\`\`

## 📊 System Monitoring

The system provides real-time monitoring of:
- Raspberry Pi connectivity status
- Wallet connection status
- Face enrollment status
- File upload/download operations

## 🚀 Deployment

### Production Deployment

1. **Smart Contracts**: Deploy to mainnet (Ethereum/Polygon)
2. **Frontend**: Deploy to Vercel/Netlify
3. **Raspberry Pi**: Set up as permanent service

### Demo Setup

1. Use local Hardhat network for testing
2. Configure Pi on local network
3. Use testnet tokens for demonstrations

## 🎯 Project Demonstration

### Demo Script
1. **Setup**: Show connected Pi and web interface
2. **Enrollment**: Demonstrate face enrollment process
3. **File Upload**: Upload sample files to IPFS
4. **Verification**: Show face verification and file access
5. **Security**: Explain decentralized security benefits

## 🔧 Troubleshooting


### Common Issues

1. **Camera not detected**: Check camera cable and enable in raspi-config
2. **Pi offline**: Verify network connection and IP address
3. **MetaMask issues**: Ensure correct network and sufficient gas
4. **IPFS upload fails**: Check Pinata API credentials

### Debug Commands

\`\`\`bash
# Check Pi camera
vcgencmd get_camera

# Test Pi server
curl -X POST http://YOUR_PI_IP:5000/enroll

# Check contract deployment
npx hardhat verify --network sepolia CONTRACT_ADDRESS
\`\`\`

## 📈 Future Enhancements

- **Multi-factor Authentication**: Combine face + voice recognition
- **Mobile App**: Native iOS/Android applications
- **Advanced Encryption**: End-to-end file encryption
- **Distributed Pi Network**: Multiple Pi nodes for redundancy
- **AI-powered Features**: Smart file categorization

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- OpenCV community for computer vision tools
- Ethereum Foundation for blockchain infrastructure
- IPFS team for decentralized storage protocol
- Raspberry Pi Foundation for affordable computing

## 📞 Support

For technical support or questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the demo video and documentation

---

**Note**: This is a educational project demonstrating the integration of IoT, blockchain, and decentralized storage technologies. For production use, implement additional security measures and thorough testing.
