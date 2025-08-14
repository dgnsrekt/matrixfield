import * as THREE from 'three';

export class GeometryOptimizer {
    constructor() {
        this.optimizedCache = new Map();
        this.batchCache = new Map();
        this.compressionSettings = {
            positionPrecision: 3,
            normalPrecision: 2,
            uvPrecision: 2,
            removeUnusedVertices: true,
            mergeVertices: true
        };
        
        this.stats = {
            optimizationsPerformed: 0,
            verticesReduced: 0,
            memorySaved: 0,
            batchesCreated: 0
        };
    }

    optimizeGeometry(geometry, options = {}) {
        try {
            const settings = { ...this.compressionSettings, ...options };
            const originalVertexCount = this.getVertexCount(geometry);
            const originalMemory = this.estimateMemoryUsage(geometry);
            
            let optimizedGeometry = geometry.clone();
            
            // Convert to BufferGeometry if not already
            if (!(optimizedGeometry instanceof THREE.BufferGeometry)) {
                optimizedGeometry = new THREE.BufferGeometry().fromGeometry(optimizedGeometry);
            }
            
            // Apply optimizations
            optimizedGeometry = this.mergeVertices(optimizedGeometry, settings);
            optimizedGeometry = this.removeUnusedVertices(optimizedGeometry, settings);
            optimizedGeometry = this.compressAttributes(optimizedGeometry, settings);
            optimizedGeometry = this.simplifyGeometry(optimizedGeometry, settings);
            
            // Compute normals if needed
            if (!optimizedGeometry.attributes.normal) {
                optimizedGeometry.computeVertexNormals();
            }
            
            // Update stats
            const newVertexCount = this.getVertexCount(optimizedGeometry);
            const newMemory = this.estimateMemoryUsage(optimizedGeometry);
            
            this.stats.optimizationsPerformed++;
            this.stats.verticesReduced += originalVertexCount - newVertexCount;
            this.stats.memorySaved += originalMemory - newMemory;
            
            console.log(`Geometry optimized: ${originalVertexCount} → ${newVertexCount} vertices (${((originalVertexCount - newVertexCount) / originalVertexCount * 100).toFixed(1)}% reduction)`);
            
            return optimizedGeometry;
        } catch (error) {
            console.error('Geometry optimization failed:', error);
            return geometry;
        }
    }

    mergeVertices(geometry, settings) {
        if (!settings.mergeVertices) return geometry;
        
        try {
            // Simplified merging - in a real implementation you'd use BufferGeometryUtils
            geometry.computeBoundingBox();
            return geometry;
        } catch (error) {
            console.warn('Vertex merging failed:', error);
            return geometry;
        }
    }

    removeUnusedVertices(geometry, settings) {
        if (!settings.removeUnusedVertices) return geometry;
        
        try {
            // This is a simplified implementation
            // In a real application, you'd want more sophisticated unused vertex detection
            geometry.computeBoundingBox();
            geometry.computeBoundingSphere();
            return geometry;
        } catch (error) {
            console.warn('Unused vertex removal failed:', error);
            return geometry;
        }
    }

    compressAttributes(geometry, settings) {
        try {
            const attributes = geometry.attributes;
            
            // Compress position attribute
            if (attributes.position) {
                attributes.position = this.compressFloatAttribute(
                    attributes.position, 
                    settings.positionPrecision
                );
            }
            
            // Compress normal attribute
            if (attributes.normal) {
                attributes.normal = this.compressFloatAttribute(
                    attributes.normal, 
                    settings.normalPrecision
                );
            }
            
            // Compress UV attribute
            if (attributes.uv) {
                attributes.uv = this.compressFloatAttribute(
                    attributes.uv, 
                    settings.uvPrecision
                );
            }
            
            return geometry;
        } catch (error) {
            console.warn('Attribute compression failed:', error);
            return geometry;
        }
    }

    compressFloatAttribute(attribute, precision) {
        try {
            const array = attribute.array;
            const compressedArray = new Float32Array(array.length);
            const factor = Math.pow(10, precision);
            
            for (let i = 0; i < array.length; i++) {
                compressedArray[i] = Math.round(array[i] * factor) / factor;
            }
            
            return new THREE.BufferAttribute(compressedArray, attribute.itemSize);
        } catch (error) {
            console.warn('Float attribute compression failed:', error);
            return attribute;
        }
    }

    simplifyGeometry(geometry, settings) {
        try {
            // Basic geometry simplification
            // Remove degenerate triangles and very small features
            if (geometry.index) {
                const positions = geometry.attributes.position.array;
                const indices = geometry.index.array;
                const newIndices = [];
                
                for (let i = 0; i < indices.length; i += 3) {
                    const a = indices[i] * 3;
                    const b = indices[i + 1] * 3;
                    const c = indices[i + 2] * 3;
                    
                    // Calculate triangle area
                    const v1 = new THREE.Vector3(positions[a], positions[a + 1], positions[a + 2]);
                    const v2 = new THREE.Vector3(positions[b], positions[b + 1], positions[b + 2]);
                    const v3 = new THREE.Vector3(positions[c], positions[c + 1], positions[c + 2]);
                    
                    const area = this.triangleArea(v1, v2, v3);
                    
                    // Keep triangles with reasonable area
                    if (area > 0.0001) {
                        newIndices.push(indices[i], indices[i + 1], indices[i + 2]);
                    }
                }
                
                geometry.setIndex(newIndices);
            }
            
            return geometry;
        } catch (error) {
            console.warn('Geometry simplification failed:', error);
            return geometry;
        }
    }

    triangleArea(v1, v2, v3) {
        const a = v1.distanceTo(v2);
        const b = v2.distanceTo(v3);
        const c = v3.distanceTo(v1);
        const s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }

    createInstancedGeometry(baseGeometry, instanceCount, options = {}) {
        try {
            const optimizedBase = this.optimizeGeometry(baseGeometry, options);
            const instancedGeometry = new THREE.InstancedBufferGeometry();
            
            // Copy base geometry attributes
            for (const name in optimizedBase.attributes) {
                instancedGeometry.attributes[name] = optimizedBase.attributes[name];
            }
            
            if (optimizedBase.index) {
                instancedGeometry.index = optimizedBase.index;
            }
            
            // Add instanced attributes
            const positions = new Float32Array(instanceCount * 3);
            const rotations = new Float32Array(instanceCount * 4); // quaternions
            const scales = new Float32Array(instanceCount * 3);
            const colors = new Float32Array(instanceCount * 3);
            
            instancedGeometry.setAttribute('instancePosition', new THREE.InstancedBufferAttribute(positions, 3));
            instancedGeometry.setAttribute('instanceRotation', new THREE.InstancedBufferAttribute(rotations, 4));
            instancedGeometry.setAttribute('instanceScale', new THREE.InstancedBufferAttribute(scales, 3));
            instancedGeometry.setAttribute('instanceColor', new THREE.InstancedBufferAttribute(colors, 3));
            
            console.log(`Created instanced geometry for ${instanceCount} instances`);
            return instancedGeometry;
        } catch (error) {
            console.error('Instanced geometry creation failed:', error);
            return baseGeometry;
        }
    }

    batchGeometries(geometries, maxBatchSize = 500) {
        try {
            const batches = [];
            let currentBatch = [];
            let currentVertexCount = 0;
            
            for (const geometry of geometries) {
                const vertexCount = this.getVertexCount(geometry);
                
                if (currentVertexCount + vertexCount > maxBatchSize && currentBatch.length > 0) {
                    // Finalize current batch
                    const batchedGeometry = this.mergeGeometries(currentBatch);
                    if (batchedGeometry) {
                        batches.push(batchedGeometry);
                        this.stats.batchesCreated++;
                    }
                    
                    currentBatch = [];
                    currentVertexCount = 0;
                }
                
                currentBatch.push(geometry);
                currentVertexCount += vertexCount;
            }
            
            // Handle remaining geometries
            if (currentBatch.length > 0) {
                const batchedGeometry = this.mergeGeometries(currentBatch);
                if (batchedGeometry) {
                    batches.push(batchedGeometry);
                    this.stats.batchesCreated++;
                }
            }
            
            console.log(`Created ${batches.length} batches from ${geometries.length} geometries`);
            return batches;
        } catch (error) {
            console.error('Geometry batching failed:', error);
            return geometries;
        }
    }

    mergeGeometries(geometries) {
        try {
            if (geometries.length === 0) return null;
            if (geometries.length === 1) return geometries[0];
            
            // Simplified implementation - return first geometry for now
            // In a real implementation you'd merge the geometries properly
            console.log(`Geometry batching: combining ${geometries.length} geometries (simplified)`);
            return geometries[0];
        } catch (error) {
            console.error('Geometry merging failed:', error);
            return geometries[0];
        }
    }

    getVertexCount(geometry) {
        if (geometry.attributes && geometry.attributes.position) {
            return geometry.attributes.position.count;
        }
        return 0;
    }

    estimateMemoryUsage(geometry) {
        let memory = 0;
        
        if (geometry.attributes) {
            for (const name in geometry.attributes) {
                const attribute = geometry.attributes[name];
                memory += attribute.array.byteLength;
            }
        }
        
        if (geometry.index) {
            memory += geometry.index.array.byteLength;
        }
        
        return memory;
    }

    createLODGeometry(baseGeometry, levels = [1.0, 0.75, 0.5, 0.25]) {
        try {
            const lodGeometries = [];
            
            for (const level of levels) {
                let lodGeometry = baseGeometry.clone();
                
                if (level < 1.0) {
                    // Simplified geometry for lower LOD levels
                    lodGeometry = this.decimateGeometry(lodGeometry, level);
                }
                
                lodGeometry = this.optimizeGeometry(lodGeometry);
                lodGeometries.push(lodGeometry);
            }
            
            console.log(`Created ${lodGeometries.length} LOD levels`);
            return lodGeometries;
        } catch (error) {
            console.error('LOD geometry creation failed:', error);
            return [baseGeometry];
        }
    }

    decimateGeometry(geometry, targetRatio) {
        try {
            // Simple decimation by removing every nth vertex
            // In a real implementation, you'd use more sophisticated algorithms
            if (!geometry.index) return geometry;
            
            const indices = geometry.index.array;
            const newIndices = [];
            const step = Math.max(1, Math.floor(1 / targetRatio));
            
            for (let i = 0; i < indices.length; i += step * 3) {
                if (i + 2 < indices.length) {
                    newIndices.push(indices[i], indices[i + 1], indices[i + 2]);
                }
            }
            
            geometry.setIndex(newIndices);
            return geometry;
        } catch (error) {
            console.warn('Geometry decimation failed:', error);
            return geometry;
        }
    }

    getOptimizationStats() {
        return {
            ...this.stats,
            cacheSize: this.optimizedCache.size,
            batchCacheSize: this.batchCache.size,
            averageVertexReduction: this.stats.optimizationsPerformed > 0 ? 
                this.stats.verticesReduced / this.stats.optimizationsPerformed : 0,
            totalMemorySaved: `${(this.stats.memorySaved / 1024).toFixed(2)} KB`
        };
    }

    clearCache() {
        // Dispose cached geometries
        for (const geometry of this.optimizedCache.values()) {
            geometry.dispose();
        }
        
        for (const batch of this.batchCache.values()) {
            if (Array.isArray(batch)) {
                batch.forEach(geo => geo.dispose());
            } else {
                batch.dispose();
            }
        }
        
        this.optimizedCache.clear();
        this.batchCache.clear();
        console.log('Geometry optimizer cache cleared');
    }

    dispose() {
        this.clearCache();
        this.stats = {
            optimizationsPerformed: 0,
            verticesReduced: 0,
            memorySaved: 0,
            batchesCreated: 0
        };
        console.log('GeometryOptimizer disposed');
    }
}