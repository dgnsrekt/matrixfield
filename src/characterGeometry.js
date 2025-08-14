import * as THREE from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';

export class CharacterGeometry {
    constructor(fontLoadingSystem) {
        this.fontSystem = fontLoadingSystem;
        this.geometryCache = new Map();
        this.defaultConfig = {
            size: 1.0,
            height: 0.2,
            curveSegments: 4,
            bevelEnabled: false,
            bevelThickness: 0.02,
            bevelSize: 0.01,
            bevelOffset: 0,
            bevelSegments: 1
        };
        
        this.stats = {
            geometriesCreated: 0,
            cacheHits: 0,
            cacheMisses: 0
        };
    }

    createGeometry(character, config = {}) {
        try {
            const finalConfig = { ...this.defaultConfig, ...config };
            const cacheKey = this.generateCacheKey(character, finalConfig);
            
            // Check cache first
            if (this.geometryCache.has(cacheKey)) {
                this.stats.cacheHits++;
                return this.geometryCache.get(cacheKey).clone();
            }
            
            this.stats.cacheMisses++;
            const geometry = this.generateTextGeometry(character, finalConfig);
            
            if (geometry) {
                // Cache the original geometry
                this.geometryCache.set(cacheKey, geometry);
                this.stats.geometriesCreated++;
                
                // Return a clone to prevent modifications to cached version
                return geometry.clone();
            }
            
            return null;
        } catch (error) {
            console.error(`Failed to create geometry for character "${character}":`, error);
            return this.createFallbackGeometry(finalConfig);
        }
    }

    generateTextGeometry(character, config) {
        const font = this.fontSystem.getDefaultFont();
        
        if (!font) {
            throw new Error('No font available for text geometry generation');
        }

        // Validate character support
        if (!this.fontSystem.validateCharacter(character, font)) {
            console.warn(`Character "${character}" not supported by font, using fallback`);
            character = this.getFallbackCharacter(character);
        }

        const textGeometry = new TextGeometry(character, {
            font: font,
            size: config.size,
            height: config.height,
            curveSegments: config.curveSegments,
            bevelEnabled: config.bevelEnabled,
            bevelThickness: config.bevelThickness,
            bevelSize: config.bevelSize,
            bevelOffset: config.bevelOffset,
            bevelSegments: config.bevelSegments
        });

        // Center the geometry
        textGeometry.computeBoundingBox();
        const boundingBox = textGeometry.boundingBox;
        
        const centerX = -(boundingBox.max.x + boundingBox.min.x) / 2;
        const centerY = -(boundingBox.max.y + boundingBox.min.y) / 2;
        const centerZ = -(boundingBox.max.z + boundingBox.min.z) / 2;
        
        textGeometry.translate(centerX, centerY, centerZ);

        return textGeometry;
    }

    createFallbackGeometry(config) {
        try {
            // Create a simple box geometry as fallback
            const size = config.size || 1.0;
            const height = config.height || 0.2;
            
            const geometry = new THREE.BoxGeometry(size * 0.6, size, height);
            console.log('Using fallback box geometry');
            return geometry;
        } catch (error) {
            console.error('Failed to create fallback geometry:', error);
            return null;
        }
    }

    getFallbackCharacter(originalChar) {
        // Map problematic characters to safe alternatives
        const fallbackMap = {
            // Japanese to Latin fallbacks
            'ア': 'A', 'イ': 'I', 'ウ': 'U', 'エ': 'E', 'オ': 'O',
            'カ': 'K', 'サ': 'S', 'タ': 'T', 'ナ': 'N', 'ハ': 'H',
            'マ': 'M', 'ヤ': 'Y', 'ラ': 'R', 'ワ': 'W'
        };
        
        return fallbackMap[originalChar] || 'A';
    }

    generateCacheKey(character, config) {
        // Create a unique key based on character and config
        const configStr = JSON.stringify(config);
        return `${character}_${this.hashCode(configStr)}`;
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

    createMultipleGeometries(characters, config = {}) {
        const geometries = [];
        
        for (const char of characters) {
            const geometry = this.createGeometry(char, config);
            if (geometry) {
                geometries.push({
                    character: char,
                    geometry: geometry
                });
            }
        }
        
        return geometries;
    }

    createRandomGeometry(characterSet = null, config = {}) {
        const character = this.fontSystem.getRandomCharacter(characterSet);
        return {
            character: character,
            geometry: this.createGeometry(character, config)
        };
    }

    createMatrixGeometry(config = {}) {
        const character = this.fontSystem.getRandomMatrixCharacter();
        return {
            character: character,
            geometry: this.createGeometry(character, config)
        };
    }

    validateGeometry(geometry) {
        if (!geometry) return false;
        
        try {
            geometry.computeBoundingBox();
            const boundingBox = geometry.boundingBox;
            
            return boundingBox && 
                   isFinite(boundingBox.min.x) && 
                   isFinite(boundingBox.max.x) &&
                   geometry.attributes.position &&
                   geometry.attributes.position.count > 0;
        } catch (error) {
            console.error('Geometry validation failed:', error);
            return false;
        }
    }

    getGeometryInfo(geometry) {
        if (!geometry) return null;
        
        geometry.computeBoundingBox();
        const boundingBox = geometry.boundingBox;
        
        return {
            vertexCount: geometry.attributes.position ? geometry.attributes.position.count : 0,
            triangleCount: geometry.index ? geometry.index.count / 3 : 0,
            boundingBox: {
                min: boundingBox.min.clone(),
                max: boundingBox.max.clone(),
                size: boundingBox.getSize(new THREE.Vector3())
            }
        };
    }

    getStats() {
        return {
            ...this.stats,
            cacheSize: this.geometryCache.size,
            cacheEfficiency: this.stats.cacheHits / (this.stats.cacheHits + this.stats.cacheMisses) || 0
        };
    }

    clearCache() {
        // Dispose all cached geometries
        for (const geometry of this.geometryCache.values()) {
            geometry.dispose();
        }
        this.geometryCache.clear();
        console.log('Character geometry cache cleared');
    }

    optimizeCache(maxSize = 100) {
        if (this.geometryCache.size <= maxSize) return;
        
        // Remove oldest entries (simple FIFO)
        const entries = Array.from(this.geometryCache.entries());
        const toRemove = entries.slice(0, entries.length - maxSize);
        
        for (const [key, geometry] of toRemove) {
            geometry.dispose();
            this.geometryCache.delete(key);
        }
        
        console.log(`Cache optimized: removed ${toRemove.length} entries`);
    }

    dispose() {
        this.clearCache();
        this.stats = {
            geometriesCreated: 0,
            cacheHits: 0,
            cacheMisses: 0
        };
        console.log('CharacterGeometry disposed');
    }
}