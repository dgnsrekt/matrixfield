import * as THREE from 'three';

export class InputManager {
    constructor(camera, sceneManager) {
        this.camera = camera;
        this.sceneManager = sceneManager;
        
        // Mouse parallax state
        this.mouse = {
            x: 0,
            y: 0,
            normalizedX: 0,
            normalizedY: 0,
            prevX: 0,
            prevY: 0
        };
        
        // Camera state
        this.cameraOriginalPosition = new THREE.Vector3(0, 0, 50);
        this.cameraOriginalRotation = new THREE.Euler(0, 0, 0);
        this.targetRotation = new THREE.Euler(0, 0, 0);
        this.currentRotation = new THREE.Euler(0, 0, 0);
        
        // Configuration
        this.config = {
            mouse: {
                enabled: true,
                sensitivity: 0.5,
                maxRotationX: Math.PI / 6, // 30 degrees
                maxRotationY: Math.PI / 8, // 22.5 degrees
                smoothingFactor: 0.05,
                invertX: false,
                invertY: false
            },
            keyboard: {
                enabled: true,
                pauseKey: 'Space',
                resetKey: 'KeyR',
                fullscreenKey: 'KeyF'
            },
            touch: {
                enabled: true,
                sensitivity: 0.3,
                preventScrolling: true
            }
        };
        
        // State management
        this.isPaused = false;
        this.isFullscreen = false;
        this.isDisposed = false;
        
        // Event handlers
        this.boundHandlers = {
            onMouseMove: this.onMouseMove.bind(this),
            onKeyDown: this.onKeyDown.bind(this),
            onTouchStart: this.onTouchStart.bind(this),
            onTouchMove: this.onTouchMove.bind(this),
            onTouchEnd: this.onTouchEnd.bind(this),
            onFullscreenChange: this.onFullscreenChange.bind(this),
            onVisibilityChange: this.onVisibilityChange.bind(this)
        };
        
        // Touch state
        this.touch = {
            startX: 0,
            startY: 0,
            currentX: 0,
            currentY: 0,
            isActive: false,
            startRotation: new THREE.Euler(0, 0, 0)
        };
        
        this.init();
    }
    
    init() {
        this.storeCameraDefaults();
        this.setupEventListeners();
        console.log('InputManager initialized with mouse parallax and keyboard controls');
    }
    
    storeCameraDefaults() {
        this.cameraOriginalPosition.copy(this.camera.position);
        this.cameraOriginalRotation.copy(this.camera.rotation);
        this.currentRotation.copy(this.camera.rotation);
    }
    
    setupEventListeners() {
        if (this.config.mouse.enabled) {
            document.addEventListener('mousemove', this.boundHandlers.onMouseMove, { passive: true });
        }
        
        if (this.config.keyboard.enabled) {
            document.addEventListener('keydown', this.boundHandlers.onKeyDown);
        }
        
        if (this.config.touch.enabled) {
            document.addEventListener('touchstart', this.boundHandlers.onTouchStart, { passive: !this.config.touch.preventScrolling });
            document.addEventListener('touchmove', this.boundHandlers.onTouchMove, { passive: !this.config.touch.preventScrolling });
            document.addEventListener('touchend', this.boundHandlers.onTouchEnd, { passive: true });
        }
        
        // Fullscreen and visibility change handlers
        document.addEventListener('fullscreenchange', this.boundHandlers.onFullscreenChange);
        document.addEventListener('webkitfullscreenchange', this.boundHandlers.onFullscreenChange);
        document.addEventListener('mozfullscreenchange', this.boundHandlers.onFullscreenChange);
        document.addEventListener('MSFullscreenChange', this.boundHandlers.onFullscreenChange);
        
        document.addEventListener('visibilitychange', this.boundHandlers.onVisibilityChange);
    }
    
    removeEventListeners() {
        document.removeEventListener('mousemove', this.boundHandlers.onMouseMove);
        document.removeEventListener('keydown', this.boundHandlers.onKeyDown);
        document.removeEventListener('touchstart', this.boundHandlers.onTouchStart);
        document.removeEventListener('touchmove', this.boundHandlers.onTouchMove);
        document.removeEventListener('touchend', this.boundHandlers.onTouchEnd);
        
        document.removeEventListener('fullscreenchange', this.boundHandlers.onFullscreenChange);
        document.removeEventListener('webkitfullscreenchange', this.boundHandlers.onFullscreenChange);
        document.removeEventListener('mozfullscreenchange', this.boundHandlers.onFullscreenChange);
        document.removeEventListener('MSFullscreenChange', this.boundHandlers.onFullscreenChange);
        
        document.removeEventListener('visibilitychange', this.boundHandlers.onVisibilityChange);
    }
    
    // Mouse parallax camera movement
    onMouseMove(event) {
        if (!this.config.mouse.enabled || this.isDisposed) return;
        
        this.mouse.prevX = this.mouse.x;
        this.mouse.prevY = this.mouse.y;
        
        this.mouse.x = event.clientX;
        this.mouse.y = event.clientY;
        
        // Normalize mouse position to -1 to 1 range
        this.mouse.normalizedX = (this.mouse.x / window.innerWidth) * 2 - 1;
        this.mouse.normalizedY = -((this.mouse.y / window.innerHeight) * 2 - 1);
        
        // Apply inversion if configured
        const invertX = this.config.mouse.invertX ? -1 : 1;
        const invertY = this.config.mouse.invertY ? -1 : 1;
        
        // Calculate target rotation based on mouse position
        this.targetRotation.y = this.mouse.normalizedX * this.config.mouse.maxRotationY * this.config.mouse.sensitivity * invertX;
        this.targetRotation.x = this.mouse.normalizedY * this.config.mouse.maxRotationX * this.config.mouse.sensitivity * invertY;
    }
    
    // Keyboard controls
    onKeyDown(event) {
        if (!this.config.keyboard.enabled || this.isDisposed) return;
        
        // Prevent default behavior for handled keys
        const handledKeys = [this.config.keyboard.pauseKey, this.config.keyboard.resetKey, this.config.keyboard.fullscreenKey];
        if (handledKeys.includes(event.code)) {
            event.preventDefault();
        }
        
        switch (event.code) {
            case this.config.keyboard.pauseKey:
                this.togglePause();
                break;
            case this.config.keyboard.resetKey:
                this.resetCamera();
                break;
            case this.config.keyboard.fullscreenKey:
                this.toggleFullscreen();
                break;
        }
    }
    
    // Touch controls
    onTouchStart(event) {
        if (!this.config.touch.enabled || this.isDisposed || event.touches.length !== 1) return;
        
        if (this.config.touch.preventScrolling) {
            event.preventDefault();
        }
        
        const touch = event.touches[0];
        this.touch.startX = touch.clientX;
        this.touch.startY = touch.clientY;
        this.touch.currentX = touch.clientX;
        this.touch.currentY = touch.clientY;
        this.touch.isActive = true;
        this.touch.startRotation.copy(this.currentRotation);
    }
    
    onTouchMove(event) {
        if (!this.config.touch.enabled || this.isDisposed || !this.touch.isActive || event.touches.length !== 1) return;
        
        if (this.config.touch.preventScrolling) {
            event.preventDefault();
        }
        
        const touch = event.touches[0];
        this.touch.currentX = touch.clientX;
        this.touch.currentY = touch.clientY;
        
        // Calculate normalized delta from touch start
        const deltaX = (this.touch.currentX - this.touch.startX) / window.innerWidth;
        const deltaY = (this.touch.currentY - this.touch.startY) / window.innerHeight;
        
        // Apply touch sensitivity and limits
        this.targetRotation.y = this.touch.startRotation.y + deltaX * this.config.mouse.maxRotationY * this.config.touch.sensitivity;
        this.targetRotation.x = this.touch.startRotation.x - deltaY * this.config.mouse.maxRotationX * this.config.touch.sensitivity;
        
        // Clamp to limits
        this.targetRotation.y = THREE.MathUtils.clamp(this.targetRotation.y, -this.config.mouse.maxRotationY, this.config.mouse.maxRotationY);
        this.targetRotation.x = THREE.MathUtils.clamp(this.targetRotation.x, -this.config.mouse.maxRotationX, this.config.mouse.maxRotationX);
    }
    
    onTouchEnd(event) {
        if (!this.config.touch.enabled || this.isDisposed) return;
        
        this.touch.isActive = false;
    }
    
    // Control methods
    togglePause() {
        this.isPaused = !this.isPaused;
        
        if (this.isPaused) {
            this.sceneManager.stop();
            console.log('Animation paused');
        } else {
            this.sceneManager.start();
            console.log('Animation resumed');
        }
    }
    
    resetCamera() {
        this.targetRotation.copy(this.cameraOriginalRotation);
        this.camera.position.copy(this.cameraOriginalPosition);
        console.log('Camera reset to original position');
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            this.enterFullscreen();
        } else {
            this.exitFullscreen();
        }
    }
    
    enterFullscreen() {
        const element = document.documentElement;
        
        if (element.requestFullscreen) {
            element.requestFullscreen();
        } else if (element.webkitRequestFullscreen) {
            element.webkitRequestFullscreen();
        } else if (element.mozRequestFullScreen) {
            element.mozRequestFullScreen();
        } else if (element.msRequestFullscreen) {
            element.msRequestFullscreen();
        }
    }
    
    exitFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
            document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
    
    onFullscreenChange() {
        this.isFullscreen = !!document.fullscreenElement;
        console.log(`Fullscreen ${this.isFullscreen ? 'entered' : 'exited'}`);
    }
    
    onVisibilityChange() {
        if (document.hidden && !this.isPaused) {
            this.sceneManager.stop();
            console.log('Page hidden - animation paused');
        } else if (!document.hidden && !this.isPaused) {
            this.sceneManager.start();
            console.log('Page visible - animation resumed');
        }
    }
    
    // Update method to be called in animation loop
    update() {
        if (this.isDisposed) return;
        
        // Smooth camera rotation interpolation
        if (this.config.mouse.enabled || this.config.touch.enabled) {
            this.currentRotation.x = THREE.MathUtils.lerp(
                this.currentRotation.x,
                this.targetRotation.x,
                this.config.mouse.smoothingFactor
            );
            
            this.currentRotation.y = THREE.MathUtils.lerp(
                this.currentRotation.y,
                this.targetRotation.y,
                this.config.mouse.smoothingFactor
            );
            
            // Apply rotation to camera
            this.camera.rotation.copy(this.currentRotation);
        }
    }
    
    // Configuration methods
    updateConfig(newConfig) {
        this.config = {
            ...this.config,
            ...newConfig,
            mouse: { ...this.config.mouse, ...(newConfig.mouse || {}) },
            keyboard: { ...this.config.keyboard, ...(newConfig.keyboard || {}) },
            touch: { ...this.config.touch, ...(newConfig.touch || {}) }
        };
        
        console.log('InputManager configuration updated');
    }
    
    getConfig() {
        return { ...this.config };
    }
    
    setMouseSensitivity(sensitivity) {
        this.config.mouse.sensitivity = THREE.MathUtils.clamp(sensitivity, 0.1, 2.0);
    }
    
    setTouchSensitivity(sensitivity) {
        this.config.touch.sensitivity = THREE.MathUtils.clamp(sensitivity, 0.1, 2.0);
    }
    
    setMouseEnabled(enabled) {
        this.config.mouse.enabled = enabled;
        if (!enabled) {
            // Reset to original rotation when disabled
            this.targetRotation.copy(this.cameraOriginalRotation);
        }
    }
    
    setKeyboardEnabled(enabled) {
        this.config.keyboard.enabled = enabled;
    }
    
    setTouchEnabled(enabled) {
        this.config.touch.enabled = enabled;
        if (!enabled && this.touch.isActive) {
            this.touch.isActive = false;
        }
    }
    
    // Status methods
    isPauseActive() {
        return this.isPaused;
    }
    
    isFullscreenActive() {
        return this.isFullscreen;
    }
    
    getMousePosition() {
        return {
            x: this.mouse.x,
            y: this.mouse.y,
            normalizedX: this.mouse.normalizedX,
            normalizedY: this.mouse.normalizedY
        };
    }
    
    getCameraRotation() {
        return {
            current: this.currentRotation.clone(),
            target: this.targetRotation.clone(),
            original: this.cameraOriginalRotation.clone()
        };
    }
    
    // Cleanup
    dispose() {
        this.isDisposed = true;
        this.removeEventListeners();
        
        // Reset camera to original state
        this.camera.position.copy(this.cameraOriginalPosition);
        this.camera.rotation.copy(this.cameraOriginalRotation);
        
        console.log('InputManager disposed');
    }
}