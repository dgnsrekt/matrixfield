import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export class PostProcessingManager {
    constructor(renderer, scene, camera) {
        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        
        this.composer = null;
        this.renderPass = null;
        this.bloomPass = null;
        this.bokehPass = null;
        this.outputPass = null;
        
        this.isEnabled = true;
        this.renderTargetParameters = {
            minFilter: THREE.LinearFilter,
            magFilter: THREE.LinearFilter,
            format: THREE.RGBAFormat,
            colorSpace: THREE.SRGBColorSpace
        };
        
        this.config = {
            // Bloom settings
            bloom: {
                enabled: true,
                resolution: new THREE.Vector2(256, 256),
                strength: 1.5,
                radius: 0.4,
                threshold: 0.85
            },
            
            // Depth of field settings
            depthOfField: {
                enabled: true,
                focus: 50.0,
                aperture: 0.025,
                maxblur: 0.01
            },
            
            // Performance settings
            performance: {
                adaptiveQuality: true,
                lowPerformanceThreshold: 30, // FPS
                qualityLevel: 'high', // 'low', 'medium', 'high', 'ultra'
                renderScale: 1.0
            }
        };
        
        this.stats = {
            renderTime: 0,
            passes: 0,
            framesSinceQualityCheck: 0,
            qualityCheckInterval: 60, // Check every 60 frames
            averageFPS: 60
        };
        
        this.qualityPresets = {
            low: {
                bloomResolution: new THREE.Vector2(128, 128),
                bloomStrength: 0.8,
                renderScale: 0.8,
                bokehMaxBlur: 0.005
            },
            medium: {
                bloomResolution: new THREE.Vector2(256, 256),
                bloomStrength: 1.2,
                renderScale: 0.9,
                bokehMaxBlur: 0.008
            },
            high: {
                bloomResolution: new THREE.Vector2(512, 512),
                bloomStrength: 1.5,
                renderScale: 1.0,
                bokehMaxBlur: 0.01
            },
            ultra: {
                bloomResolution: new THREE.Vector2(1024, 1024),
                bloomStrength: 2.0,
                renderScale: 1.0,
                bokehMaxBlur: 0.015
            }
        };
        
        console.log('PostProcessingManager initialized');
        this.initialize();
    }
    
    initialize() {
        try {
            this.createComposer();
            this.setupRenderPass();
            this.setupBloomPass();
            this.setupDepthOfFieldPass();
            this.setupOutputPass();
            this.handleResize();
            
            console.log('Post-processing pipeline initialized successfully');
            console.log('Passes enabled:', {
                render: !!this.renderPass,
                bloom: this.config.bloom.enabled && !!this.bloomPass,
                depthOfField: this.config.depthOfField.enabled && !!this.bokehPass,
                output: !!this.outputPass
            });
            
            return true;
        } catch (error) {
            console.error('Failed to initialize post-processing pipeline:', error);
            this.isEnabled = false;
            return false;
        }
    }
    
    createComposer() {
        const size = this.renderer.getSize(new THREE.Vector2());
        const pixelRatio = this.renderer.getPixelRatio();
        
        const renderTarget = new THREE.WebGLRenderTarget(
            size.width * pixelRatio * this.config.performance.renderScale,
            size.height * pixelRatio * this.config.performance.renderScale,
            this.renderTargetParameters
        );
        
        this.composer = new EffectComposer(this.renderer, renderTarget);
        this.composer.setSize(size.width, size.height);
        this.composer.setPixelRatio(pixelRatio);
    }
    
    setupRenderPass() {
        this.renderPass = new RenderPass(this.scene, this.camera);
        this.composer.addPass(this.renderPass);
        this.stats.passes++;
        console.log('RenderPass added to post-processing pipeline');
    }
    
    setupBloomPass() {
        if (!this.config.bloom.enabled) {
            console.log('Bloom pass disabled in configuration');
            return;
        }
        
        try {
            this.bloomPass = new UnrealBloomPass(
                this.config.bloom.resolution,
                this.config.bloom.strength,
                this.config.bloom.radius,
                this.config.bloom.threshold
            );
            
            this.composer.addPass(this.bloomPass);
            this.stats.passes++;
            console.log('UnrealBloomPass added to post-processing pipeline');
        } catch (error) {
            console.error('Failed to create bloom pass:', error);
            this.config.bloom.enabled = false;
        }
    }
    
    setupDepthOfFieldPass() {
        if (!this.config.depthOfField.enabled) {
            console.log('Depth of field pass disabled in configuration');
            return;
        }
        
        try {
            this.bokehPass = new BokehPass(
                this.scene,
                this.camera,
                {
                    focus: this.config.depthOfField.focus,
                    aperture: this.config.depthOfField.aperture,
                    maxblur: this.config.depthOfField.maxblur
                }
            );
            
            this.composer.addPass(this.bokehPass);
            this.stats.passes++;
            console.log('BokehPass (Depth of Field) added to post-processing pipeline');
        } catch (error) {
            console.error('Failed to create depth of field pass:', error);
            this.config.depthOfField.enabled = false;
        }
    }
    
    setupOutputPass() {
        try {
            this.outputPass = new OutputPass();
            this.composer.addPass(this.outputPass);
            this.stats.passes++;
            console.log('OutputPass added to post-processing pipeline');
        } catch (error) {
            console.error('Failed to create output pass:', error);
            // OutputPass is critical, disable post-processing if it fails
            this.isEnabled = false;
        }
    }
    
    // Main render method - replaces direct renderer.render calls
    render(deltaTime) {
        if (!this.isEnabled || !this.composer) {
            // Fallback to direct rendering
            this.renderer.render(this.scene, this.camera);
            return;
        }
        
        const startTime = performance.now();
        
        try {
            this.composer.render(deltaTime / 1000);
        } catch (error) {
            console.error('Post-processing render error:', error);
            // Fallback to direct rendering
            this.renderer.render(this.scene, this.camera);
        }
        
        this.stats.renderTime = performance.now() - startTime;
        this.updatePerformanceStats(deltaTime);
    }
    
    updatePerformanceStats(deltaTime) {
        this.stats.framesSinceQualityCheck++;
        
        if (this.stats.framesSinceQualityCheck >= this.stats.qualityCheckInterval) {
            this.stats.averageFPS = 1000 / deltaTime;
            
            if (this.config.performance.adaptiveQuality) {
                this.adjustQualityBasedOnPerformance();
            }
            
            this.stats.framesSinceQualityCheck = 0;
        }
    }
    
    adjustQualityBasedOnPerformance() {
        const currentFPS = this.stats.averageFPS;
        const threshold = this.config.performance.lowPerformanceThreshold;
        
        if (currentFPS < threshold && this.config.performance.qualityLevel !== 'low') {
            console.log(`Low performance detected (${currentFPS.toFixed(1)} FPS), reducing quality`);
            this.setQualityLevel('low');
        } else if (currentFPS > threshold * 1.5 && this.config.performance.qualityLevel === 'low') {
            console.log(`Performance improved (${currentFPS.toFixed(1)} FPS), increasing quality`);
            this.setQualityLevel('medium');
        }
    }
    
    // Quality control methods
    setQualityLevel(level) {
        if (!this.qualityPresets[level]) {
            console.warn(`Unknown quality level: ${level}`);
            return;
        }
        
        const preset = this.qualityPresets[level];
        this.config.performance.qualityLevel = level;
        
        // Update bloom settings
        if (this.bloomPass && this.config.bloom.enabled) {
            this.bloomPass.resolution = preset.bloomResolution;
            this.bloomPass.strength = preset.bloomStrength;
        }
        
        // Update bokeh settings
        if (this.bokehPass && this.config.depthOfField.enabled) {
            this.bokehPass.uniforms.maxblur.value = preset.bokehMaxBlur;
        }
        
        // Update render scale
        this.config.performance.renderScale = preset.renderScale;
        this.handleResize(); // Apply new render scale
        
        console.log(`Post-processing quality set to: ${level}`);
    }
    
    // Effect control methods
    setBloomEnabled(enabled) {
        this.config.bloom.enabled = enabled;
        
        if (this.bloomPass) {
            this.bloomPass.enabled = enabled;
        }
        
        console.log(`Bloom effect ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    setBloomStrength(strength) {
        this.config.bloom.strength = Math.max(0, strength);
        
        if (this.bloomPass) {
            this.bloomPass.strength = this.config.bloom.strength;
        }
    }
    
    setBloomRadius(radius) {
        this.config.bloom.radius = Math.max(0, radius);
        
        if (this.bloomPass) {
            this.bloomPass.radius = this.config.bloom.radius;
        }
    }
    
    setBloomThreshold(threshold) {
        this.config.bloom.threshold = Math.max(0, Math.min(1, threshold));
        
        if (this.bloomPass) {
            this.bloomPass.threshold = this.config.bloom.threshold;
        }
    }
    
    setDepthOfFieldEnabled(enabled) {
        this.config.depthOfField.enabled = enabled;
        
        if (this.bokehPass) {
            this.bokehPass.enabled = enabled;
        }
        
        console.log(`Depth of field effect ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    setDepthOfFieldFocus(focus) {
        this.config.depthOfField.focus = Math.max(0.1, focus);
        
        if (this.bokehPass) {
            this.bokehPass.uniforms.focus.value = this.config.depthOfField.focus;
        }
    }
    
    setDepthOfFieldAperture(aperture) {
        this.config.depthOfField.aperture = Math.max(0.0001, Math.min(1, aperture));
        
        if (this.bokehPass) {
            this.bokehPass.uniforms.aperture.value = this.config.depthOfField.aperture;
        }
    }
    
    setDepthOfFieldMaxBlur(maxBlur) {
        this.config.depthOfField.maxblur = Math.max(0, Math.min(0.1, maxBlur));
        
        if (this.bokehPass) {
            this.bokehPass.uniforms.maxblur.value = this.config.depthOfField.maxblur;
        }
    }
    
    // Utility methods
    setEnabled(enabled) {
        this.isEnabled = enabled;
        console.log(`Post-processing ${enabled ? 'enabled' : 'disabled'}`);
    }
    
    isPostProcessingEnabled() {
        return this.isEnabled && this.composer;
    }
    
    handleResize() {
        if (!this.composer) return;
        
        const size = this.renderer.getSize(new THREE.Vector2());
        const pixelRatio = this.renderer.getPixelRatio();
        
        this.composer.setSize(size.width, size.height);
        this.composer.setPixelRatio(pixelRatio);
        
        // Update render target if render scale changed
        if (this.composer.renderTarget1) {
            const newWidth = size.width * pixelRatio * this.config.performance.renderScale;
            const newHeight = size.height * pixelRatio * this.config.performance.renderScale;
            
            this.composer.renderTarget1.setSize(newWidth, newHeight);
            this.composer.renderTarget2.setSize(newWidth, newHeight);
        }
    }
    
    // Configuration and stats
    getConfig() {
        return { ...this.config };
    }
    
    updateConfig(newConfig) {
        this.config = { ...this.config, ...newConfig };
        
        // Apply immediate updates
        if (newConfig.bloom) {
            if (newConfig.bloom.enabled !== undefined) this.setBloomEnabled(newConfig.bloom.enabled);
            if (newConfig.bloom.strength !== undefined) this.setBloomStrength(newConfig.bloom.strength);
            if (newConfig.bloom.radius !== undefined) this.setBloomRadius(newConfig.bloom.radius);
            if (newConfig.bloom.threshold !== undefined) this.setBloomThreshold(newConfig.bloom.threshold);
        }
        
        if (newConfig.depthOfField) {
            if (newConfig.depthOfField.enabled !== undefined) this.setDepthOfFieldEnabled(newConfig.depthOfField.enabled);
            if (newConfig.depthOfField.focus !== undefined) this.setDepthOfFieldFocus(newConfig.depthOfField.focus);
            if (newConfig.depthOfField.aperture !== undefined) this.setDepthOfFieldAperture(newConfig.depthOfField.aperture);
            if (newConfig.depthOfField.maxblur !== undefined) this.setDepthOfFieldMaxBlur(newConfig.depthOfField.maxblur);
        }
    }
    
    getStats() {
        return {
            ...this.stats,
            isEnabled: this.isEnabled,
            qualityLevel: this.config.performance.qualityLevel,
            bloomEnabled: this.config.bloom.enabled,
            depthOfFieldEnabled: this.config.depthOfField.enabled,
            renderScale: this.config.performance.renderScale
        };
    }
    
    getPerformanceReport() {
        return {
            renderTime: this.stats.renderTime,
            averageFPS: this.stats.averageFPS,
            passCount: this.stats.passes,
            qualityLevel: this.config.performance.qualityLevel,
            adaptiveQuality: this.config.performance.adaptiveQuality,
            renderScale: this.config.performance.renderScale,
            effects: {
                bloom: {
                    enabled: this.config.bloom.enabled,
                    strength: this.config.bloom.strength,
                    threshold: this.config.bloom.threshold
                },
                depthOfField: {
                    enabled: this.config.depthOfField.enabled,
                    focus: this.config.depthOfField.focus,
                    aperture: this.config.depthOfField.aperture
                }
            }
        };
    }
    
    // Cleanup
    dispose() {
        console.log('Disposing PostProcessingManager...');
        
        try {
            if (this.composer) {
                this.composer.dispose();
                this.composer = null;
            }
            
            // Dispose individual passes
            if (this.renderPass) {
                if (this.renderPass.dispose) this.renderPass.dispose();
                this.renderPass = null;
            }
            
            if (this.bloomPass) {
                if (this.bloomPass.dispose) this.bloomPass.dispose();
                this.bloomPass = null;
            }
            
            if (this.bokehPass) {
                if (this.bokehPass.dispose) this.bokehPass.dispose();
                this.bokehPass = null;
            }
            
            if (this.outputPass) {
                if (this.outputPass.dispose) this.outputPass.dispose();
                this.outputPass = null;
            }
            
            // Clear references
            this.renderer = null;
            this.scene = null;
            this.camera = null;
            
            console.log('PostProcessingManager disposed');
        } catch (error) {
            console.error('Error during PostProcessingManager disposal:', error);
        }
    }
}