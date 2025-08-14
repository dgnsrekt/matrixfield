import * as THREE from 'three';

export class FrustumCuller {
    constructor(camera) {
        this.camera = camera;
        this.frustum = new THREE.Frustum();
        this.cameraMatrix = new THREE.Matrix4();
        
        // Culling configuration
        this.config = {
            enabled: true,
            margin: 2.0, // Extra margin to prevent popping
            sphereCulling: true, // Use sphere culling for better performance
            boxCulling: false, // Use box culling for better accuracy
            updateFrequency: 30, // Update frustum every N frames
            debugMode: false
        };
        
        // Culling state
        this.frameCounter = 0;
        this.lastFrustumUpdate = 0;
        this.culledObjects = new Set();
        this.visibleObjects = new Set();
        
        // Bounding volume caches
        this.boundingSpheres = new Map(); // Object ID -> BoundingSphere
        this.boundingBoxes = new Map();   // Object ID -> BoundingBox
        
        // Performance statistics
        this.stats = {
            totalObjects: 0,
            visibleObjects: 0,
            culledObjects: 0,
            cullingRatio: 0,
            frustumUpdates: 0,
            performanceGain: 0,
            lastUpdateTime: 0
        };
        
        console.log('FrustumCuller initialized');
    }
    
    // Update frustum based on camera
    updateFrustum() {
        this.cameraMatrix.multiplyMatrices(
            this.camera.projectionMatrix,
            this.camera.matrixWorldInverse
        );
        this.frustum.setFromProjectionMatrix(this.cameraMatrix);
        this.stats.frustumUpdates++;
    }
    
    // Test if a point is within the frustum
    isPointInFrustum(point, margin = 0) {
        if (!this.config.enabled) return true;
        
        // Create a small sphere around the point for margin
        if (margin > 0) {
            const sphere = new THREE.Sphere(point, margin);
            return this.frustum.intersectsSphere(sphere);
        }
        
        return this.frustum.containsPoint(point);
    }
    
    // Test if a sphere is within the frustum
    isSphereInFrustum(center, radius) {
        if (!this.config.enabled) return true;
        
        const sphere = new THREE.Sphere(center, radius + this.config.margin);
        return this.frustum.intersectsSphere(sphere);
    }
    
    // Test if a bounding box is within the frustum
    isBoxInFrustum(box) {
        if (!this.config.enabled) return true;
        
        // Expand box by margin
        const expandedBox = box.clone();
        expandedBox.expandByScalar(this.config.margin);
        
        return this.frustum.intersectsBox(expandedBox);
    }
    
    // Get or create bounding sphere for an object
    getBoundingSphere(object, objectId) {
        if (this.boundingSpheres.has(objectId)) {
            return this.boundingSpheres.get(objectId);
        }
        
        // Calculate bounding sphere
        let sphere;
        if (object.geometry) {
            object.geometry.computeBoundingSphere();
            sphere = object.geometry.boundingSphere.clone();
            sphere.applyMatrix4(object.matrixWorld);
        } else {
            // Fallback: create sphere from position
            sphere = new THREE.Sphere(object.position.clone(), 1.0);
        }
        
        this.boundingSpheres.set(objectId, sphere);
        return sphere;
    }
    
    // Get or create bounding box for an object
    getBoundingBox(object, objectId) {
        if (this.boundingBoxes.has(objectId)) {
            const cachedBox = this.boundingBoxes.get(objectId);
            // Update with current world matrix
            if (object.geometry) {
                object.geometry.computeBoundingBox();
                const box = object.geometry.boundingBox.clone();
                box.applyMatrix4(object.matrixWorld);
                this.boundingBoxes.set(objectId, box);
                return box;
            }
            return cachedBox;
        }
        
        // Calculate bounding box
        let box;
        if (object.geometry) {
            object.geometry.computeBoundingBox();
            box = object.geometry.boundingBox.clone();
            box.applyMatrix4(object.matrixWorld);
        } else {
            // Fallback: create box from position
            const pos = object.position;
            box = new THREE.Box3(
                new THREE.Vector3(pos.x - 0.5, pos.y - 0.5, pos.z - 0.5),
                new THREE.Vector3(pos.x + 0.5, pos.y + 0.5, pos.z + 0.5)
            );
        }
        
        this.boundingBoxes.set(objectId, box);
        return box;
    }
    
    // Perform frustum culling on a collection of objects
    cullObjects(objects) {
        if (!this.config.enabled) {
            // Mark all objects as visible
            for (const obj of objects) {
                if (obj.mesh) {
                    obj.mesh.visible = true;
                }
            }
            return { visible: objects, culled: [] };
        }
        
        this.frameCounter++;
        
        // Update frustum less frequently for performance
        if (this.frameCounter % this.config.updateFrequency === 0) {
            this.updateFrustum();
            this.lastFrustumUpdate = this.frameCounter;
        }
        
        const startTime = performance.now();
        
        const visible = [];
        const culled = [];
        
        this.culledObjects.clear();
        this.visibleObjects.clear();
        
        for (const objectData of objects) {
            const object = objectData.mesh;
            if (!object) continue;
            
            const objectId = objectData.id || object.uuid;
            let isVisible = true;
            
            // Choose culling method
            if (this.config.sphereCulling) {
                const sphere = this.getBoundingSphere(object, objectId);
                sphere.center.copy(object.position);
                isVisible = this.isSphereInFrustum(sphere.center, sphere.radius);
            } else if (this.config.boxCulling) {
                const box = this.getBoundingBox(object, objectId);
                isVisible = this.isBoxInFrustum(box);
            } else {
                // Simple point culling
                isVisible = this.isPointInFrustum(object.position, this.config.margin);
            }
            
            // Apply visibility
            object.visible = isVisible;
            
            if (isVisible) {
                visible.push(objectData);
                this.visibleObjects.add(objectId);
            } else {
                culled.push(objectData);
                this.culledObjects.add(objectId);
            }
        }
        
        // Update statistics
        this.updateStats(visible.length, culled.length, performance.now() - startTime);
        
        return { visible, culled };
    }
    
    // Perform frustum culling on individual object
    cullObject(objectData) {
        if (!this.config.enabled) {
            if (objectData.mesh) objectData.mesh.visible = true;
            return true;
        }
        
        const object = objectData.mesh;
        if (!object) return true;
        
        const objectId = objectData.id || object.uuid;
        let isVisible = true;
        
        if (this.config.sphereCulling) {
            const sphere = this.getBoundingSphere(object, objectId);
            sphere.center.copy(object.position);
            isVisible = this.isSphereInFrustum(sphere.center, sphere.radius);
        } else {
            isVisible = this.isPointInFrustum(object.position, this.config.margin);
        }
        
        object.visible = isVisible;
        return isVisible;
    }
    
    // Update performance statistics
    updateStats(visibleCount, culledCount, updateTime) {
        this.stats.totalObjects = visibleCount + culledCount;
        this.stats.visibleObjects = visibleCount;
        this.stats.culledObjects = culledCount;
        this.stats.lastUpdateTime = updateTime;
        
        if (this.stats.totalObjects > 0) {
            this.stats.cullingRatio = (culledCount / this.stats.totalObjects) * 100;
            
            // Estimate performance gain (rough approximation)
            // Each culled object saves rendering time
            this.stats.performanceGain = Math.min(this.stats.cullingRatio * 0.8, 80);
        } else {
            this.stats.cullingRatio = 0;
            this.stats.performanceGain = 0;
        }
    }
    
    // Get objects that transitioned from visible to culled
    getNewlyCulled() {
        return Array.from(this.culledObjects);
    }
    
    // Get objects that transitioned from culled to visible
    getNewlyVisible() {
        return Array.from(this.visibleObjects);
    }
    
    // Check if specific object is currently visible
    isObjectVisible(objectId) {
        return this.visibleObjects.has(objectId);
    }
    
    // Update culling configuration
    updateConfig(newConfig) {
        const oldEnabled = this.config.enabled;
        this.config = {
            ...this.config,
            ...newConfig
        };
        
        // Clear caches if culling method changed
        if (oldEnabled !== this.config.enabled || 
            newConfig.sphereCulling !== undefined ||
            newConfig.boxCulling !== undefined) {
            this.clearCaches();
        }
        
        console.log('Frustum culling configuration updated:', this.config);
    }
    
    // Enable/disable frustum culling
    setEnabled(enabled) {
        this.config.enabled = enabled;
        if (!enabled) {
            // Make all cached objects visible when disabling
            this.clearCaches();
        }
        console.log(`Frustum culling ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    // Set culling margin
    setMargin(margin) {
        this.config.margin = Math.max(0, margin);
        console.log(`Frustum culling margin set to ${this.config.margin}`);
    }
    
    // Clear bounding volume caches
    clearCaches() {
        this.boundingSpheres.clear();
        this.boundingBoxes.clear();
        this.culledObjects.clear();
        this.visibleObjects.clear();
        
        console.log('Frustum culling caches cleared');
    }
    
    // Get performance statistics
    getStats() {
        return {
            ...this.stats,
            cacheSize: this.boundingSpheres.size + this.boundingBoxes.size,
            enabled: this.config.enabled,
            method: this.config.sphereCulling ? 'sphere' : 
                   (this.config.boxCulling ? 'box' : 'point'),
            margin: this.config.margin
        };
    }
    
    // Get debug information
    getDebugInfo() {
        if (!this.config.debugMode) return null;
        
        return {
            frustumPlanes: this.frustum.planes.map(plane => ({
                normal: plane.normal.toArray(),
                constant: plane.constant
            })),
            cameraMatrix: this.cameraMatrix.toArray(),
            culledCount: this.culledObjects.size,
            visibleCount: this.visibleObjects.size
        };
    }
    
    // Enable/disable debug mode
    setDebugMode(enabled) {
        this.config.debugMode = enabled;
        console.log(`Frustum culling debug mode ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    // Dispose frustum culler
    dispose() {
        this.clearCaches();
        console.log('FrustumCuller disposed');
    }
}