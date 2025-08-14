import * as THREE from 'three';

export class WebGLRenderer {
    constructor() {
        this.renderer = null;
        this.webgl2Supported = false;
        this.canvas = null;
    }

    initialize() {
        try {
            this.detectWebGLSupport();
            this.createRenderer();
            this.configureRenderer();
            return true;
        } catch (error) {
            console.error('Failed to initialize WebGL renderer:', error);
            return false;
        }
    }

    detectWebGLSupport() {
        const canvas = document.createElement('canvas');
        let gl = null;

        try {
            gl = canvas.getContext('webgl2');
            if (gl) {
                this.webgl2Supported = true;
                console.log('WebGL 2.0 supported');
            } else {
                gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
                if (gl) {
                    console.log('WebGL 1.0 supported, WebGL 2.0 not available');
                } else {
                    throw new Error('WebGL not supported');
                }
            }
        } catch (error) {
            throw new Error('WebGL context creation failed: ' + error.message);
        } finally {
            if (gl) {
                const ext = gl.getExtension('WEBGL_lose_context');
                if (ext) ext.loseContext();
            }
        }
    }

    createRenderer() {
        const rendererConfig = {
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true,
            logarithmicDepthBuffer: false,
            preserveDrawingBuffer: false
        };

        this.renderer = new THREE.WebGLRenderer(rendererConfig);
        
        if (!this.renderer) {
            throw new Error('Failed to create Three.js WebGL renderer');
        }

        this.canvas = this.renderer.domElement;
    }

    configureRenderer() {
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(0x000000, 1.0);
        
        this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.0;
        
        this.renderer.shadowMap.enabled = false;
        
        document.body.appendChild(this.canvas);
        
        console.log('WebGL renderer configured successfully');
        console.log('WebGL Version:', this.webgl2Supported ? '2.0' : '1.0');
        console.log('Pixel Ratio:', this.renderer.getPixelRatio());
    }

    getRenderer() {
        return this.renderer;
    }

    getCanvas() {
        return this.canvas;
    }

    isWebGL2Supported() {
        return this.webgl2Supported;
    }

    resize(width, height) {
        if (this.renderer) {
            this.renderer.setSize(width, height);
        }
    }

    dispose() {
        if (this.renderer) {
            this.renderer.dispose();
            if (this.canvas && this.canvas.parentNode) {
                this.canvas.parentNode.removeChild(this.canvas);
            }
        }
    }
}