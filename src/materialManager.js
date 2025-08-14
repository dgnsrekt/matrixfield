import { MaterialVariantFactory } from './materialVariants.js';

export class MaterialManager {
    constructor() {
        this.variantFactory = new MaterialVariantFactory();
        this.materialPool = new Map();
        this.activeMaterials = new Set();
        this.referenceCount = new Map();
        this.materialCache = new Map();
        
        this.config = {
            maxPoolSize: 100,
            maxCacheSize: 50,
            cleanupInterval: 30000, // 30 seconds
            enableReferenceTracking: true
        };
        
        this.stats = {
            materialsCreated: 0,
            materialsReused: 0,
            materialsDisposed: 0,
            cacheHits: 0,
            cacheMisses: 0,
            poolHits: 0,
            poolMisses: 0
        };
        
        this.startCleanupTimer();
        console.log('MaterialManager initialized');
    }

    // Main material acquisition method
    getMaterial(variantName = 'foreground', customOptions = {}) {
        try {
            const cacheKey = this.generateCacheKey(variantName, customOptions);
            
            // Check cache first
            if (this.materialCache.has(cacheKey)) {
                const cachedMaterial = this.materialCache.get(cacheKey);
                if (cachedMaterial.isValid()) {
                    this.stats.cacheHits++;
                    return this.referenceMaterial(cachedMaterial);
                } else {
                    // Remove invalid material from cache
                    this.materialCache.delete(cacheKey);
                }
            }
            
            this.stats.cacheMisses++;
            
            // Check pool for available materials
            const poolKey = variantName;
            if (this.materialPool.has(poolKey)) {
                const pool = this.materialPool.get(poolKey);
                if (pool.length > 0) {
                    const material = pool.pop();
                    this.stats.poolHits++;
                    this.stats.materialsReused++;
                    
                    // Apply custom options if needed
                    this.applyCustomOptions(material, customOptions);
                    
                    return this.referenceMaterial(material);
                }
            }
            
            this.stats.poolMisses++;
            
            // Create new material
            const material = this.variantFactory.createMaterial(variantName, customOptions);
            this.stats.materialsCreated++;
            
            // Cache the material
            if (this.materialCache.size < this.config.maxCacheSize) {
                this.materialCache.set(cacheKey, material);
            }
            
            return this.referenceMaterial(material);
        } catch (error) {
            console.error('Failed to get material:', error);
            return this.variantFactory.createMaterial('foreground'); // Fallback
        }
    }

    // Specialized material getters
    getRainMaterial(position = 0, rainLength = 10) {
        const material = this.variantFactory.createRainDropMaterial(position, rainLength);
        return this.referenceMaterial(material);
    }

    getLayeredMaterial(layer = 0) {
        const material = this.variantFactory.createLayeredMaterial(layer);
        return this.referenceMaterial(material);
    }

    getRandomMaterial() {
        const material = this.variantFactory.createRandomVariant();
        return this.referenceMaterial(material);
    }

    // Reference tracking
    referenceMaterial(material) {
        if (!this.config.enableReferenceTracking) {
            return material;
        }
        
        this.activeMaterials.add(material);
        
        const currentCount = this.referenceCount.get(material) || 0;
        this.referenceCount.set(material, currentCount + 1);
        
        return material;
    }

    // Return material to pool
    returnMaterial(material, variantName = null) {
        try {
            if (!material || !material.isValid()) {
                return;
            }

            // Update reference count
            if (this.config.enableReferenceTracking) {
                const currentCount = this.referenceCount.get(material) || 0;
                if (currentCount > 1) {
                    this.referenceCount.set(material, currentCount - 1);
                    return; // Still has references
                } else {
                    this.referenceCount.delete(material);
                    this.activeMaterials.delete(material);
                }
            }

            // Determine variant name if not provided
            if (!variantName && material.getMaterial() && material.getMaterial().userData.variant) {
                variantName = material.getMaterial().userData.variant;
            }
            
            if (!variantName) {
                variantName = 'foreground'; // Default fallback
            }

            // Reset material to default state
            material.reset();

            // Add to pool if there's space
            if (!this.materialPool.has(variantName)) {
                this.materialPool.set(variantName, []);
            }

            const pool = this.materialPool.get(variantName);
            if (pool.length < this.config.maxPoolSize) {
                pool.push(material);
            } else {
                // Pool is full, dispose the material
                this.disposeMaterial(material);
            }
        } catch (error) {
            console.error('Failed to return material to pool:', error);
            this.disposeMaterial(material);
        }
    }

    // Apply custom options to existing material
    applyCustomOptions(material, options) {
        if (!material || !options || Object.keys(options).length === 0) {
            return;
        }

        try {
            if (options.color !== undefined) material.setColor(options.color);
            if (options.emissive !== undefined) material.setEmissive(options.emissive);
            if (options.emissiveIntensity !== undefined) material.setEmissiveIntensity(options.emissiveIntensity);
            if (options.opacity !== undefined) material.setOpacity(options.opacity);
            if (options.wireframe !== undefined) material.setWireframe(options.wireframe);
        } catch (error) {
            console.error('Failed to apply custom options to material:', error);
        }
    }

    // Cache key generation
    generateCacheKey(variantName, customOptions) {
        const optionsStr = JSON.stringify(customOptions, Object.keys(customOptions).sort());
        return `${variantName}_${this.hashCode(optionsStr)}`;
    }

    hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        return hash.toString(36);
    }

    // Material disposal
    disposeMaterial(material) {
        try {
            if (material && material.dispose) {
                material.dispose();
                this.stats.materialsDisposed++;
            }
            
            // Clean up references
            this.activeMaterials.delete(material);
            this.referenceCount.delete(material);
            
            // Remove from cache
            for (const [key, cachedMaterial] of this.materialCache.entries()) {
                if (cachedMaterial === material) {
                    this.materialCache.delete(key);
                    break;
                }
            }
        } catch (error) {
            console.error('Failed to dispose material:', error);
        }
    }

    // Batch operations
    createMaterialBatch(requests) {
        const materials = [];
        
        for (const request of requests) {
            const { variantName = 'foreground', customOptions = {}, count = 1 } = request;
            
            for (let i = 0; i < count; i++) {
                const material = this.getMaterial(variantName, customOptions);
                materials.push(material);
            }
        }
        
        return materials;
    }

    returnMaterialBatch(materials) {
        for (const material of materials) {
            this.returnMaterial(material);
        }
    }

    // Cleanup and maintenance
    cleanup() {
        try {
            console.log('Running material cleanup...');
            
            // Clean up invalid materials from cache
            for (const [key, material] of this.materialCache.entries()) {
                if (!material.isValid()) {
                    this.materialCache.delete(key);
                    this.disposeMaterial(material);
                }
            }
            
            // Clean up pools - remove materials that haven't been used recently
            for (const [variantName, pool] of this.materialPool.entries()) {
                // Keep only half the pool size to free up memory
                const keepCount = Math.floor(this.config.maxPoolSize / 2);
                if (pool.length > keepCount) {
                    const toDispose = pool.splice(keepCount);
                    toDispose.forEach(material => this.disposeMaterial(material));
                }
            }
            
            console.log('Material cleanup completed');
        } catch (error) {
            console.error('Material cleanup failed:', error);
        }
    }

    startCleanupTimer() {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
        }
        
        this.cleanupTimer = setInterval(() => {
            this.cleanup();
        }, this.config.cleanupInterval);
    }

    // Statistics and monitoring
    getStats() {
        return {
            ...this.stats,
            activeMaterials: this.activeMaterials.size,
            poolSizes: this.getPoolSizes(),
            cacheSize: this.materialCache.size,
            totalReferences: Array.from(this.referenceCount.values()).reduce((sum, count) => sum + count, 0),
            efficiency: {
                cacheHitRate: this.stats.cacheHits / Math.max(1, this.stats.cacheHits + this.stats.cacheMisses),
                poolHitRate: this.stats.poolHits / Math.max(1, this.stats.poolHits + this.stats.poolMisses),
                reuseRate: this.stats.materialsReused / Math.max(1, this.stats.materialsCreated + this.stats.materialsReused)
            }
        };
    }
    
    // Theme and color management
    updateThemeColors(colorConfig) {
        try {
            // Update colors in variant factory
            if (this.variantFactory && this.variantFactory.updateThemeColors) {
                this.variantFactory.updateThemeColors(colorConfig);
            }
            
            // Clear material cache to force recreation with new colors
            this.materialCache.clear();
            
            // Update active materials if possible
            for (const material of this.activeMaterials) {
                if (material && material.updateColors) {
                    material.updateColors(colorConfig);
                } else if (material.material && material.material.color) {
                    // Fallback for basic color update
                    if (colorConfig.primary) {
                        material.material.color.setStyle(colorConfig.primary);
                    }
                }
            }
            
            console.log('Theme colors updated:', colorConfig);
        } catch (error) {
            console.error('Failed to update theme colors:', error);
        }
    }

    getPoolSizes() {
        const sizes = {};
        for (const [variantName, pool] of this.materialPool.entries()) {
            sizes[variantName] = pool.length;
        }
        return sizes;
    }

    getMemoryUsage() {
        return {
            activeMaterials: this.activeMaterials.size,
            cachedMaterials: this.materialCache.size,
            pooledMaterials: Array.from(this.materialPool.values()).reduce((sum, pool) => sum + pool.length, 0),
            totalReferences: this.referenceCount.size
        };
    }

    // Configuration
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        
        if (newConfig.cleanupInterval) {
            this.startCleanupTimer();
        }
    }

    // Variant factory pass-through methods
    getVariantNames() {
        return this.variantFactory.getPresetNames();
    }

    addVariant(name, config) {
        return this.variantFactory.addPreset(name, config);
    }

    removeVariant(name) {
        // Clear any pooled materials for this variant
        if (this.materialPool.has(name)) {
            const pool = this.materialPool.get(name);
            pool.forEach(material => this.disposeMaterial(material));
            this.materialPool.delete(name);
        }
        
        return this.variantFactory.removePreset(name);
    }

    // Complete disposal
    dispose() {
        try {
            console.log('Disposing MaterialManager...');
            
            // Stop cleanup timer
            if (this.cleanupTimer) {
                clearInterval(this.cleanupTimer);
                this.cleanupTimer = null;
            }
            
            // Dispose all active materials
            for (const material of this.activeMaterials) {
                this.disposeMaterial(material);
            }
            
            // Dispose all pooled materials
            for (const pool of this.materialPool.values()) {
                pool.forEach(material => this.disposeMaterial(material));
            }
            
            // Dispose all cached materials
            for (const material of this.materialCache.values()) {
                this.disposeMaterial(material);
            }
            
            // Dispose variant factory
            this.variantFactory.dispose();
            
            // Clear all collections
            this.materialPool.clear();
            this.activeMaterials.clear();
            this.referenceCount.clear();
            this.materialCache.clear();
            
            console.log('MaterialManager disposed');
        } catch (error) {
            console.error('MaterialManager disposal failed:', error);
        }
    }
}