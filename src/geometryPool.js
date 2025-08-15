export class GeometryPool {
    constructor(characterGeometry, geometryOptimizer) {
        this.characterGeometry = characterGeometry;
        this.geometryOptimizer = geometryOptimizer;
        
        // Pool configurations
        this.poolConfig = {
            maxPoolSize: 200,
            preloadCharacters: 50,
            cleanupInterval: 30000, // 30 seconds
            memoryThreshold: 50 * 1024 * 1024 // 50MB
        };
        
        // Template pools for different character types
        this.templatePools = new Map();
        this.activeGeometries = new Set();
        this.poolStats = new Map();
        
        // Memory management
        this.memoryUsage = 0;
        this.cleanupTimer = null;
        this.isInitialized = false;
        
        // Pool categories
        this.poolCategories = [
            'katakana',
            'latin_upper', 
            'latin_lower',
            'numbers',
            'symbols',
            'matrix_symbols'
        ];
        
        this.initializePools();
        this.startCleanupTimer();
    }

    initializePools() {
        try {
            for (const category of this.poolCategories) {
                this.templatePools.set(category, {
                    available: [],
                    inUse: new Set(),
                    templates: new Map(),
                    totalCreated: 0,
                    totalReused: 0,
                    memoryUsage: 0
                });
                
                this.poolStats.set(category, {
                    hits: 0,
                    misses: 0,
                    created: 0,
                    disposed: 0,
                    memoryPeak: 0
                });
            }
            
            this.isInitialized = true;
            console.log('Geometry pools initialized for categories:', this.poolCategories);
        } catch (error) {
            console.error('Failed to initialize geometry pools:', error);
        }
    }

    async preloadGeometries(characterSetManager) {
        try {
            console.log('Preloading common geometries...');
            let preloadCount = 0;
            
            for (const category of this.poolCategories) {
                const characters = characterSetManager.getCharacterSet(category);
                const preloadLimit = Math.min(this.poolConfig.preloadCharacters, characters.length);
                
                for (let i = 0; i < preloadLimit; i++) {
                    const character = characters[i];
                    this.createTemplate(character, category);
                    preloadCount++;
                }
            }
            
            console.log(`Preloaded ${preloadCount} geometry templates`);
            this.updateMemoryUsage();
        } catch (error) {
            console.error('Geometry preloading failed:', error);
        }
    }

    createTemplate(character, category = 'matrix') {
        try {
            const pool = this.templatePools.get(category);
            if (!pool) {
                console.warn(`Pool category "${category}" not found`);
                return null;
            }

            // Check if template already exists
            if (pool.templates.has(character)) {
                return pool.templates.get(character);
            }

            // Create new geometry
            const geometry = this.characterGeometry.createGeometry(character);
            if (!geometry) {
                return null;
            }

            // Optimize the geometry
            const optimizedGeometry = this.geometryOptimizer.optimizeGeometry(geometry);
            
            // Store as template
            const template = {
                character: character,
                geometry: optimizedGeometry,
                createdAt: Date.now(),
                useCount: 0,
                lastUsed: null,
                memoryUsage: this.estimateGeometryMemory(optimizedGeometry)
            };

            pool.templates.set(character, template);
            pool.totalCreated++;
            pool.memoryUsage += template.memoryUsage;
            
            const stats = this.poolStats.get(category);
            stats.created++;
            stats.memoryPeak = Math.max(stats.memoryPeak, pool.memoryUsage);

            return template;
        } catch (error) {
            console.error(`Failed to create template for character "${character}":`, error);
            return null;
        }
    }

    getGeometry(character, category = null, config = {}) {
        try {
            // Determine category if not provided
            if (!category) {
                category = this.determineCategory(character);
            }

            const pool = this.templatePools.get(category);
            if (!pool) {
                return this.createFallbackGeometry(character, config);
            }

            const stats = this.poolStats.get(category);

            // Check for available pooled geometry
            const available = pool.available.find(item => 
                item.character === character && 
                this.configMatches(item.config, config)
            );

            if (available) {
                // Remove from available and mark as in use
                const index = pool.available.indexOf(available);
                pool.available.splice(index, 1);
                pool.inUse.add(available);
                
                available.lastUsed = Date.now();
                available.useCount++;
                
                stats.hits++;
                pool.totalReused++;
                
                return available.geometry.clone();
            }

            // Check template and create new instance
            if (pool.templates.has(character)) {
                const template = pool.templates.get(character);
                const newGeometry = template.geometry.clone();
                
                const poolItem = {
                    character: character,
                    geometry: newGeometry,
                    config: { ...config },
                    createdAt: Date.now(),
                    lastUsed: Date.now(),
                    useCount: 1,
                    fromTemplate: true
                };

                pool.inUse.add(poolItem);
                template.useCount++;
                template.lastUsed = Date.now();
                
                stats.hits++;
                return newGeometry;
            }

            // Create new template and return geometry
            stats.misses++;
            
            try {
                const template = this.createTemplate(character, category);
                
                if (template && template.geometry) {
                    return template.geometry.clone();
                }
            } catch (templateError) {
                console.warn(`Template creation failed for character "${character}":`, templateError);
            }

            return this.createFallbackGeometry(character, config);
        } catch (error) {
            console.error(`Failed to get geometry for character "${character}":`, error);
            return this.createFallbackGeometry(character, config);
        }
    }

    returnGeometry(geometry, character, category = null) {
        try {
            if (!category) {
                category = this.determineCategory(character);
            }

            const pool = this.templatePools.get(category);
            if (!pool) {
                geometry.dispose();
                return;
            }

            // Find the item in use
            const inUseItem = Array.from(pool.inUse).find(item => 
                item.character === character && item.geometry === geometry
            );

            if (inUseItem) {
                pool.inUse.delete(inUseItem);
                
                // Check if pool has space
                if (pool.available.length < this.poolConfig.maxPoolSize) {
                    pool.available.push(inUseItem);
                } else {
                    // Pool is full, dispose the geometry
                    geometry.dispose();
                    const stats = this.poolStats.get(category);
                    stats.disposed++;
                }
            } else {
                // Orphaned geometry, dispose it
                geometry.dispose();
            }
        } catch (error) {
            console.error('Failed to return geometry to pool:', error);
            geometry.dispose();
        }
    }

    determineCategory(character) {
        // Simple character categorization
        if (/[\u30A0-\u30FF]/.test(character)) return 'katakana';
        if (/[A-Z]/.test(character)) return 'latin_upper';
        if (/[a-z]/.test(character)) return 'latin_lower';
        if (/[0-9]/.test(character)) return 'numbers';
        if (/[!@#$%^&*()_+\-=[\]{}|;':",./<>?]/.test(character)) return 'symbols';
        return 'matrix_symbols';
    }

    configMatches(config1, config2) {
        // Simple config comparison
        const keys1 = Object.keys(config1);
        const keys2 = Object.keys(config2);
        
        if (keys1.length !== keys2.length) return false;
        
        for (const key of keys1) {
            if (config1[key] !== config2[key]) return false;
        }
        
        return true;
    }

    createFallbackGeometry(character, config) {
        try {
            return this.characterGeometry.createGeometry(character, config);
        } catch (error) {
            console.error('Fallback geometry creation failed:', error);
            return null;
        }
    }

    estimateGeometryMemory(geometry) {
        if (!geometry || !geometry.attributes) return 0;
        
        let memory = 0;
        for (const name in geometry.attributes) {
            const attribute = geometry.attributes[name];
            memory += attribute.array.byteLength;
        }
        
        if (geometry.index) {
            memory += geometry.index.array.byteLength;
        }
        
        return memory;
    }

    updateMemoryUsage() {
        this.memoryUsage = 0;
        for (const pool of this.templatePools.values()) {
            this.memoryUsage += pool.memoryUsage;
        }
    }

    cleanup() {
        try {
            const now = Date.now();
            const maxAge = 300000; // 5 minutes
            let disposedCount = 0;

            for (const [category, pool] of this.templatePools) {
                // Clean up old available geometries
                pool.available = pool.available.filter(item => {
                    if (now - item.lastUsed > maxAge) {
                        item.geometry.dispose();
                        disposedCount++;
                        return false;
                    }
                    return true;
                });

                // Clean up old templates
                for (const [character, template] of pool.templates) {
                    if (template.useCount === 0 && now - template.createdAt > maxAge) {
                        template.geometry.dispose();
                        pool.templates.delete(character);
                        pool.memoryUsage -= template.memoryUsage;
                        disposedCount++;
                    }
                }
            }

            this.updateMemoryUsage();
            
            if (disposedCount > 0) {
                console.log(`Cleaned up ${disposedCount} unused geometries`);
            }

            // Force cleanup if memory usage is too high
            if (this.memoryUsage > this.poolConfig.memoryThreshold) {
                this.forceCleanup();
            }
        } catch (error) {
            console.error('Pool cleanup failed:', error);
        }
    }

    forceCleanup() {
        try {
            console.log('Force cleanup triggered - memory usage:', this.getMemoryUsageString());
            
            let disposedCount = 0;
            
            for (const [category, pool] of this.templatePools) {
                // Keep only the most recently used templates
                const templates = Array.from(pool.templates.entries())
                    .sort((a, b) => (b[1].lastUsed || 0) - (a[1].lastUsed || 0))
                    .slice(10); // Keep top 10 per category

                for (const [character, template] of templates) {
                    template.geometry.dispose();
                    pool.templates.delete(character);
                    pool.memoryUsage -= template.memoryUsage;
                    disposedCount++;
                }

                // Clear available geometries
                for (const item of pool.available) {
                    item.geometry.dispose();
                    disposedCount++;
                }
                pool.available.length = 0;
            }

            this.updateMemoryUsage();
            console.log(`Force cleanup disposed ${disposedCount} geometries, new memory usage:`, this.getMemoryUsageString());
        } catch (error) {
            console.error('Force cleanup failed:', error);
        }
    }

    startCleanupTimer() {
        if (this.cleanupTimer) {
            clearInterval(this.cleanupTimer);
        }

        this.cleanupTimer = setInterval(() => {
            this.cleanup();
        }, this.poolConfig.cleanupInterval);
    }

    getPoolStats() {
        const stats = {};
        
        for (const [category, poolStats] of this.poolStats) {
            const pool = this.templatePools.get(category);
            
            stats[category] = {
                ...poolStats,
                templates: pool.templates.size,
                available: pool.available.length,
                inUse: pool.inUse.size,
                memoryUsage: this.formatBytes(pool.memoryUsage),
                hitRate: poolStats.hits / Math.max(1, poolStats.hits + poolStats.misses)
            };
        }

        return {
            categories: stats,
            totalMemory: this.getMemoryUsageString(),
            totalTemplates: Array.from(this.templatePools.values()).reduce((sum, pool) => sum + pool.templates.size, 0)
        };
    }

    getMemoryUsageString() {
        return this.formatBytes(this.memoryUsage);
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    dispose() {
        try {
            if (this.cleanupTimer) {
                clearInterval(this.cleanupTimer);
                this.cleanupTimer = null;
            }

            // Dispose all geometries
            for (const pool of this.templatePools.values()) {
                // Dispose templates
                for (const template of pool.templates.values()) {
                    template.geometry.dispose();
                }

                // Dispose available geometries
                for (const item of pool.available) {
                    item.geometry.dispose();
                }

                // Dispose in-use geometries
                for (const item of pool.inUse) {
                    item.geometry.dispose();
                }
            }

            this.templatePools.clear();
            this.poolStats.clear();
            this.activeGeometries.clear();
            this.memoryUsage = 0;
            this.isInitialized = false;

            console.log('GeometryPool disposed');
        } catch (error) {
            console.error('GeometryPool disposal failed:', error);
        }
    }

    /**
     * Validate if a character can be rendered by testing geometry creation
     * @param {string} character - Character to validate
     * @returns {boolean} - True if character can be rendered, false otherwise
     */
    validateCharacter(character) {
        try {
            // Try to create geometry for this character
            const geometry = this.characterGeometry.createGeometry(character);
            
            // If geometry creation succeeded, dispose it and return true
            if (geometry) {
                geometry.dispose();
                return true;
            }
            
            // Geometry creation failed
            return false;
        } catch (error) {
            // Any error during geometry creation means character is not renderable
            return false;
        }
    }

    /**
     * Validate multiple characters and return results
     * @param {string[]} characters - Array of characters to validate
     * @returns {Object} - Object with valid and invalid character arrays
     */
    validateCharacters(characters) {
        const results = {
            valid: [],
            invalid: [],
            total: characters.length
        };

        for (const character of characters) {
            if (this.validateCharacter(character)) {
                results.valid.push(character);
            } else {
                results.invalid.push(character);
            }
        }

        return results;
    }
}