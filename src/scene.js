import * as THREE from 'three';

export class SceneSetup {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.initialized = false;
    }

    initialize() {
        try {
            this.createScene();
            this.createCamera();
            this.setupSceneHierarchy();
            this.initialized = true;
            console.log('Scene and camera setup completed successfully');
            return true;
        } catch (error) {
            console.error('Failed to initialize scene:', error);
            return false;
        }
    }

    createScene() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x000000);
        this.scene.fog = new THREE.Fog(0x000000, 50, 200);
        
        console.log('Three.js scene created');
    }

    createCamera() {
        const fov = 75;
        const aspect = window.innerWidth / window.innerHeight;
        const near = 0.1;
        const far = 1000;

        this.camera = new THREE.PerspectiveCamera(fov, aspect, near, far);
        
        this.camera.position.set(0, 0, 50);
        this.camera.lookAt(0, 0, 0);
        
        console.log('PerspectiveCamera created with settings:');
        console.log(`  FOV: ${fov}°`);
        console.log(`  Aspect Ratio: ${aspect.toFixed(2)}`);
        console.log(`  Near Plane: ${near}`);
        console.log(`  Far Plane: ${far}`);
        console.log(`  Position: (${this.camera.position.x}, ${this.camera.position.y}, ${this.camera.position.z})`);
    }

    setupSceneHierarchy() {
        // Ambient light for overall illumination
        const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
        this.scene.add(ambientLight);
        
        // Directional light for Matrix characters
        const directionalLight = new THREE.DirectionalLight(0x00ff00, 0.6);
        directionalLight.position.set(0, 10, 10);
        directionalLight.target.position.set(0, 0, 0);
        this.scene.add(directionalLight);
        this.scene.add(directionalLight.target);
        
        console.log('Matrix-style scene lighting established');
    }

    getScene() {
        return this.scene;
    }

    getCamera() {
        return this.camera;
    }

    isInitialized() {
        return this.initialized;
    }

    updateCameraAspect(width, height) {
        if (this.camera) {
            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
            console.log(`Camera aspect ratio updated to: ${this.camera.aspect.toFixed(2)}`);
        }
    }

    setCameraPosition(x, y, z) {
        if (this.camera) {
            this.camera.position.set(x, y, z);
        }
    }

    setCameraLookAt(x, y, z) {
        if (this.camera) {
            this.camera.lookAt(x, y, z);
        }
    }

    dispose() {
        if (this.scene) {
            this.scene.traverse((object) => {
                if (object.geometry) {
                    object.geometry.dispose();
                }
                if (object.material) {
                    if (Array.isArray(object.material)) {
                        object.material.forEach(material => material.dispose());
                    } else {
                        object.material.dispose();
                    }
                }
            });
            this.scene.clear();
        }
        this.initialized = false;
    }
}