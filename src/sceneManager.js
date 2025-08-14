import { WebGLRenderer } from './renderer.js';
import { SceneSetup } from './scene.js';
import { AnimationLoop } from './animation.js';
import { PostProcessingManager } from './postProcessingManager.js';

export class SceneManager {
    constructor() {
        this.webglRenderer = null;
        this.sceneSetup = null;
        this.animationLoop = null;
        this.postProcessingManager = null;
        
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        
        this.isInitialized = false;
        this.isStarted = false;
        
        this.resizeHandler = null;
        this.orientationChangeHandler = null;
        
        this.viewportConfig = {
            minWidth: 320,
            minHeight: 240,
            maxPixelRatio: 2
        };
        
        this.postProcessingConfig = {
            enabled: true,
            fallbackOnError: true,
            enableBloom: true,
            enableDepthOfField: true,
            qualityLevel: 'high'
        };
        
        this.bind();
    }

    bind() {
        this.handleResize = this.handleResize.bind(this);
        this.handleOrientationChange = this.handleOrientationChange.bind(this);
    }

    async initialize() {
        try {
            await this.initializeRenderer();
            await this.initializeScene();
            await this.initializePostProcessing();
            await this.initializeAnimation();
            this.setupEventListeners();
            
            this.isInitialized = true;
            console.log('SceneManager initialized successfully');
            return true;
        } catch (error) {
            console.error('Failed to initialize SceneManager:', error);
            this.cleanup();
            return false;
        }
    }

    async initializeRenderer() {
        this.webglRenderer = new WebGLRenderer();
        const success = this.webglRenderer.initialize();
        
        if (!success) {
            throw new Error('Failed to initialize WebGL renderer');
        }
        
        this.renderer = this.webglRenderer.getRenderer();
    }

    async initializeScene() {
        this.sceneSetup = new SceneSetup();
        const success = this.sceneSetup.initialize();
        
        if (!success) {
            throw new Error('Failed to initialize scene');
        }
        
        this.scene = this.sceneSetup.getScene();
        this.camera = this.sceneSetup.getCamera();
    }

    async initializePostProcessing() {
        if (!this.postProcessingConfig.enabled) {
            console.log('Post-processing disabled in configuration');
            return;
        }
        
        try {
            this.postProcessingManager = new PostProcessingManager(
                this.renderer,
                this.scene,
                this.camera
            );
            
            // Configure initial settings
            this.postProcessingManager.updateConfig({
                bloom: {
                    enabled: this.postProcessingConfig.enableBloom
                },
                depthOfField: {
                    enabled: this.postProcessingConfig.enableDepthOfField
                },
                performance: {
                    qualityLevel: this.postProcessingConfig.qualityLevel
                }
            });
            
            console.log('Post-processing initialized successfully');
        } catch (error) {
            console.error('Failed to initialize post-processing:', error);
            
            if (this.postProcessingConfig.fallbackOnError) {
                console.log('Continuing without post-processing');
                this.postProcessingManager = null;
            } else {
                throw error;
            }
        }
    }

    async initializeAnimation() {
        // Create custom animation loop that uses post-processing
        this.animationLoop = new AnimationLoop(
            this.postProcessingManager || this.renderer, 
            this.scene, 
            this.camera
        );
        
        // Override the render method to use post-processing if available
        if (this.postProcessingManager) {
            const originalRender = this.animationLoop.render.bind(this.animationLoop);
            this.animationLoop.render = () => {
                try {
                    this.postProcessingManager.render(this.animationLoop.getDeltaTime());
                    
                    // Execute render callbacks
                    for (const callback of this.animationLoop.renderCallbacks) {
                        try {
                            callback();
                        } catch (error) {
                            console.error('Error in render callback:', error);
                        }
                    }
                } catch (error) {
                    console.error('Post-processing render error, falling back:', error);
                    originalRender();
                }
            };
        }
        
        console.log('Animation loop initialized');
    }

    setupEventListeners() {
        window.addEventListener('resize', this.handleResize, { passive: true });
        window.addEventListener('orientationchange', this.handleOrientationChange, { passive: true });
        
        this.handleResize();
        
        console.log('Viewport event listeners configured');
    }

    handleResize() {
        const width = Math.max(window.innerWidth, this.viewportConfig.minWidth);
        const height = Math.max(window.innerHeight, this.viewportConfig.minHeight);
        
        this.updateViewport(width, height);
    }

    handleOrientationChange() {
        setTimeout(() => {
            this.handleResize();
        }, 100);
    }

    updateViewport(width, height) {
        if (!this.isInitialized) return;
        
        this.sceneSetup.updateCameraAspect(width, height);
        this.webglRenderer.resize(width, height);
        
        const pixelRatio = Math.min(window.devicePixelRatio, this.viewportConfig.maxPixelRatio);
        this.renderer.setPixelRatio(pixelRatio);
        
        // Update post-processing if available
        if (this.postProcessingManager) {
            this.postProcessingManager.handleResize();
        }
        
        console.log(`Viewport updated: ${width}x${height}, pixel ratio: ${pixelRatio}`);
    }

    setViewportConfig(config) {
        this.viewportConfig = { ...this.viewportConfig, ...config };
        this.handleResize();
    }

    start() {
        if (!this.isInitialized) {
            console.error('SceneManager not initialized');
            return false;
        }
        
        if (!this.isStarted) {
            this.animationLoop.start();
            this.isStarted = true;
            console.log('SceneManager started');
        }
        return true;
    }

    stop() {
        if (this.isStarted) {
            this.animationLoop.stop();
            this.isStarted = false;
            console.log('SceneManager stopped');
        }
    }

    restart() {
        this.stop();
        this.start();
    }

    addUpdateCallback(callback) {
        if (this.animationLoop) {
            this.animationLoop.addUpdateCallback(callback);
        }
    }

    removeUpdateCallback(callback) {
        if (this.animationLoop) {
            this.animationLoop.removeUpdateCallback(callback);
        }
    }

    addRenderCallback(callback) {
        if (this.animationLoop) {
            this.animationLoop.addRenderCallback(callback);
        }
    }

    removeRenderCallback(callback) {
        if (this.animationLoop) {
            this.animationLoop.removeRenderCallback(callback);
        }
    }

    getRenderer() {
        return this.renderer;
    }

    getScene() {
        return this.scene;
    }

    getCamera() {
        return this.camera;
    }

    getAnimationLoop() {
        return this.animationLoop;
    }
    
    getPostProcessingManager() {
        return this.postProcessingManager;
    }

    isWebGL2Supported() {
        return this.webglRenderer ? this.webglRenderer.isWebGL2Supported() : false;
    }

    getPerformanceInfo() {
        if (!this.animationLoop) return null;
        
        const baseInfo = {
            fps: this.animationLoop.getFPS(),
            frameCount: this.animationLoop.getFrameCount(),
            elapsedTime: this.animationLoop.getElapsedTime(),
            deltaTime: this.animationLoop.getDeltaTime(),
            isRunning: this.isStarted,
            webgl2: this.isWebGL2Supported()
        };
        
        if (this.postProcessingManager) {
            const postStats = this.postProcessingManager.getStats();
            baseInfo.postProcessing = {
                enabled: postStats.isEnabled,
                qualityLevel: postStats.qualityLevel,
                renderTime: postStats.renderTime,
                bloomEnabled: postStats.bloomEnabled,
                depthOfFieldEnabled: postStats.depthOfFieldEnabled,
                renderScale: postStats.renderScale,
                averageFPS: postStats.averageFPS
            };
        }
        
        return baseInfo;
    }

    cleanup() {
        this.removeEventListeners();
        
        if (this.animationLoop) {
            this.animationLoop.dispose();
            this.animationLoop = null;
        }
        
        if (this.postProcessingManager) {
            this.postProcessingManager.dispose();
            this.postProcessingManager = null;
        }
        
        if (this.sceneSetup) {
            this.sceneSetup.dispose();
            this.sceneSetup = null;
        }
        
        if (this.webglRenderer) {
            this.webglRenderer.dispose();
            this.webglRenderer = null;
        }
        
        this.renderer = null;
        this.scene = null;
        this.camera = null;
        this.isInitialized = false;
        this.isStarted = false;
        
        console.log('SceneManager cleaned up');
    }
    
    // Post-processing control methods
    setPostProcessingEnabled(enabled) {
        this.postProcessingConfig.enabled = enabled;
        if (this.postProcessingManager) {
            this.postProcessingManager.setEnabled(enabled);
        }
    }
    
    setBloomEnabled(enabled) {
        this.postProcessingConfig.enableBloom = enabled;
        if (this.postProcessingManager) {
            this.postProcessingManager.setBloomEnabled(enabled);
        }
    }
    
    setDepthOfFieldEnabled(enabled) {
        this.postProcessingConfig.enableDepthOfField = enabled;
        if (this.postProcessingManager) {
            this.postProcessingManager.setDepthOfFieldEnabled(enabled);
        }
    }
    
    setPostProcessingQuality(level) {
        this.postProcessingConfig.qualityLevel = level;
        if (this.postProcessingManager) {
            this.postProcessingManager.setQualityLevel(level);
        }
    }
    
    updatePostProcessingConfig(config) {
        this.postProcessingConfig = { ...this.postProcessingConfig, ...config };
        if (this.postProcessingManager) {
            this.postProcessingManager.updateConfig(config);
        }
    }
    
    getPostProcessingConfig() {
        return { ...this.postProcessingConfig };
    }

    removeEventListeners() {
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('orientationchange', this.handleOrientationChange);
    }

    dispose() {
        this.cleanup();
    }
}