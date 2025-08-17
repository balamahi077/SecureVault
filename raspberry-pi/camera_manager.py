import cv2
import numpy as np
import logging
from typing import Optional, Tuple, List
import time

class CameraManager:
    """Enhanced camera management for Raspberry Pi"""
    
    def __init__(self, camera_index: int = 0, width: int = 640, height: int = 480):
        self.camera_index = camera_index
        self.width = width
        self.height = height
        self.logger = logging.getLogger(__name__)
        self._cap = None
        self._is_initialized = False
        
    def initialize(self) -> bool:
        """Initialize camera with error handling"""
        try:
            # Try multiple camera sources
            camera_sources = [
                self.camera_index,
                0, 1, 2,  # Standard indices
                '/dev/video0', '/dev/video1',  # Direct device paths
            ]
            
            for source in camera_sources:
                try:
                    self.logger.info(f"Trying camera source: {source}")
                    cap = cv2.VideoCapture(source)
                    
                    if cap.isOpened():
                        # Configure camera
                        cap.set(cv2.CAP_PROP_FRAME_WIDTH, self.width)
                        cap.set(cv2.CAP_PROP_FRAME_HEIGHT, self.height)
                        cap.set(cv2.CAP_PROP_FPS, 30)
                        cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
                        
                        # Test capture
                        ret, frame = cap.read()
                        if ret and frame is not None:
                            self._cap = cap
                            self.camera_index = source
                            self._is_initialized = True
                            self.logger.info(f"Camera initialized successfully: {source}")
                            return True
                        
                        cap.release()
                        
                except Exception as e:
                    self.logger.warning(f"Failed to initialize camera {source}: {e}")
                    continue
            
            self.logger.error("No working camera found")
            return False
            
        except Exception as e:
            self.logger.error(f"Camera initialization error: {e}")
            return False
    
    def capture_frame(self, retries: int = 3) -> Optional[np.ndarray]:
        """Capture a single frame with retries"""
        if not self._is_initialized:
            if not self.initialize():
                return None
        
        for attempt in range(retries):
            try:
                if self._cap is None or not self._cap.isOpened():
                    if not self.initialize():
                        continue
                
                # Warm up camera
                for _ in range(3):
                    ret, frame = self._cap.read()
                    if not ret:
                        break
                    time.sleep(0.1)
                
                # Capture final frame
                ret, frame = self._cap.read()
                
                if ret and frame is not None:
                    # Validate frame
                    if frame.shape[0] > 0 and frame.shape[1] > 0:
                        return frame
                
                self.logger.warning(f"Frame capture failed, attempt {attempt + 1}")
                
            except Exception as e:
                self.logger.error(f"Capture error on attempt {attempt + 1}: {e}")
                
            # Reinitialize camera for next attempt
            self.release()
            time.sleep(0.5)
        
        return None
    
    def capture_multiple_frames(self, count: int = 5) -> List[np.ndarray]:
        """Capture multiple frames for better face detection"""
        frames = []
        
        for i in range(count):
            frame = self.capture_frame()
            if frame is not None:
                frames.append(frame)
            time.sleep(0.2)  # Small delay between captures
        
        return frames
    
    def get_camera_info(self) -> dict:
        """Get camera information"""
        if not self._is_initialized or self._cap is None:
            return {"status": "not_initialized"}
        
        try:
            width = int(self._cap.get(cv2.CAP_PROP_FRAME_WIDTH))
            height = int(self._cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
            fps = int(self._cap.get(cv2.CAP_PROP_FPS))
            
            return {
                "status": "initialized",
                "source": str(self.camera_index),
                "resolution": f"{width}x{height}",
                "fps": fps,
                "backend": self._cap.getBackendName()
            }
            
        except Exception as e:
            return {"status": "error", "error": str(e)}
    
    def release(self):
        """Release camera resources"""
        if self._cap is not None:
            self._cap.release()
            self._cap = None
        self._is_initialized = False
    
    def __del__(self):
        """Cleanup on destruction"""
        self.release()

# Global camera manager instance
camera_manager = CameraManager()
