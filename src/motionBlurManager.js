import * as THREE from 'three';

export class MotionBlurManager {
    constructor(renderer, scene, camera) {
        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        
        // Configuration
        this.config = {
            enabled: true,
            strength: 0.8, // Motion blur strength (0.0 - 1.0)
            samples: 8, // Number of samples for velocity blur
            maxVelocity: 50.0, // Maximum velocity for clamping
            minVelocity: 0.1, // Minimum velocity to apply blur
            trailLength: 0.5, // Length of trails (0.0 - 1.0)
            fadeRate: 0.95, // Rate at which trails fade
            
            // Character-specific settings
            characterTrails: {
                enabled: true,
                maxTrailLength: 8, // Maximum number of trail segments
                trailSpacing: 0.3, // Distance between trail segments
                opacityFalloff: 0.7, // Opacity reduction per segment
                scaleFalloff: 0.9, // Scale reduction per segment
                colorShift: 0.1 // Color shift for trail segments
            }
        };
        
        // Motion blur render targets
        this.motionBlurTargets = {
            current: new THREE.WebGLRenderTarget(1024, 1024, {
                minFilter: THREE.LinearFilter,
                magFilter: THREE.LinearFilter,
                format: THREE.RGBAFormat,
                type: THREE.FloatType
            }),
            previous: new THREE.WebGLRenderTarget(1024, 1024, {
                minFilter: THREE.LinearFilter,
                magFilter: THREE.LinearFilter,
                format: THREE.RGBAFormat,
                type: THREE.FloatType
            })
        };
        
        // Velocity tracking
        this.velocityData = new Map(); // Object ID -> velocity info
        this.previousPositions = new Map(); // Object ID -> previous position
        this.frameCount = 0;
        
        // Character trail system
        this.characterTrails = new Map(); // Character ID -> trail data
        this.trailPool = []; // Reusable trail segment pool
        
        // Shaders and materials
        this.motionBlurMaterial = null;
        this.velocityMaterial = null;
        this.trailMaterials = new Map(); // Material type -> trail material
        
        // Performance tracking
        this.stats = {
            trackedObjects: 0,
            activeTrails: 0,
            trailSegments: 0,
            renderTime: 0,
            updateTime: 0
        };
        
        this.initializeShaders();
        this.initializeTrailSystem();
        this.updateRenderTargetSize();
        
        console.log('MotionBlurManager initialized');
    }
    
    // Initialize motion blur shaders
    initializeShaders() {
        // Velocity buffer shader
        this.velocityMaterial = new THREE.ShaderMaterial({
            uniforms: {
                previousMatrix: { value: new THREE.Matrix4() },
                currentMatrix: { value: new THREE.Matrix4() },
                projectionMatrix: { value: this.camera.projectionMatrix },
                viewMatrix: { value: this.camera.matrixWorldInverse }
            },
            vertexShader: `
                uniform mat4 previousMatrix;
                uniform mat4 currentMatrix;
                uniform mat4 projectionMatrix;
                uniform mat4 viewMatrix;
                
                varying vec4 vCurrentPosition;
                varying vec4 vPreviousPosition;
                
                void main() {
                    vec4 worldPosition = currentMatrix * vec4(position, 1.0);
                    vec4 previousWorldPosition = previousMatrix * vec4(position, 1.0);
                    
                    vCurrentPosition = projectionMatrix * viewMatrix * worldPosition;
                    vPreviousPosition = projectionMatrix * viewMatrix * previousWorldPosition;
                    
                    gl_Position = vCurrentPosition;
                }
            `,
            fragmentShader: `
                varying vec4 vCurrentPosition;
                varying vec4 vPreviousPosition;
                
                void main() {
                    vec2 currentPos = (vCurrentPosition.xy / vCurrentPosition.w) * 0.5 + 0.5;
                    vec2 previousPos = (vPreviousPosition.xy / vPreviousPosition.w) * 0.5 + 0.5;
                    
                    vec2 velocity = currentPos - previousPos;
                    
                    // Encode velocity in RG channels, depth in B channel
                    gl_FragColor = vec4(velocity, gl_FragCoord.z, 1.0);
                }
            `
        });
        
        // Motion blur compositing shader
        this.motionBlurMaterial = new THREE.ShaderMaterial({
            uniforms: {
                tCurrent: { value: null },
                tPrevious: { value: null },
                tVelocity: { value: null },
                strength: { value: this.config.strength },
                maxSamples: { value: this.config.samples }
            },
            vertexShader: `
                varying vec2 vUv;
                
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform sampler2D tCurrent;
                uniform sampler2D tPrevious;
                uniform sampler2D tVelocity;
                uniform float strength;
                uniform int maxSamples;
                
                varying vec2 vUv;
                
                void main() {
                    vec4 velocityDepth = texture2D(tVelocity, vUv);
                    vec2 velocity = velocityDepth.xy;
                    
                    float velocityMagnitude = length(velocity);
                    
                    if (velocityMagnitude < 0.001) {
                        gl_FragColor = texture2D(tCurrent, vUv);
                        return;
                    }
                    
                    vec4 currentColor = texture2D(tCurrent, vUv);
                    vec4 blurredColor = currentColor;
                    
                    float samples = min(float(maxSamples), velocityMagnitude * 100.0);
                    
                    for (int i = 1; i <= 16; i++) {
                        if (float(i) > samples) break;
                        
                        float t = float(i) / samples;
                        vec2 sampleUV = vUv - velocity * t * strength;
                        
                        if (sampleUV.x >= 0.0 && sampleUV.x <= 1.0 && 
                            sampleUV.y >= 0.0 && sampleUV.y <= 1.0) {
                            vec4 sampleColor = texture2D(tCurrent, sampleUV);
                            blurredColor += sampleColor;
                        }
                    }
                    
                    blurredColor /= (samples + 1.0);
                    
                    gl_FragColor = mix(currentColor, blurredColor, strength);
                }
            `
        });
    }
    
    // Initialize character trail system
    initializeTrailSystem() {
        // Pre-create trail segment pool
        for (let i = 0; i < 100; i++) {
            this.trailPool.push(this.createTrailSegment());
        }
    }
    
    // Create a trail segment object
    createTrailSegment() {
        return {
            mesh: null,
            position: new THREE.Vector3(),
            velocity: new THREE.Vector3(),
            age: 0,
            maxAge: 1000, // 1 second
            opacity: 1.0,
            scale: 1.0,
            active: false
        };
    }
    
    // Update render target sizes
    updateRenderTargetSize() {
        const size = this.renderer.getSize(new THREE.Vector2());
        const pixelRatio = this.renderer.getPixelRatio();
        
        const width = size.width * pixelRatio;
        const height = size.height * pixelRatio;
        
        this.motionBlurTargets.current.setSize(width, height);
        this.motionBlurTargets.previous.setSize(width, height);
    }
    
    // Track object for motion blur
    trackObject(object, objectId) {
        if (!this.config.enabled) return;
        
        const currentPosition = object.position.clone();
        const previousPosition = this.previousPositions.get(objectId);
        
        if (previousPosition) {
            // Calculate velocity
            const velocity = new THREE.Vector3().subVectors(currentPosition, previousPosition);
            const velocityMagnitude = velocity.length();
            
            // Store velocity data
            this.velocityData.set(objectId, {
                velocity: velocity.clone(),
                magnitude: velocityMagnitude,
                position: currentPosition.clone(),
                lastUpdate: this.frameCount
            });
            
            // Update character trails if enabled
            if (this.config.characterTrails.enabled && velocityMagnitude > this.config.minVelocity) {
                this.updateCharacterTrail(object, objectId, velocity);
            }
        }
        
        // Update previous position
        this.previousPositions.set(objectId, currentPosition.clone());
    }
    
    // Update character trail system
    updateCharacterTrail(character, characterId, velocity) {
        let trailData = this.characterTrails.get(characterId);
        
        if (!trailData) {
            trailData = {
                segments: [],
                lastSpawnPosition: character.position.clone(),
                totalLength: 0
            };
            this.characterTrails.set(characterId, trailData);
        }
        
        // Check if we need to spawn a new trail segment
        const distanceMoved = character.position.distanceTo(trailData.lastSpawnPosition);
        
        if (distanceMoved >= this.config.characterTrails.trailSpacing) {
            this.spawnTrailSegment(character, trailData, velocity);
            trailData.lastSpawnPosition.copy(character.position);
        }
        
        // Update existing trail segments
        this.updateTrailSegments(trailData);
        
        // Limit trail length
        while (trailData.segments.length > this.config.characterTrails.maxTrailLength) {
            const oldSegment = trailData.segments.shift();
            this.returnTrailSegmentToPool(oldSegment);
        }
    }
    
    // Spawn new trail segment
    spawnTrailSegment(character, trailData, velocity) {
        const segment = this.getTrailSegmentFromPool();
        if (!segment) return;
        
        // Set up trail segment
        segment.position.copy(character.position);
        segment.velocity.copy(velocity);
        segment.age = 0;
        segment.maxAge = 800 + Math.random() * 400; // 0.8-1.2 seconds
        segment.opacity = 1.0;
        segment.scale = 1.0;
        segment.active = true;
        
        // Create mesh if needed
        if (!segment.mesh && character.geometry && character.material) {
            const trailMaterial = this.getTrailMaterial(character.material);
            segment.mesh = new THREE.Mesh(character.geometry, trailMaterial);
            segment.mesh.position.copy(segment.position);
            segment.mesh.scale.copy(character.scale);
            this.scene.add(segment.mesh);
        }
        
        trailData.segments.push(segment);
    }
    
    // Get trail material based on original material
    getTrailMaterial(originalMaterial) {
        const materialKey = originalMaterial.uuid;
        
        if (this.trailMaterials.has(materialKey)) {
            return this.trailMaterials.get(materialKey);
        }
        
        // Create trail material based on original
        let trailMaterial;
        
        if (originalMaterial.isMeshBasicMaterial || originalMaterial.isShaderMaterial) {
            trailMaterial = originalMaterial.clone();
            
            // Modify for trail effect
            trailMaterial.transparent = true;
            trailMaterial.opacity = 0.6;
            trailMaterial.depthWrite = false;
            trailMaterial.blending = THREE.AdditiveBlending;
            
            // Adjust color for trail
            if (trailMaterial.color) {
                trailMaterial.color.multiplyScalar(0.8);
            }
        } else {
            // Fallback trail material
            trailMaterial = new THREE.MeshBasicMaterial({
                color: 0x00ff00,
                transparent: true,
                opacity: 0.5,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            });
        }
        
        this.trailMaterials.set(materialKey, trailMaterial);
        return trailMaterial;
    }
    
    // Update trail segments
    updateTrailSegments(trailData) {
        const deltaTime = 16; // Assume 60fps for now
        
        for (let i = trailData.segments.length - 1; i >= 0; i--) {
            const segment = trailData.segments[i];
            
            if (!segment.active) continue;
            
            // Update age
            segment.age += deltaTime;
            
            // Calculate fade based on age
            const ageRatio = segment.age / segment.maxAge;
            segment.opacity = Math.max(0, 1.0 - ageRatio);
            segment.scale = 1.0 - (ageRatio * (1.0 - this.config.characterTrails.scaleFalloff));
            
            // Update mesh if it exists
            if (segment.mesh) {
                segment.mesh.material.opacity = segment.opacity * 0.6;
                segment.mesh.scale.setScalar(segment.scale);
                segment.mesh.visible = segment.opacity > 0.01;
            }
            
            // Remove expired segments
            if (ageRatio >= 1.0) {
                this.returnTrailSegmentToPool(segment);
                trailData.segments.splice(i, 1);
            }
        }
    }
    
    // Get trail segment from pool
    getTrailSegmentFromPool() {
        for (const segment of this.trailPool) {
            if (!segment.active) {
                segment.active = true;
                return segment;
            }
        }
        
        // Pool exhausted, create new segment
        const newSegment = this.createTrailSegment();
        this.trailPool.push(newSegment);
        newSegment.active = true;
        return newSegment;
    }
    
    // Return trail segment to pool
    returnTrailSegmentToPool(segment) {
        segment.active = false;
        segment.age = 0;
        segment.opacity = 1.0;
        segment.scale = 1.0;
        
        if (segment.mesh) {
            segment.mesh.visible = false;
        }
    }
    
    // Update motion blur system
    update(deltaTime, trackedObjects = []) {
        if (!this.config.enabled) return;
        
        const startTime = performance.now();
        
        this.frameCount++;
        
        // Track objects for velocity
        let trackedCount = 0;
        for (const objectData of trackedObjects) {
            if (objectData.mesh && objectData.mesh.visible) {
                this.trackObject(objectData.mesh, objectData.id || objectData.mesh.uuid);
                trackedCount++;
            }
        }
        
        // Update character trails
        let activeTrails = 0;
        let totalSegments = 0;
        
        for (const [characterId, trailData] of this.characterTrails) {
            if (trailData.segments.length > 0) {
                this.updateTrailSegments(trailData);
                activeTrails++;
                totalSegments += trailData.segments.length;
            } else {
                // Clean up empty trail data
                this.characterTrails.delete(characterId);
            }
        }
        
        // Update statistics
        this.stats.trackedObjects = trackedCount;
        this.stats.activeTrails = activeTrails;
        this.stats.trailSegments = totalSegments;
        this.stats.updateTime = performance.now() - startTime;
    }
    
    // Render motion blur effect
    render() {
        if (!this.config.enabled) return null;
        
        const startTime = performance.now();
        
        // Motion blur rendering would be integrated with post-processing pipeline
        // This is a simplified version that focuses on character trails
        
        this.stats.renderTime = performance.now() - startTime;
        
        return this.motionBlurTargets.current.texture;
    }
    
    // Clean up trail for specific character
    clearCharacterTrail(characterId) {
        const trailData = this.characterTrails.get(characterId);
        if (!trailData) return;
        
        // Return all segments to pool
        for (const segment of trailData.segments) {
            this.returnTrailSegmentToPool(segment);
        }
        
        this.characterTrails.delete(characterId);
    }
    
    // Enable/disable motion blur
    setEnabled(enabled) {
        this.config.enabled = enabled;
        
        if (!enabled) {
            // Hide all trail segments
            for (const [characterId, trailData] of this.characterTrails) {
                for (const segment of trailData.segments) {
                    if (segment.mesh) {
                        segment.mesh.visible = false;
                    }
                }
            }
        }
        
        console.log(`Motion blur ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    // Update motion blur strength
    setStrength(strength) {
        this.config.strength = Math.max(0, Math.min(1, strength));
        if (this.motionBlurMaterial) {
            this.motionBlurMaterial.uniforms.strength.value = this.config.strength;
        }
    }
    
    // Update trail configuration
    updateTrailConfig(newConfig) {
        this.config.characterTrails = {
            ...this.config.characterTrails,
            ...newConfig
        };
        
        console.log('Motion blur trail configuration updated');
    }
    
    // Update configuration
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        
        // Update shader uniforms
        if (this.motionBlurMaterial) {
            this.motionBlurMaterial.uniforms.strength.value = this.config.strength;
            this.motionBlurMaterial.uniforms.maxSamples.value = this.config.samples;
        }
        
        console.log('Motion blur configuration updated');
    }
    
    // Get performance statistics
    getStats() {
        return {
            ...this.stats,
            config: this.config,
            trailPoolSize: this.trailPool.length,
            activeTrailObjects: this.characterTrails.size,
            velocityDataSize: this.velocityData.size,
            frameCount: this.frameCount
        };
    }
    
    // Get debug information
    getDebugInfo() {
        const trailInfo = [];
        for (const [characterId, trailData] of this.characterTrails) {
            trailInfo.push({
                characterId,
                segmentCount: trailData.segments.length,
                totalLength: trailData.totalLength,
                activeSegments: trailData.segments.filter(s => s.active).length
            });
        }
        
        return {
            stats: this.getStats(),
            trails: trailInfo.slice(0, 10), // First 10 for debugging
            velocityObjects: Array.from(this.velocityData.keys()).slice(0, 10)
        };
    }
    
    // Dispose motion blur manager
    dispose() {
        // Dispose render targets
        this.motionBlurTargets.current.dispose();
        this.motionBlurTargets.previous.dispose();
        
        // Dispose materials
        if (this.motionBlurMaterial) {
            this.motionBlurMaterial.dispose();
        }
        if (this.velocityMaterial) {
            this.velocityMaterial.dispose();
        }
        
        for (const material of this.trailMaterials.values()) {
            material.dispose();
        }
        
        // Clean up trail meshes
        for (const segment of this.trailPool) {
            if (segment.mesh) {
                if (segment.mesh.parent) {
                    segment.mesh.parent.remove(segment.mesh);
                }
                if (segment.mesh.geometry) {
                    segment.mesh.geometry.dispose();
                }
                if (segment.mesh.material) {
                    segment.mesh.material.dispose();
                }
            }
        }
        
        // Clear data structures
        this.velocityData.clear();
        this.previousPositions.clear();
        this.characterTrails.clear();
        this.trailMaterials.clear();
        this.trailPool.length = 0;
        
        console.log('MotionBlurManager disposed');
    }
}