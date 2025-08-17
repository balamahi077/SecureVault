// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title DecentralizedStorage
 * @dev Smart contract for managing face recognition-based decentralized file storage
 */
contract DecentralizedStorage is Ownable, ReentrancyGuard {
    using Counters for Counters.Counter;
    
    struct UserData {
        string faceEmbeddingCID;
        bool isEnrolled;
        uint256 enrollmentTimestamp;
        uint256 totalFiles;
        mapping(bytes32 => FileData) files;
    }
    
    struct FileData {
        string fileCID;
        string fileName;
        uint256 fileSize;
        uint256 uploadTimestamp;
        bool exists;
    }
    
    // State variables
    mapping(address => UserData) private userData;
    mapping(address => bytes32[]) private userFileHashes;
    Counters.Counter private totalUsers;
    Counters.Counter private totalFiles;
    
    // Events
    event FaceEnrolled(
        address indexed user, 
        string faceEmbeddingCID, 
        uint256 timestamp
    );
    
    event FileUploaded(
        address indexed user, 
        bytes32 indexed fileHash, 
        string fileCID,
        string fileName,
        uint256 fileSize,
        uint256 timestamp
    );
    
    event FileDeleted(
        address indexed user,
        bytes32 indexed fileHash,
        uint256 timestamp
    );
    
    // Modifiers
    modifier onlyEnrolled() {
        require(userData[msg.sender].isEnrolled, "User not enrolled");
        _;
    }
    
    modifier fileExists(bytes32 _fileHash) {
        require(userData[msg.sender].files[_fileHash].exists, "File does not exist");
        _;
    }
    
    /**
     * @dev Enroll user's face embedding
     * @param _faceEmbeddingCID IPFS CID of encrypted face embedding
     */
    function enrollFace(string memory _faceEmbeddingCID) external nonReentrant {
        require(bytes(_faceEmbeddingCID).length > 0, "Invalid CID");
        require(!userData[msg.sender].isEnrolled, "User already enrolled");
        
        userData[msg.sender].faceEmbeddingCID = _faceEmbeddingCID;
        userData[msg.sender].isEnrolled = true;
        userData[msg.sender].enrollmentTimestamp = block.timestamp;
        
        totalUsers.increment();
        
        emit FaceEnrolled(msg.sender, _faceEmbeddingCID, block.timestamp);
    }
    
    /**
     * @dev Update face embedding (re-enrollment)
     * @param _newFaceEmbeddingCID New IPFS CID of encrypted face embedding
     */
    function updateFaceEmbedding(string memory _newFaceEmbeddingCID) external onlyEnrolled nonReentrant {
        require(bytes(_newFaceEmbeddingCID).length > 0, "Invalid CID");
        
        userData[msg.sender].faceEmbeddingCID = _newFaceEmbeddingCID;
        
        emit FaceEnrolled(msg.sender, _newFaceEmbeddingCID, block.timestamp);
    }
    
    /**
     * @dev Upload file metadata to blockchain
     * @param _fileHash Hash of the file content
     * @param _fileCID IPFS CID of the encrypted file
     * @param _fileName Original file name
     * @param _fileSize File size in bytes
     */
    function uploadFile(
        bytes32 _fileHash,
        string memory _fileCID,
        string memory _fileName,
        uint256 _fileSize
    ) external onlyEnrolled nonReentrant {
        require(bytes(_fileCID).length > 0, "Invalid file CID");
        require(bytes(_fileName).length > 0, "Invalid file name");
        require(!userData[msg.sender].files[_fileHash].exists, "File already exists");
        
        userData[msg.sender].files[_fileHash] = FileData({
            fileCID: _fileCID,
            fileName: _fileName,
            fileSize: _fileSize,
            uploadTimestamp: block.timestamp,
            exists: true
        });
        
        userFileHashes[msg.sender].push(_fileHash);
        userData[msg.sender].totalFiles++;
        totalFiles.increment();
        
        emit FileUploaded(
            msg.sender,
            _fileHash,
            _fileCID,
            _fileName,
            _fileSize,
            block.timestamp
        );
    }
    
    /**
     * @dev Delete file from user's storage
     * @param _fileHash Hash of the file to delete
     */
    function deleteFile(bytes32 _fileHash) external onlyEnrolled fileExists(_fileHash) nonReentrant {
        delete userData[msg.sender].files[_fileHash];
        userData[msg.sender].totalFiles--;
        
        // Remove from file hashes array
        bytes32[] storage hashes = userFileHashes[msg.sender];
        for (uint i = 0; i < hashes.length; i++) {
            if (hashes[i] == _fileHash) {
                hashes[i] = hashes[hashes.length - 1];
                hashes.pop();
                break;
            }
        }
        
        emit FileDeleted(msg.sender, _fileHash, block.timestamp);
    }
    
    // View functions
    
    /**
     * @dev Get user's face embedding CID
     */
    function getFaceEmbeddingCID() external view returns (string memory) {
        return userData[msg.sender].faceEmbeddingCID;
    }
    
    /**
     * @dev Get file CID by file hash
     * @param _fileHash Hash of the file
     */
    function getFileCID(bytes32 _fileHash) external view returns (string memory) {
        require(userData[msg.sender].files[_fileHash].exists, "File does not exist");
        return userData[msg.sender].files[_fileHash].fileCID;
    }
    
    /**
     * @dev Get file metadata
     * @param _fileHash Hash of the file
     */
    function getFileData(bytes32 _fileHash) external view returns (
        string memory fileCID,
        string memory fileName,
        uint256 fileSize,
        uint256 uploadTimestamp
    ) {
        require(userData[msg.sender].files[_fileHash].exists, "File does not exist");
        FileData memory file = userData[msg.sender].files[_fileHash];
        return (file.fileCID, file.fileName, file.fileSize, file.uploadTimestamp);
    }
    
    /**
     * @dev Get all user's file hashes
     */
    function getUserFileHashes() external view returns (bytes32[] memory) {
        return userFileHashes[msg.sender];
    }
    
    /**
     * @dev Get user enrollment status and stats
     */
    function getUserInfo() external view returns (
        bool isEnrolled,
        uint256 enrollmentTimestamp,
        uint256 totalUserFiles,
        string memory faceEmbeddingCID
    ) {
        UserData storage user = userData[msg.sender];
        return (
            user.isEnrolled,
            user.enrollmentTimestamp,
            user.totalFiles,
            user.faceEmbeddingCID
        );
    }
    
    /**
     * @dev Get contract statistics (only owner)
     */
    function getContractStats() external view onlyOwner returns (
        uint256 totalUsersCount,
        uint256 totalFilesCount
    ) {
        return (totalUsers.current(), totalFiles.current());
    }
}
