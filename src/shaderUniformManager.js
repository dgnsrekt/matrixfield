import * as THREE from 'three';

export class ShaderUniformManager {
    constructor(options = {}) {
        this.config = {
            // Performance settings
            enableBatching: true,
            enableCaching: true,
            maxUniformsPerBatch: 50,
            updateThreshold: 0.001, // Minimum change to trigger update
            
            // Update frequency controls
            globalUniformsUpdateRate: 60,  // 60 FPS for global uniforms
            materialUniformsUpdateRate: 30, // 30 FPS for per-material uniforms
            
            // Caching
            maxCacheSize: 100,
            cacheTimeToLive: 10000, // 10 seconds
            
            // LOD uniform management
            enableLODUniforms: true,
            lodDistanceThreshold: 40,
            
            ...options
        };
        
        // Uniform tracking
        this.globalUniforms = new Map(); // Shared across all materials
        this.materialUniforms = new Map(); // Per-material uniforms
        this.uniformCache = new Map(); // Cached uniform values
        this.uniformBatches = []; // Batched uniform updates
        
        // Update timing
        this.lastGlobalUpdate = 0;
        this.lastMaterialUpdate = 0;
        this.frameCount = 0;
        
        // Performance tracking
        this.stats = {
            totalUniforms: 0,
            globalUniformUpdates: 0,
            materialUniformUpdates: 0,
            batchedUpdates: 0,
            cacheHits: 0,
            cacheMisses: 0,
            skippedUpdates: 0
        };
        
        // Registered materials for batch updates
        this.registeredMaterials = new Set();
        
        // Global uniform values
        this.globalValues = {
            time: 0,
            cameraPosition: new THREE.Vector3(),
            screenResolution: new THREE.Vector2(),
            deltaTime: 0,
            frameCount: 0
        };
        
        console.log('ShaderUniformManager initialized');
        this.initializeGlobalUniforms();
    }
    
    initializeGlobalUniforms() {
        // Register commonly used global uniforms
        this.registerGlobalUniform('time', { value: 0.0 });
        this.registerGlobalUniform('cameraPosition', { value: new THREE.Vector3() });
        this.registerGlobalUniform('screenResolution', { value: new THREE.Vector2() });
        this.registerGlobalUniform('deltaTime', { value: 0.0 });
        this.registerGlobalUniform('frameCount', { value: 0.0 });
    }
    
    // Register a global uniform that will be shared across materials
    registerGlobalUniform(name, uniform) {
        this.globalUniforms.set(name, uniform);
        this.stats.totalUniforms++;
        console.log(`Global uniform '${name}' registered`);
    }
    
    // Register a material for uniform management
    registerMaterial(material, materialId = null) {
        if (!material || !material.uniforms) {
            console.warn('Invalid material for registration');
            return false;
        }
        
        const id = materialId || material.uuid;
        this.registeredMaterials.add(material);
        
        // Initialize material-specific uniform tracking
        if (!this.materialUniforms.has(id)) {
            this.materialUniforms.set(id, new Map());
        }
        
        // Link global uniforms to material
        this.linkGlobalUniformsToMaterial(material);
        
        console.log(`Material ${id} registered for uniform management`);
        return true;
    }
    
    // Unregister a material
    unregisterMaterial(material, materialId = null) {
        const id = materialId || material.uuid;
        
        this.registeredMaterials.delete(material);
        this.materialUniforms.delete(id);
        
        console.log(`Material ${id} unregistered`);
    }
    
    // Link global uniforms to a specific material
    linkGlobalUniformsToMaterial(material) {
        if (!material.uniforms) return;
        
        for (const [uniformName, globalUniform] of this.globalUniforms) {
            if (material.uniforms[uniformName]) {
                // Share the same uniform object reference for efficiency
                material.uniforms[uniformName] = globalUniform;
            }
        }
    }
    
    // Main update method called every frame
    update(deltaTime, camera, renderer) {
        this.frameCount++;
        const currentTime = performance.now();
        
        // Update global values
        this.updateGlobalValues(deltaTime, camera, renderer);
        
        // Update global uniforms at specified rate
        if (this.shouldUpdateGlobalUniforms(currentTime)) {
            this.updateGlobalUniforms();
            this.lastGlobalUpdate = currentTime;
        }
        
        // Update material-specific uniforms at specified rate
        if (this.shouldUpdateMaterialUniforms(currentTime)) {
            this.updateMaterialUniforms(camera);
            this.lastMaterialUpdate = currentTime;
        }
        
        // Process batched updates
        if (this.config.enableBatching) {
            this.processBatchedUpdates();
        }
    }
    
    updateGlobalValues(deltaTime, camera, renderer) {
        this.globalValues.time += deltaTime / 1000;
        this.globalValues.deltaTime = deltaTime / 1000;
        this.globalValues.frameCount = this.frameCount;
        
        if (camera) {
            this.globalValues.cameraPosition.copy(camera.position);
        }
        
        if (renderer) {
            const size = renderer.getSize(new THREE.Vector2());
            this.globalValues.screenResolution.copy(size);
        }
    }
    
    shouldUpdateGlobalUniforms(currentTime) {
        const interval = 1000 / this.config.globalUniformsUpdateRate;
        return currentTime - this.lastGlobalUpdate >= interval;
    }
    
    shouldUpdateMaterialUniforms(currentTime) {
        const interval = 1000 / this.config.materialUniformsUpdateRate;
        return currentTime - this.lastMaterialUpdate >= interval;
    }
    
    updateGlobalUniforms() {
        // Update all global uniform values
        for (const [name, uniform] of this.globalUniforms) {
            const globalValue = this.globalValues[name];
            
            if (globalValue !== undefined) {
                const shouldUpdate = this.shouldUniformUpdate(uniform.value, globalValue);
                
                if (shouldUpdate) {
                    if (globalValue.copy) {
                        uniform.value.copy(globalValue);
                    } else {
                        uniform.value = globalValue;
                    }
                    this.stats.globalUniformUpdates++;
                } else {
                    this.stats.skippedUpdates++;
                }
            }
        }
    }
    
    updateMaterialUniforms(camera) {
        for (const material of this.registeredMaterials) {
            if (!material.uniforms) continue;
            
            try {
                this.updateMaterialSpecificUniforms(material, camera);
                this.stats.materialUniformUpdates++;
            } catch (error) {
                console.error('Material uniform update failed:', error);
            }
        }
    }
    
    updateMaterialSpecificUniforms(material, camera) {
        const uniforms = material.uniforms;
        
        // Update distance-based LOD if enabled
        if (this.config.enableLODUniforms && uniforms.enableLOD && uniforms.lodDistance) {
            // This would typically be based on object position relative to camera
            // For now, we'll use a simple distance-based approach
            const cameraPos = camera ? camera.position : this.globalValues.cameraPosition;
            
            // Check if material has position data (would need to be set externally)
            if (material.userData.worldPosition) {
                const distance = cameraPos.distanceTo(material.userData.worldPosition);
                const lodActive = distance > this.config.lodDistanceThreshold;
                
                if (uniforms.enableLOD.value !== (lodActive ? 1.0 : 0.0)) {
                    uniforms.enableLOD.value = lodActive ? 1.0 : 0.0;
                }
            }
        }
    }
    
    // Check if uniform value has changed enough to warrant an update
    shouldUniformUpdate(currentValue, newValue) {
        if (typeof newValue === 'number') {
            return Math.abs(currentValue - newValue) > this.config.updateThreshold;
        }
        
        if (newValue && newValue.distanceTo) {
            return currentValue.distanceTo(newValue) > this.config.updateThreshold;
        }
        
        if (newValue && newValue.equals) {
            return !currentValue.equals(newValue);
        }
        
        return currentValue !== newValue;
    }
    
    // Batch uniform updates for performance
    batchUniformUpdate(material, uniformName, value) {
        if (!this.config.enableBatching) {
            this.updateUniformDirect(material, uniformName, value);
            return;
        }
        
        this.uniformBatches.push({
            material: material,
            uniformName: uniformName,
            value: value,
            timestamp: performance.now()
        });
        
        // Process batch if it gets too large
        if (this.uniformBatches.length >= this.config.maxUniformsPerBatch) {
            this.processBatchedUpdates();
        }
    }
    
    processBatchedUpdates() {
        if (this.uniformBatches.length === 0) return;
        
        // Group updates by material for efficiency
        const materialGroups = new Map();
        
        for (const batch of this.uniformBatches) {
            if (!materialGroups.has(batch.material)) {
                materialGroups.set(batch.material, []);
            }
            materialGroups.get(batch.material).push(batch);
        }
        
        // Apply grouped updates
        for (const [material, batches] of materialGroups) {
            for (const batch of batches) {
                this.updateUniformDirect(material, batch.uniformName, batch.value);
            }
        }
        
        this.stats.batchedUpdates += this.uniformBatches.length;
        this.uniformBatches.length = 0;
    }
    
    updateUniformDirect(material, uniformName, value) {
        if (!material.uniforms || !material.uniforms[uniformName]) {
            console.warn(`Uniform '${uniformName}' not found in material`);
            return false;
        }
        
        const uniform = material.uniforms[uniformName];
        
        if (this.shouldUniformUpdate(uniform.value, value)) {
            if (value && value.copy) {
                uniform.value.copy(value);
            } else {
                uniform.value = value;
            }
            return true;
        }
        
        this.stats.skippedUpdates++;
        return false;
    }
    
    // Cached uniform updates
    updateUniformWithCache(material, uniformName, value, cacheKey = null) {
        const key = cacheKey || `${material.uuid}_${uniformName}`;
        
        // Check cache first
        if (this.config.enableCaching && this.uniformCache.has(key)) {
            const cached = this.uniformCache.get(key);
            
            if (performance.now() - cached.timestamp < this.config.cacheTimeToLive) {
                if (this.valuesEqual(cached.value, value)) {
                    this.stats.cacheHits++;
                    return false; // No update needed
                }
            }
        }
        
        this.stats.cacheMisses++;
        
        // Update the uniform
        const updated = this.updateUniformDirect(material, uniformName, value);
        
        if (updated && this.config.enableCaching) {
            // Cache the new value
            this.uniformCache.set(key, {
                value: this.cloneValue(value),
                timestamp: performance.now()
            });
            
            // Clean cache if it gets too large
            if (this.uniformCache.size > this.config.maxCacheSize) {
                this.cleanCache();
            }
        }
        
        return updated;
    }
    
    valuesEqual(value1, value2) {
        if (typeof value1 === 'number' && typeof value2 === 'number') {
            return Math.abs(value1 - value2) < this.config.updateThreshold;
        }
        
        if (value1 && value1.equals && value2) {
            return value1.equals(value2);
        }
        
        return value1 === value2;
    }
    
    cloneValue(value) {
        if (value && value.clone) {
            return value.clone();
        }
        return value;
    }
    
    // Cache management
    cleanCache() {
        const currentTime = performance.now();
        const toDelete = [];
        
        for (const [key, cached] of this.uniformCache) {
            if (currentTime - cached.timestamp > this.config.cacheTimeToLive) {
                toDelete.push(key);
            }
        }
        
        for (const key of toDelete) {
            this.uniformCache.delete(key);
        }
        
        // If still too large, remove oldest entries
        if (this.uniformCache.size > this.config.maxCacheSize) {
            const entries = Array.from(this.uniformCache.entries());
            entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
            
            const toRemove = entries.slice(0, entries.length - this.config.maxCacheSize);
            for (const [key] of toRemove) {
                this.uniformCache.delete(key);
            }
        }
    }
    
    // Performance optimization methods
    optimizeForLowPerformance() {
        this.config.globalUniformsUpdateRate = 30;
        this.config.materialUniformsUpdateRate = 15;
        this.config.updateThreshold = 0.01;
        this.config.enableBatching = true;
        this.config.maxUniformsPerBatch = 100;
        
        console.log('Uniform manager optimized for low performance');
    }
    
    optimizeForHighPerformance() {
        this.config.globalUniformsUpdateRate = 60;
        this.config.materialUniformsUpdateRate = 60;
        this.config.updateThreshold = 0.001;
        this.config.enableBatching = false;
        
        console.log('Uniform manager optimized for high performance');
    }
    
    // Quality level adjustments
    setQualityLevel(level) {
        switch (level) {
            case 'minimal':
                this.config.globalUniformsUpdateRate = 15;
                this.config.materialUniformsUpdateRate = 10;
                this.config.updateThreshold = 0.05;
                break;
            case 'low':
                this.config.globalUniformsUpdateRate = 30;
                this.config.materialUniformsUpdateRate = 20;
                this.config.updateThreshold = 0.02;
                break;
            case 'medium':
                this.config.globalUniformsUpdateRate = 45;
                this.config.materialUniformsUpdateRate = 30;
                this.config.updateThreshold = 0.01;
                break;
            case 'high':
                this.config.globalUniformsUpdateRate = 60;
                this.config.materialUniformsUpdateRate = 45;
                this.config.updateThreshold = 0.005;
                break;
            case 'ultra':
                this.config.globalUniformsUpdateRate = 60;
                this.config.materialUniformsUpdateRate = 60;
                this.config.updateThreshold = 0.001;
                break;
        }
        
        console.log(`Uniform manager quality set to: ${level}`);
    }
    
    // Public API methods
    setGlobalUniform(name, value) {
        if (this.globalUniforms.has(name)) {
            const uniform = this.globalUniforms.get(name);
            
            if (this.shouldUniformUpdate(uniform.value, value)) {
                if (value && value.copy) {
                    uniform.value.copy(value);
                } else {
                    uniform.value = value;
                }
                this.stats.globalUniformUpdates++;
            }
        }
    }
    
    getGlobalUniform(name) {
        const uniform = this.globalUniforms.get(name);
        return uniform ? uniform.value : null;
    }
    
    // Statistics and monitoring
    getStats() {
        return {
            ...this.stats,
            registeredMaterials: this.registeredMaterials.size,
            globalUniforms: this.globalUniforms.size,
            cacheSize: this.uniformCache.size,
            batchQueueSize: this.uniformBatches.length,
            updateRates: {
                global: this.config.globalUniformsUpdateRate,
                material: this.config.materialUniformsUpdateRate
            }
        };
    }
    
    getPerformanceReport() {
        const stats = this.getStats();
        
        return {
            efficiency: {
                cacheHitRatio: stats.cacheHits / (stats.cacheHits + stats.cacheMisses) || 0,
                updateSkipRatio: stats.skippedUpdates / (stats.globalUniformUpdates + stats.materialUniformUpdates) || 0,
                batchEfficiency: stats.batchedUpdates / stats.materialUniformUpdates || 0
            },
            performance: stats,
            config: { ...this.config }
        };
    }
    
    // Configuration management
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        console.log('ShaderUniformManager configuration updated');
    }
    
    // Cleanup and disposal
    dispose() {
        this.globalUniforms.clear();
        this.materialUniforms.clear();
        this.uniformCache.clear();
        this.registeredMaterials.clear();
        this.uniformBatches.length = 0;
        
        console.log('ShaderUniformManager disposed');
    }
}