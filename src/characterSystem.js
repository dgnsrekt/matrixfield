import { FontLoadingSystem } from './fontLoader.js';
import { CharacterGeometry } from './characterGeometry.js';
import { CharacterSetManager } from './characterSetManager.js';
import { GeometryOptimizer } from './geometryOptimizer.js';
import { GeometryPool } from './geometryPool.js';

export class CharacterSystem {
    constructor() {
        this.fontSystem = null;
        this.characterGeometry = null;
        this.characterSetManager = null;
        this.geometryOptimizer = null;
        this.geometryPool = null;
        
        this.isInitialized = false;
        this.isPreloaded = false;
        
        this.config = {
            autoPreload: true,
            optimizeGeometries: true,
            enablePooling: true,
            defaultCharacterSet: 'matrix'
        };
    }

    async initialize(config = {}) {
        try {
            this.config = { ...this.config, ...config };
            console.log('Initializing Character System...');

            // Initialize font loading system
            this.fontSystem = new FontLoadingSystem();
            const fontSuccess = await this.fontSystem.initialize();
            
            if (!fontSuccess) {
                throw new Error('Failed to initialize font system');
            }

            // Initialize character geometry system
            this.characterGeometry = new CharacterGeometry(this.fontSystem);

            // Initialize character set manager
            this.characterSetManager = new CharacterSetManager(this.fontSystem);

            // Initialize geometry optimizer
            if (this.config.optimizeGeometries) {
                this.geometryOptimizer = new GeometryOptimizer();
            }

            // Initialize geometry pool
            if (this.config.enablePooling) {
                this.geometryPool = new GeometryPool(this.characterGeometry, this.geometryOptimizer);
            }

            // Validate and filter character sets against available geometry
            if (this.geometryPool) {
                this.validateAndFilterCharacterSets();
            }

            // Set active character set
            this.characterSetManager.setActiveCharacterSet(this.config.defaultCharacterSet);

            this.isInitialized = true;
            console.log('Character System initialized successfully');

            // Auto-preload if enabled
            if (this.config.autoPreload) {
                await this.preloadCommonCharacters();
            }

            return true;
        } catch (error) {
            console.error('Failed to initialize Character System:', error);
            return false;
        }
    }

    async preloadCommonCharacters() {
        try {
            if (!this.isInitialized) {
                console.warn('Character System not initialized');
                return false;
            }

            console.log('Preloading common characters...');

            if (this.geometryPool) {
                await this.geometryPool.preloadGeometries(this.characterSetManager);
            } else {
                // Preload without pooling
                const commonChars = this.characterSetManager.getCharacterSet('matrix').slice(0, 20);
                for (const char of commonChars) {
                    this.characterGeometry.createGeometry(char);
                }
            }

            this.isPreloaded = true;
            console.log('Character preloading completed');
            return true;
        } catch (error) {
            console.error('Character preloading failed:', error);
            return false;
        }
    }

    getCharacterGeometry(character, options = {}) {
        try {
            if (!this.isInitialized) {
                console.error('Character System not initialized');
                return null;
            }

            // Use pooling if available
            if (this.geometryPool) {
                return this.geometryPool.getGeometry(character, options.category, options.config);
            }

            // Fallback to direct creation
            return this.characterGeometry.createGeometry(character, options.config);
        } catch (error) {
            console.error(`Failed to get geometry for character "${character}":`, error);
            return null;
        }
    }

    getRandomCharacterGeometry(characterSet = null, options = {}) {
        try {
            const character = this.characterSetManager.getRandomCharacter(characterSet);
            return {
                character: character,
                geometry: this.getCharacterGeometry(character, options)
            };
        } catch (error) {
            console.error('Failed to get random character geometry:', error);
            return null;
        }
    }

    getMatrixCharacterGeometry(options = {}) {
        try {
            const character = this.characterSetManager.getRandomCharacter('matrix');
            return {
                character: character,
                geometry: this.getCharacterGeometry(character, options)
            };
        } catch (error) {
            console.error('Failed to get Matrix character geometry:', error);
            return null;
        }
    }

    returnGeometry(geometry, character, category = null) {
        if (this.geometryPool) {
            this.geometryPool.returnGeometry(geometry, character, category);
        } else {
            geometry.dispose();
        }
    }

    setActiveCharacterSet(setName) {
        if (this.characterSetManager) {
            return this.characterSetManager.setActiveCharacterSet(setName);
        }
        return false;
    }

    getActiveCharacterSet() {
        if (this.characterSetManager) {
            return this.characterSetManager.getActiveCharacterSet();
        }
        return null;
    }

    getCharacterSets() {
        if (this.characterSetManager) {
            return this.characterSetManager.getCharacterSetNames();
        }
        return [];
    }

    getCharacterSetInfo(setName) {
        if (this.characterSetManager) {
            return this.characterSetManager.getCharacterSetInfo(setName);
        }
        return null;
    }

    createCustomCharacterSet(name, characters) {
        if (this.characterSetManager) {
            return this.characterSetManager.createCustomSet(name, characters);
        }
        return false;
    }

    validateCharacterSet(setName) {
        if (this.characterSetManager) {
            return this.characterSetManager.validateCharacterSet(setName);
        }
        return null;
    }

    getSystemStats() {
        const stats = {
            initialized: this.isInitialized,
            preloaded: this.isPreloaded,
            activeCharacterSet: this.getActiveCharacterSet()
        };

        if (this.fontSystem) {
            stats.font = this.fontSystem.getFontInfo();
        }

        if (this.characterGeometry) {
            stats.geometry = this.characterGeometry.getStats();
        }

        if (this.characterSetManager) {
            stats.characterSets = this.characterSetManager.getUsageStats();
        }

        if (this.geometryOptimizer) {
            stats.optimization = this.geometryOptimizer.getOptimizationStats();
        }

        if (this.geometryPool) {
            stats.pool = this.geometryPool.getPoolStats();
        }

        return stats;
    }

    getMemoryUsage() {
        let totalMemory = 0;
        const breakdown = {};

        if (this.characterGeometry) {
            const geometryStats = this.characterGeometry.getStats();
            breakdown.geometryCache = `${geometryStats.cacheSize} items`;
        }

        if (this.geometryPool) {
            const poolStats = this.geometryPool.getPoolStats();
            breakdown.pool = poolStats.totalMemory;
            totalMemory += this.geometryPool.memoryUsage;
        }

        return {
            total: this.formatBytes(totalMemory),
            breakdown: breakdown
        };
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    cleanup() {
        console.log('Performing Character System cleanup...');

        if (this.geometryPool) {
            this.geometryPool.cleanup();
        }

        if (this.characterGeometry) {
            this.characterGeometry.optimizeCache(50); // Keep only 50 most recent
        }

        if (this.geometryOptimizer) {
            this.geometryOptimizer.clearCache();
        }
    }

    dispose() {
        try {
            console.log('Disposing Character System...');

            if (this.geometryPool) {
                this.geometryPool.dispose();
                this.geometryPool = null;
            }

            if (this.geometryOptimizer) {
                this.geometryOptimizer.dispose();
                this.geometryOptimizer = null;
            }

            if (this.characterSetManager) {
                this.characterSetManager.dispose();
                this.characterSetManager = null;
            }

            if (this.characterGeometry) {
                this.characterGeometry.dispose();
                this.characterGeometry = null;
            }

            if (this.fontSystem) {
                this.fontSystem.dispose();
                this.fontSystem = null;
            }

            this.isInitialized = false;
            this.isPreloaded = false;

            console.log('Character System disposed');
        } catch (error) {
            console.error('Character System disposal failed:', error);
        }
    }

    // Utility methods for easy access
    isReady() {
        return this.isInitialized && this.fontSystem && this.fontSystem.isInitialized();
    }

    /**
     * Validate and filter all character sets against available geometry
     * This ensures only renderable characters are used in the application
     */
    validateAndFilterCharacterSets() {
        if (!this.geometryPool || !this.characterSetManager) {
            console.warn('Cannot validate character sets: GeometryPool or CharacterSetManager not available');
            return;
        }

        console.log('Validating character sets against available geometry...');
        
        // Get all character set names
        const characterSetNames = this.characterSetManager.getCharacterSetNames();
        
        // Validate and filter each character set
        for (const setName of characterSetNames) {
            // Skip custom sets for now - focus on the core sets
            if (this.characterSetManager.customSets?.has(setName)) {
                continue;
            }
            
            try {
                this.characterSetManager.filterCharacterSetAgainstGeometry(setName, this.geometryPool);
            } catch (error) {
                console.error(`Failed to validate character set "${setName}":`, error);
            }
        }

        console.log('Character set validation completed');
    }

    getRandomMatrixCharacter() {
        return this.characterSetManager?.getRandomCharacter('matrix') || 'A';
    }

    getRandomKatakanaCharacter() {
        return this.characterSetManager?.getRandomCharacter('katakana') || 'ア';
    }

    getRandomNumberCharacter() {
        return this.characterSetManager?.getRandomCharacter('numbers') || '0';
    }
}