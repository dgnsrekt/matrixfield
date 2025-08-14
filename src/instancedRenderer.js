import * as THREE from 'three';

export class InstancedRenderer {
    constructor(maxInstances = 1000) {
        this.maxInstances = maxInstances;
        
        // Configuration
        this.config = {
            enabled: true,
            maxInstancesPerBatch: maxInstances,
            autoUpdate: true,
            frustumCulling: true,
            sortByDepth: false,
            updateFrequency: 1, // Update every frame
            enableLOD: true
        };
        
        // Instance management
        this.instanceGroups = new Map(); // geometry key -> InstanceGroup
        this.activeInstances = new Map(); // character ID -> instance info
        this.freeInstanceIndices = new Map(); // geometry key -> available indices
        this.pendingUpdates = new Set(); // instances needing matrix updates
        
        // Performance tracking
        this.stats = {
            totalInstances: 0,
            activeGroups: 0,
            drawCalls: 0,
            instancesRendered: 0,
            batchingEfficiency: 0,
            memoryUsage: 0,
            updateTime: 0,
            renderTime: 0
        };
        
        // Frame management
        this.frameCounter = 0;
        this.lastUpdateFrame = 0;
        
        // Temporary objects for calculations
        this.tempMatrix = new THREE.Matrix4();
        this.tempVector3 = new THREE.Vector3();
        this.tempQuaternion = new THREE.Quaternion();
        
        console.log('InstancedRenderer initialized with max instances:', maxInstances);
    }
    
    // Create or get instance group for a geometry
    getInstanceGroup(geometryKey, geometry, material, scene) {
        if (!this.instanceGroups.has(geometryKey)) {
            this.createInstanceGroup(geometryKey, geometry, material, scene);
        }
        return this.instanceGroups.get(geometryKey);
    }
    
    // Create new instance group
    createInstanceGroup(geometryKey, geometry, material, scene) {
        try {
            const group = {
                geometry: geometry,
                material: material,
                instances: new Map(), // instance ID -> instance data
                instancedMesh: null,
                maxCount: this.config.maxInstancesPerBatch,
                currentCount: 0,
                needsUpdate: false,
                visible: true,
                scene: scene,
                
                // Matrix arrays for efficient updates
                matrices: new Float32Array(this.config.maxInstancesPerBatch * 16),
                colors: new Float32Array(this.config.maxInstancesPerBatch * 4),
                visibility: new Float32Array(this.config.maxInstancesPerBatch),
                
                // Performance data
                lastUpdateFrame: 0,
                updateCount: 0,
                renderCount: 0
            };
            
            // Create instanced mesh
            group.instancedMesh = new THREE.InstancedMesh(
                geometry,
                material,
                this.config.maxInstancesPerBatch
            );
            
            // Configure instanced mesh
            group.instancedMesh.userData.instanceGroup = group;
            group.instancedMesh.userData.geometryKey = geometryKey;
            group.instancedMesh.castShadow = true;
            group.instancedMesh.receiveShadow = false;
            group.instancedMesh.frustumCulled = this.config.frustumCulling;
            
            // Initialize all instances as invisible
            const dummyMatrix = new THREE.Matrix4().makeScale(0, 0, 0);
            for (let i = 0; i < this.config.maxInstancesPerBatch; i++) {
                group.instancedMesh.setMatrixAt(i, dummyMatrix);
                group.instancedMesh.setColorAt(i, new THREE.Color(0, 1, 0));
            }
            
            // Mark for update
            group.instancedMesh.instanceMatrix.needsUpdate = true;
            if (group.instancedMesh.instanceColor) {
                group.instancedMesh.instanceColor.needsUpdate = true;
            }
            
            // Add to scene
            scene.add(group.instancedMesh);
            
            // Store group
            this.instanceGroups.set(geometryKey, group);
            this.freeInstanceIndices.set(geometryKey, Array.from({length: this.config.maxInstancesPerBatch}, (_, i) => i));
            
            console.log(`Created instance group for geometry: ${geometryKey} with ${this.config.maxInstancesPerBatch} instances`);
            
            return group;
        } catch (error) {
            console.error(`Failed to create instance group for ${geometryKey}:`, error);
            return null;
        }
    }
    
    // Add instance to renderer
    addInstance(characterData, geometryKey, scene) {
        try {
            if (!this.config.enabled) return false;
            
            // Get or create instance group
            const group = this.getInstanceGroup(
                geometryKey,
                characterData.geometry,
                characterData.material?.getMaterial?.() || characterData.material,
                scene
            );
            
            if (!group || group.currentCount >= group.maxCount) {
                console.warn(`Cannot add instance: group full or invalid for ${geometryKey}`);
                return false;
            }
            
            // Get available instance index
            const freeIndices = this.freeInstanceIndices.get(geometryKey);
            if (!freeIndices || freeIndices.length === 0) {
                console.warn(`No free instance indices for ${geometryKey}`);
                return false;
            }
            
            const instanceIndex = freeIndices.pop();
            const instanceId = characterData.id || characterData.mesh?.uuid || `instance_${Date.now()}_${Math.random()}`;
            
            // Create instance data
            const instance = {
                id: instanceId,
                index: instanceIndex,
                group: group,
                geometryKey: geometryKey,
                characterData: characterData,
                position: characterData.position?.clone() || new THREE.Vector3(),
                rotation: new THREE.Euler(),
                scale: new THREE.Vector3(1, 1, 1),
                color: new THREE.Color(0, 1, 0),
                visible: true,
                needsMatrixUpdate: true,
                lastUpdateFrame: 0
            };
            
            // Store instance
            group.instances.set(instanceId, instance);
            this.activeInstances.set(instanceId, instance);
            group.currentCount++;
            
            // Update matrix
            this.updateInstanceMatrix(instance);
            this.pendingUpdates.add(instanceId);
            
            this.stats.totalInstances++;
            
            return instanceId;
        } catch (error) {
            console.error('Failed to add instance:', error);
            return false;
        }
    }
    
    // Update instance transform matrix
    updateInstanceMatrix(instance) {
        if (!instance || !instance.group) return;
        
        // Build transformation matrix
        this.tempMatrix.compose(
            instance.position,
            this.tempQuaternion.setFromEuler(instance.rotation),
            instance.scale
        );
        
        // Set matrix in instanced mesh
        instance.group.instancedMesh.setMatrixAt(instance.index, this.tempMatrix);
        
        // Set color
        instance.group.instancedMesh.setColorAt(instance.index, instance.color);
        
        // Mark instance as updated
        instance.needsMatrixUpdate = false;
        instance.lastUpdateFrame = this.frameCounter;
        instance.group.needsUpdate = true;
    }
    
    // Update instance position
    updateInstancePosition(instanceId, position) {
        const instance = this.activeInstances.get(instanceId);
        if (!instance) return false;
        
        instance.position.copy(position);
        instance.needsMatrixUpdate = true;
        this.pendingUpdates.add(instanceId);
        
        return true;
    }
    
    // Update instance color
    updateInstanceColor(instanceId, color) {
        const instance = this.activeInstances.get(instanceId);
        if (!instance) return false;
        
        instance.color.copy(color);
        instance.needsMatrixUpdate = true;
        this.pendingUpdates.add(instanceId);
        
        return true;
    }
    
    // Update instance visibility
    setInstanceVisibility(instanceId, visible) {
        const instance = this.activeInstances.get(instanceId);
        if (!instance) return false;
        
        instance.visible = visible;
        
        if (!visible) {
            // Scale to zero to hide
            instance.scale.set(0, 0, 0);
        } else {
            // Restore scale (assume uniform scale of 1 by default)
            instance.scale.set(1, 1, 1);
        }
        
        instance.needsMatrixUpdate = true;
        this.pendingUpdates.add(instanceId);
        
        return true;
    }
    
    // Remove instance from renderer
    removeInstance(instanceId) {
        try {
            const instance = this.activeInstances.get(instanceId);
            if (!instance) return false;
            
            const group = instance.group;
            const geometryKey = instance.geometryKey;
            
            // Hide the instance by scaling to zero
            this.tempMatrix.makeScale(0, 0, 0);
            group.instancedMesh.setMatrixAt(instance.index, this.tempMatrix);
            
            // Return instance index to free pool
            const freeIndices = this.freeInstanceIndices.get(geometryKey);
            if (freeIndices) {
                freeIndices.push(instance.index);
            }
            
            // Remove from collections
            group.instances.delete(instanceId);
            this.activeInstances.delete(instanceId);
            this.pendingUpdates.delete(instanceId);
            
            // Update counts
            group.currentCount--;
            group.needsUpdate = true;
            this.stats.totalInstances--;
            
            return true;
        } catch (error) {
            console.error('Failed to remove instance:', error);
            return false;
        }
    }
    
    // Update all pending instances
    update(deltaTime) {
        if (!this.config.enabled || !this.config.autoUpdate) return;
        
        this.frameCounter++;
        const startTime = performance.now();
        
        // Skip update if frequency check fails
        if (this.frameCounter % this.config.updateFrequency !== 0) return;
        
        let updatedCount = 0;
        
        // Update instances that need matrix updates
        for (const instanceId of this.pendingUpdates) {
            const instance = this.activeInstances.get(instanceId);
            if (instance && instance.needsMatrixUpdate) {
                this.updateInstanceMatrix(instance);
                updatedCount++;
            }
        }
        this.pendingUpdates.clear();
        
        // Update instance mesh buffers that need it
        for (const [geometryKey, group] of this.instanceGroups) {
            if (group.needsUpdate) {
                group.instancedMesh.instanceMatrix.needsUpdate = true;
                if (group.instancedMesh.instanceColor) {
                    group.instancedMesh.instanceColor.needsUpdate = true;
                }
                group.needsUpdate = false;
                group.lastUpdateFrame = this.frameCounter;
                group.updateCount++;
            }
            
            // Update instance count for rendering
            group.instancedMesh.count = group.currentCount;
        }
        
        // Update statistics
        this.updateStats(updatedCount, performance.now() - startTime);
        this.lastUpdateFrame = this.frameCounter;
    }
    
    // Batch update multiple instances
    batchUpdateInstances(updates) {
        const startTime = performance.now();
        let processedCount = 0;
        
        for (const update of updates) {
            const instance = this.activeInstances.get(update.instanceId);
            if (!instance) continue;
            
            // Apply updates
            if (update.position) instance.position.copy(update.position);
            if (update.rotation) instance.rotation.copy(update.rotation);
            if (update.scale) instance.scale.copy(update.scale);
            if (update.color) instance.color.copy(update.color);
            if (update.visible !== undefined) {
                instance.visible = update.visible;
                if (!update.visible) {
                    instance.scale.set(0, 0, 0);
                }
            }
            
            // Mark for update
            instance.needsMatrixUpdate = true;
            this.pendingUpdates.add(update.instanceId);
            processedCount++;
        }
        
        console.log(`Batch updated ${processedCount} instances in ${(performance.now() - startTime).toFixed(2)}ms`);
    }
    
    // Cull instances based on frustum or distance
    cullInstances(camera, maxDistance = null) {
        if (!this.config.frustumCulling) return;
        
        let culledCount = 0;
        
        for (const [instanceId, instance] of this.activeInstances) {
            let shouldCull = false;
            
            // Distance culling
            if (maxDistance) {
                const distance = camera.position.distanceTo(instance.position);
                shouldCull = distance > maxDistance;
            }
            
            // Apply culling
            if (shouldCull !== !instance.visible) {
                this.setInstanceVisibility(instanceId, !shouldCull);
                if (shouldCull) culledCount++;
            }
        }
        
        return culledCount;
    }
    
    // Get instances for a specific geometry
    getInstancesByGeometry(geometryKey) {
        const group = this.instanceGroups.get(geometryKey);
        return group ? Array.from(group.instances.values()) : [];
    }
    
    // Get all active instances
    getAllInstances() {
        return Array.from(this.activeInstances.values());
    }
    
    // Update performance statistics
    updateStats(updatedInstances, updateTime) {
        this.stats.activeGroups = this.instanceGroups.size;
        this.stats.drawCalls = this.instanceGroups.size; // One draw call per group
        this.stats.instancesRendered = this.stats.totalInstances;
        this.stats.updateTime = updateTime;
        
        // Calculate batching efficiency
        const totalPossibleDrawCalls = this.stats.totalInstances;
        this.stats.batchingEfficiency = totalPossibleDrawCalls > 0 
            ? ((totalPossibleDrawCalls - this.stats.drawCalls) / totalPossibleDrawCalls) * 100 
            : 0;
        
        // Estimate memory usage (rough approximation)
        this.stats.memoryUsage = this.stats.activeGroups * this.config.maxInstancesPerBatch * (16 * 4 + 4 * 4); // Matrix + color data
    }
    
    // Enable/disable instanced rendering
    setEnabled(enabled) {
        this.config.enabled = enabled;
        
        // Show/hide all instanced meshes
        for (const [geometryKey, group] of this.instanceGroups) {
            group.instancedMesh.visible = enabled && group.visible;
        }
        
        console.log(`Instanced rendering ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    // Update configuration
    updateConfig(newConfig) {
        this.config = {
            ...this.config,
            ...newConfig
        };
        
        console.log('InstancedRenderer configuration updated:', this.config);
    }
    
    // Get performance statistics
    getStats() {
        return {
            ...this.stats,
            config: this.config,
            groupCount: this.instanceGroups.size,
            averageInstancesPerGroup: this.instanceGroups.size > 0 
                ? this.stats.totalInstances / this.instanceGroups.size 
                : 0
        };
    }
    
    // Get debug information
    getDebugInfo() {
        const debug = {
            groups: [],
            performance: this.getStats(),
            memoryBreakdown: {}
        };
        
        for (const [geometryKey, group] of this.instanceGroups) {
            debug.groups.push({
                geometryKey,
                instanceCount: group.currentCount,
                maxCount: group.maxCount,
                utilization: (group.currentCount / group.maxCount) * 100,
                updateCount: group.updateCount,
                renderCount: group.renderCount,
                needsUpdate: group.needsUpdate
            });
        }
        
        return debug;
    }
    
    // Clear all instances
    clear() {
        try {
            console.log('Clearing all instanced renderer data...');
            
            // Remove all instances
            for (const instanceId of this.activeInstances.keys()) {
                this.removeInstance(instanceId);
            }
            
            // Remove instance groups from scene and dispose
            for (const [geometryKey, group] of this.instanceGroups) {
                if (group.scene && group.instancedMesh) {
                    group.scene.remove(group.instancedMesh);
                }
                
                // Dispose instanced mesh
                if (group.instancedMesh) {
                    if (group.instancedMesh.geometry) {
                        group.instancedMesh.geometry.dispose();
                    }
                    if (group.instancedMesh.material) {
                        if (Array.isArray(group.instancedMesh.material)) {
                            group.instancedMesh.material.forEach(m => m.dispose());
                        } else {
                            group.instancedMesh.material.dispose();
                        }
                    }
                }
            }
            
            // Clear all collections
            this.instanceGroups.clear();
            this.activeInstances.clear();
            this.freeInstanceIndices.clear();
            this.pendingUpdates.clear();
            
            // Reset stats
            this.stats = {
                totalInstances: 0,
                activeGroups: 0,
                drawCalls: 0,
                instancesRendered: 0,
                batchingEfficiency: 0,
                memoryUsage: 0,
                updateTime: 0,
                renderTime: 0
            };
            
            console.log('InstancedRenderer cleared successfully');
        } catch (error) {
            console.error('Failed to clear InstancedRenderer:', error);
        }
    }
    
    // Dispose renderer
    dispose() {
        this.clear();
        console.log('InstancedRenderer disposed');
    }
}