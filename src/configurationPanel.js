export class ConfigurationPanel {
    constructor(matrixField) {
        this.matrixField = matrixField;
        this.sceneManager = matrixField.sceneManager;
        this.matrixRainSystem = matrixField.matrixRainSystem;
        this.materialManager = matrixField.materialManager;
        
        this.isVisible = false;
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        
        this.panel = null;
        this.toggleButton = null;
        this.header = null;
        
        // Configuration state
        this.config = {
            // Performance settings
            performance: {
                targetFPS: 60,
                adaptiveQuality: true,
                showStats: true
            },
            
            // Matrix rain settings (legacy)
            rain: {
                speed: 1.0,
                density: 120,
                spawnRate: 10,
                characterSet: 'matrix'
            },
            
            // Stream system settings (Task 8 integration)
            streams: {
                density: 25,              // Stream count (10-50)
                intensity: 1.0,           // Rain intensity multiplier (0.5x-3x)
                accelerationStrength: 1.0, // Starfield acceleration (0.5x-2x)
                characterScaling: 1.0     // Character size multiplier (0.5x-1.5x)
            },
            
            // Visual effects
            effects: {
                postProcessing: true,
                bloom: true,
                depthOfField: true,
                bloomStrength: 1.5,
                bloomRadius: 0.4,
                bloomThreshold: 0.85,
                depthFocus: 50.0,
                depthAperture: 0.025,
                depthMaxBlur: 0.01
            },
            
            // Color themes
            theme: {
                name: 'classic',
                primaryColor: '#00ff00',
                secondaryColor: '#0a8a0a',
                backgroundColor: '#000000',
                glowIntensity: 1.0
            },
            
            // Animation settings
            animation: {
                rotationSpeed: 1.0,
                movementSpeed: 1.0,
                characterRotation: true
            },
            
            // Input controls
            input: {
                mouseEnabled: true,
                mouseSensitivity: 0.5,
                mouseInvertX: false,
                mouseInvertY: false,
                keyboardEnabled: true,
                touchEnabled: true,
                touchSensitivity: 0.3
            }
        };
        
        // Presets with Task 8 stream configurations
        this.presets = {
            gentleRain: {
                name: 'Gentle Rain',
                streams: { density: 20, intensity: 0.7, accelerationStrength: 0.8, characterScaling: 1.0 },
                rain: { speed: 1.0, density: 120, spawnRate: 10 },
                effects: { bloomStrength: 1.5, bloomRadius: 0.4 },
                theme: { primaryColor: '#00ff00', secondaryColor: '#0a8a0a' },
                animation: { rotationSpeed: 1.0, movementSpeed: 1.0 },
                input: { mouseEnabled: true, mouseSensitivity: 0.5, keyboardEnabled: true, touchEnabled: true, touchSensitivity: 0.3 }
            },
            matrixStorm: {
                name: 'Matrix Storm',
                streams: { density: 40, intensity: 2.5, accelerationStrength: 1.0, characterScaling: 1.2 },
                rain: { speed: 2.0, density: 80, spawnRate: 15 },
                effects: { bloomStrength: 2.0, bloomRadius: 0.3 },
                theme: { primaryColor: '#00ff00', secondaryColor: '#0a8a0a' },
                animation: { rotationSpeed: 1.5, movementSpeed: 1.5 },
                input: { mouseEnabled: true, mouseSensitivity: 0.7, keyboardEnabled: true, touchEnabled: true, touchSensitivity: 0.4 }
            },
            starfieldWarp: {
                name: 'Starfield Warp',
                streams: { density: 25, intensity: 1.0, accelerationStrength: 2.0, characterScaling: 0.8 },
                rain: { speed: 0.5, density: 60, spawnRate: 5 },
                effects: { bloomStrength: 0.8, bloomRadius: 0.6 },
                theme: { primaryColor: '#00cc88', secondaryColor: '#088855' },
                animation: { rotationSpeed: 0.5, movementSpeed: 0.5 },
                input: { mouseEnabled: true, mouseSensitivity: 0.3, keyboardEnabled: true, touchEnabled: true, touchSensitivity: 0.2 }
            },
            intense: {
                name: 'Intense Mode',
                streams: { density: 35, intensity: 1.8, accelerationStrength: 1.5, characterScaling: 1.3 },
                rain: { speed: 1.5, density: 200, spawnRate: 20 },
                effects: { bloomStrength: 2.5, bloomRadius: 0.2 },
                theme: { primaryColor: '#00ff44', secondaryColor: '#00aa22' },
                animation: { rotationSpeed: 2.0, movementSpeed: 1.8 },
                input: { mouseEnabled: true, mouseSensitivity: 0.8, keyboardEnabled: true, touchEnabled: true, touchSensitivity: 0.5 }
            },
            blue: {
                name: 'Blue Matrix',
                streams: { density: 25, intensity: 1.0, accelerationStrength: 1.0, characterScaling: 1.0 },
                rain: { speed: 1.0, density: 120, spawnRate: 10 },
                effects: { bloomStrength: 1.8, bloomRadius: 0.4 },
                theme: { primaryColor: '#0088ff', secondaryColor: '#004488' },
                animation: { rotationSpeed: 1.0, movementSpeed: 1.0 },
                input: { mouseEnabled: true, mouseSensitivity: 0.5, keyboardEnabled: true, touchEnabled: true, touchSensitivity: 0.3 }
            },
            red: {
                name: 'Red Alert',
                streams: { density: 30, intensity: 1.2, accelerationStrength: 1.2, characterScaling: 1.1 },
                rain: { speed: 1.2, density: 150, spawnRate: 12 },
                effects: { bloomStrength: 2.0, bloomRadius: 0.3 },
                theme: { primaryColor: '#ff0044', secondaryColor: '#aa0022' },
                animation: { rotationSpeed: 1.3, movementSpeed: 1.2 },
                input: { mouseEnabled: true, mouseSensitivity: 0.6, keyboardEnabled: true, touchEnabled: true, touchSensitivity: 0.4 }
            }
        };
        
        // Smooth transition system for parameter updates
        this.transitions = {
            active: new Map(), // Currently running transitions
            duration: 300 // Default transition duration in ms
        };
        
        this.initialize();
    }
    
    initialize() {
        this.createPanelStructure();
        this.createStyles();
        this.setupEventListeners();
        this.loadSavedConfig();
        this.refreshAllControls(); // Restore UI state after loading config
        
        console.log('ConfigurationPanel initialized');
        console.log('Available presets:', Object.keys(this.presets));
    }
    
    /**
     * Smooth transition method for parameter changes
     */
    smoothTransition(property, startValue, endValue, updateCallback, duration = this.transitions.duration) {
        // Cancel existing transition for this property
        if (this.transitions.active.has(property)) {
            cancelAnimationFrame(this.transitions.active.get(property).animationId);
        }
        
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Use easeOut cubic for smooth deceleration
            const easedProgress = 1 - Math.pow(1 - progress, 3);
            
            // Interpolate value
            const currentValue = startValue + (endValue - startValue) * easedProgress;
            
            // Apply the update
            updateCallback(currentValue);
            
            if (progress < 1) {
                // Continue animation
                const animationId = requestAnimationFrame(animate);
                this.transitions.active.set(property, { animationId, progress });
            } else {
                // Animation complete
                this.transitions.active.delete(property);
                updateCallback(endValue); // Ensure final value is exact
            }
        };
        
        // Start animation
        const animationId = requestAnimationFrame(animate);
        this.transitions.active.set(property, { animationId, progress: 0 });
    }
    
    /**
     * Enhanced updateStreamSystem with smooth transitions
     */
    updateStreamSystemSmooth(property, value) {
        const streamManager = this.sceneManager?.getStreamManager();
        if (!streamManager) return;
        
        const transitionKey = `streams.${property}`;
        
        switch (property) {
            case 'density':
                // Smooth transition for stream density
                if (streamManager.config) {
                    const currentDensity = streamManager.config.maxStreams || 25;
                    this.smoothTransition(transitionKey, currentDensity, value, (currentValue) => {
                        streamManager.config.maxStreams = Math.round(currentValue);
                    });
                }
                break;
                
            case 'intensity':
                // Smooth transition for rain intensity
                if (streamManager.config) {
                    const currentTargetStreams = streamManager.config.targetStreams || 15;
                    const baseSpawnRate = 15; // Base target streams
                    const newTargetStreams = Math.round(baseSpawnRate * value);
                    
                    this.smoothTransition(transitionKey, currentTargetStreams, newTargetStreams, (currentValue) => {
                        streamManager.config.targetStreams = Math.round(currentValue);
                    });
                }
                break;
                
            case 'accelerationStrength':
                // Smooth transition for acceleration strength
                if (streamManager.config && streamManager.config.acceleration) {
                    const baseVelocity = 0.1;
                    const baseMaxVelocity = 15;
                    const currentBaseVelocity = streamManager.config.acceleration.baseVelocity || baseVelocity;
                    const currentMaxVelocity = streamManager.config.acceleration.maxVelocity || baseMaxVelocity;
                    
                    const newBaseVelocity = baseVelocity * value;
                    const newMaxVelocity = baseMaxVelocity * value;
                    
                    // Transition both base and max velocity simultaneously
                    this.smoothTransition(`${transitionKey}.base`, currentBaseVelocity, newBaseVelocity, (currentValue) => {
                        streamManager.config.acceleration.baseVelocity = currentValue;
                    });
                    
                    this.smoothTransition(`${transitionKey}.max`, currentMaxVelocity, newMaxVelocity, (currentValue) => {
                        streamManager.config.acceleration.maxVelocity = currentValue;
                    });
                }
                break;
                
            case 'characterScaling':
                // Smooth transition for character scaling
                if (!streamManager.config.characterScaling) {
                    streamManager.config.characterScaling = {};
                }
                
                const currentScaling = streamManager.config.characterScaling.multiplier || 1.0;
                this.smoothTransition(transitionKey, currentScaling, value, (currentValue) => {
                    streamManager.config.characterScaling.multiplier = currentValue;
                });
                break;
                
            default:
                console.warn(`Unknown stream system property: ${property}`);
        }
    }
    
    createStyles() {
        const style = document.createElement('style');
        style.textContent = `
            /* Configuration Panel Styles */
            .matrix-config-panel {
                position: fixed;
                top: 20px;
                right: -380px;
                width: 360px;
                max-height: calc(100vh - 40px);
                background: linear-gradient(145deg, rgba(0, 20, 0, 0.95), rgba(0, 40, 0, 0.92));
                border: 1px solid #00ff00;
                border-radius: 10px;
                backdrop-filter: blur(10px);
                box-shadow: 0 10px 30px rgba(0, 255, 0, 0.2), inset 0 1px 0 rgba(0, 255, 0, 0.3);
                font-family: 'Courier New', monospace;
                color: #00ff00;
                font-size: 12px;
                z-index: 1000;
                transition: right 0.4s cubic-bezier(0.4, 0.0, 0.2, 1);
                overflow: hidden;
                user-select: none;
            }
            
            .matrix-config-panel.visible {
                right: 20px;
            }
            
            .matrix-config-header {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 150, 0, 0.1));
                border-bottom: 1px solid #00aa00;
                padding: 12px 16px;
                cursor: move;
                display: flex;
                justify-content: space-between;
                align-items: center;
                user-select: none;
            }
            
            .matrix-config-title {
                font-weight: bold;
                font-size: 14px;
                text-shadow: 0 0 5px #00ff00;
            }
            
            .matrix-config-close {
                background: none;
                border: 1px solid #00aa00;
                color: #00ff00;
                width: 24px;
                height: 24px;
                border-radius: 4px;
                cursor: pointer;
                font-family: inherit;
                font-size: 16px;
                line-height: 1;
                transition: all 0.2s;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .matrix-config-close:hover {
                background: rgba(0, 255, 0, 0.1);
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
            }
            
            .matrix-config-content {
                padding: 16px;
                max-height: calc(100vh - 120px);
                overflow-y: auto;
                scrollbar-width: thin;
                scrollbar-color: #00aa00 transparent;
            }
            
            .matrix-config-content::-webkit-scrollbar {
                width: 6px;
            }
            
            .matrix-config-content::-webkit-scrollbar-track {
                background: rgba(0, 0, 0, 0.3);
                border-radius: 3px;
            }
            
            .matrix-config-content::-webkit-scrollbar-thumb {
                background: #00aa00;
                border-radius: 3px;
            }
            
            .matrix-config-content::-webkit-scrollbar-thumb:hover {
                background: #00ff00;
            }
            
            .matrix-config-section {
                margin-bottom: 20px;
                border: 1px solid rgba(0, 170, 0, 0.3);
                border-radius: 6px;
                padding: 12px;
                background: rgba(0, 0, 0, 0.2);
            }
            
            .matrix-config-section-title {
                font-size: 13px;
                font-weight: bold;
                margin-bottom: 10px;
                color: #44ff44;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                border-bottom: 1px solid rgba(0, 170, 0, 0.3);
                padding-bottom: 4px;
            }
            
            .matrix-control-group {
                margin-bottom: 12px;
            }
            
            .matrix-control-label {
                display: block;
                margin-bottom: 4px;
                font-size: 11px;
                color: #88ff88;
            }
            
            .matrix-control-input {
                width: 100%;
                background: rgba(0, 0, 0, 0.5);
                border: 1px solid #00aa00;
                border-radius: 4px;
                padding: 6px 8px;
                color: #00ff00;
                font-family: inherit;
                font-size: 11px;
                transition: all 0.2s;
            }
            
            .matrix-control-input:focus {
                outline: none;
                border-color: #00ff00;
                box-shadow: 0 0 8px rgba(0, 255, 0, 0.3);
                background: rgba(0, 20, 0, 0.5);
            }
            
            .matrix-control-range {
                -webkit-appearance: none;
                width: 100%;
                height: 4px;
                border-radius: 2px;
                background: rgba(0, 0, 0, 0.5);
                outline: none;
                border: 1px solid #00aa00;
            }
            
            .matrix-control-range::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: #00ff00;
                cursor: pointer;
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
                transition: all 0.2s;
            }
            
            .matrix-control-range::-webkit-slider-thumb:hover {
                transform: scale(1.2);
                box-shadow: 0 0 15px rgba(0, 255, 0, 0.8);
            }
            
            .matrix-control-range::-moz-range-thumb {
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: #00ff00;
                cursor: pointer;
                border: none;
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.5);
            }
            
            .matrix-control-select {
                width: 100%;
                background: rgba(0, 0, 0, 0.5);
                border: 1px solid #00aa00;
                border-radius: 4px;
                padding: 6px 8px;
                color: #00ff00;
                font-family: inherit;
                font-size: 11px;
                cursor: pointer;
            }
            
            .matrix-control-select:focus {
                outline: none;
                border-color: #00ff00;
                box-shadow: 0 0 8px rgba(0, 255, 0, 0.3);
            }
            
            .matrix-control-select option {
                background: #001100;
                color: #00ff00;
                padding: 4px;
            }
            
            .matrix-control-button {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 170, 0, 0.1));
                border: 1px solid #00aa00;
                border-radius: 4px;
                padding: 8px 12px;
                color: #00ff00;
                font-family: inherit;
                font-size: 11px;
                cursor: pointer;
                transition: all 0.2s;
                width: 100%;
                margin-bottom: 6px;
            }
            
            .matrix-control-button:hover {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.2), rgba(0, 170, 0, 0.2));
                box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
            }
            
            .matrix-control-button:active {
                transform: scale(0.98);
            }
            
            .matrix-control-button.active {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.3), rgba(0, 170, 0, 0.3));
                border-color: #00ff00;
                box-shadow: 0 0 15px rgba(0, 255, 0, 0.4);
            }
            
            .matrix-preset-grid {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 6px;
            }
            
            .matrix-preset-button {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.05), rgba(0, 170, 0, 0.05));
                border: 1px solid #006600;
                border-radius: 4px;
                padding: 6px 8px;
                color: #00cc00;
                font-family: inherit;
                font-size: 10px;
                cursor: pointer;
                transition: all 0.2s;
                text-align: center;
            }
            
            .matrix-preset-button:hover {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.15), rgba(0, 170, 0, 0.15));
                border-color: #00aa00;
                color: #00ff00;
                box-shadow: 0 0 8px rgba(0, 255, 0, 0.2);
            }
            
            .matrix-preset-button.active {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.25), rgba(0, 170, 0, 0.25));
                border-color: #00ff00;
                color: #00ff00;
                box-shadow: 0 0 12px rgba(0, 255, 0, 0.4);
            }
            
            .matrix-value-display {
                display: inline-block;
                float: right;
                color: #66ff66;
                font-size: 10px;
                font-weight: bold;
            }
            
            .matrix-control-checkbox {
                width: 16px;
                height: 16px;
                margin-right: 8px;
                vertical-align: middle;
            }
            
            .matrix-control-row {
                display: flex;
                align-items: center;
                gap: 8px;
                margin-bottom: 8px;
            }
            
            .matrix-control-row label {
                flex: 1;
                margin: 0;
            }
            
            .matrix-toggle-button {
                position: fixed;
                top: 20px;
                right: 20px;
                width: 50px;
                height: 50px;
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.1), rgba(0, 170, 0, 0.1));
                border: 2px solid #00aa00;
                border-radius: 50%;
                color: #00ff00;
                font-family: inherit;
                font-size: 20px;
                cursor: pointer;
                z-index: 1001;
                transition: all 0.3s;
                display: flex;
                align-items: center;
                justify-content: center;
                backdrop-filter: blur(5px);
                box-shadow: 0 4px 15px rgba(0, 255, 0, 0.2);
            }
            
            .matrix-toggle-button:hover {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.2), rgba(0, 170, 0, 0.2));
                border-color: #00ff00;
                box-shadow: 0 6px 25px rgba(0, 255, 0, 0.4);
                transform: scale(1.05);
            }
            
            .matrix-toggle-button.active {
                background: linear-gradient(135deg, rgba(0, 255, 0, 0.3), rgba(0, 170, 0, 0.3));
                border-color: #44ff44;
                box-shadow: 0 8px 30px rgba(0, 255, 0, 0.6);
            }
            
            /* Responsive Design */
            @media (max-width: 768px) {
                .matrix-config-panel {
                    right: -100vw;
                    width: calc(100vw - 40px);
                    max-width: 380px;
                }
                
                .matrix-config-panel.visible {
                    right: 20px;
                }
                
                .matrix-preset-grid {
                    grid-template-columns: 1fr;
                }
                
                .matrix-toggle-button {
                    width: 45px;
                    height: 45px;
                    font-size: 18px;
                }
            }
            
            @media (max-height: 600px) {
                .matrix-config-panel {
                    top: 10px;
                    max-height: calc(100vh - 20px);
                }
                
                .matrix-config-content {
                    max-height: calc(100vh - 80px);
                }
                
                .matrix-toggle-button {
                    top: 10px;
                }
            }
            
            /* Performance indicators */
            .matrix-perf-indicator {
                display: inline-block;
                width: 8px;
                height: 8px;
                border-radius: 50%;
                margin-left: 6px;
                animation: pulse 1s infinite;
            }
            
            .matrix-perf-indicator.good {
                background: #00ff00;
            }
            
            .matrix-perf-indicator.warning {
                background: #ffaa00;
            }
            
            .matrix-perf-indicator.critical {
                background: #ff0000;
            }
            
            @keyframes pulse {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.5; }
            }
            
            /* Input Control Groups */
            .matrix-config-group {
                margin-bottom: 15px;
                padding: 10px;
                background: rgba(0, 255, 0, 0.05);
                border: 1px solid rgba(0, 255, 0, 0.2);
                border-radius: 4px;
            }
            
            .matrix-config-group-title {
                font-size: 12px;
                font-weight: bold;
                color: #00ff88;
                margin-bottom: 8px;
                text-transform: uppercase;
                letter-spacing: 1px;
            }
            
            .matrix-config-info {
                font-size: 10px;
                color: #88ff88;
                margin-top: 8px;
                padding: 8px;
                background: rgba(0, 255, 0, 0.1);
                border-radius: 3px;
                line-height: 1.4;
            }
            
            .matrix-config-info div {
                margin: 2px 0;
            }
        `;
        
        document.head.appendChild(style);
    }
    
    createPanelStructure() {
        // Create toggle button
        this.toggleButton = document.createElement('button');
        this.toggleButton.className = 'matrix-toggle-button';
        this.toggleButton.innerHTML = '⚙';
        this.toggleButton.title = 'Configuration Panel (C)';
        
        // Create main panel
        this.panel = document.createElement('div');
        this.panel.className = 'matrix-config-panel';
        
        // Create header
        this.header = document.createElement('div');
        this.header.className = 'matrix-config-header';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-title';
        title.textContent = 'Matrix Configuration';
        
        const closeButton = document.createElement('button');
        closeButton.className = 'matrix-config-close';
        closeButton.innerHTML = '×';
        closeButton.title = 'Close Panel';
        
        this.header.appendChild(title);
        this.header.appendChild(closeButton);
        
        // Create content container
        const content = document.createElement('div');
        content.className = 'matrix-config-content';
        
        // Build configuration sections
        content.appendChild(this.createPerformanceSection());
        content.appendChild(this.createRainSection());
        content.appendChild(this.createStreamSection()); // Task 8 integration
        content.appendChild(this.createEffectsSection());
        content.appendChild(this.createThemeSection());
        content.appendChild(this.createAnimationSection());
        content.appendChild(this.createInputSection());
        content.appendChild(this.createPresetSection());
        
        // Assemble panel
        this.panel.appendChild(this.header);
        this.panel.appendChild(content);
        
        // Add to DOM
        document.body.appendChild(this.toggleButton);
        document.body.appendChild(this.panel);
        
        // Setup close button
        closeButton.addEventListener('click', () => this.hide());
    }
    
    createPerformanceSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.innerHTML = 'Performance <span class="matrix-perf-indicator good" id="perf-indicator"></span>';
        
        section.appendChild(title);
        section.appendChild(this.createCheckbox('Show Statistics', 'performance.showStats'));
        section.appendChild(this.createCheckbox('Adaptive Quality', 'performance.adaptiveQuality'));
        section.appendChild(this.createSlider('Target FPS', 'performance.targetFPS', 30, 120, 1));
        
        return section;
    }
    
    createRainSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.textContent = 'Matrix Rain';
        
        section.appendChild(title);
        section.appendChild(this.createSlider('Speed', 'rain.speed', 0.1, 3.0, 0.1));
        section.appendChild(this.createSlider('Density', 'rain.density', 20, 300, 10));
        section.appendChild(this.createSlider('Spawn Rate', 'rain.spawnRate', 1, 30, 1));
        section.appendChild(this.createSelect('Character Set', 'rain.characterSet', {
            'matrix': 'Matrix Mix',
            'katakana': 'Katakana Only',
            'numbers': 'Numbers Only',
            'latin': 'Latin Only',
            'symbols': 'Symbols Only',
            'all': 'All Characters'
        }));
        
        return section;
    }
    
    createStreamSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.textContent = 'Stream & Starfield (Task 8)';
        
        section.appendChild(title);
        
        // Stream density control (10-50 streams)
        section.appendChild(this.createSlider('Stream Density', 'streams.density', 10, 50, 1));
        
        // Rain intensity multiplier (0.5x-3x)
        section.appendChild(this.createSlider('Rain Intensity', 'streams.intensity', 0.5, 3.0, 0.1));
        
        // Starfield acceleration strength (0.5x-2x)
        section.appendChild(this.createSlider('Acceleration Strength', 'streams.accelerationStrength', 0.5, 2.0, 0.1));
        
        // Character scaling multiplier (0.5x-1.5x)
        section.appendChild(this.createSlider('Character Scaling', 'streams.characterScaling', 0.5, 1.5, 0.1));
        
        // Add info section explaining the controls
        const infoDiv = document.createElement('div');
        infoDiv.className = 'matrix-config-info';
        infoDiv.innerHTML = `
            <div><strong>Stream Controls:</strong></div>
            <div>• Stream Density: Number of active streams (10-50)</div>
            <div>• Rain Intensity: Spawn rate multiplier (0.5x-3x)</div>
            <div>• Acceleration: Starfield speed effect (0.5x-2x)</div>
            <div>• Character Scaling: Size multiplier (0.5x-1.5x)</div>
        `;
        section.appendChild(infoDiv);
        
        return section;
    }
    
    createEffectsSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.textContent = 'Visual Effects';
        
        section.appendChild(title);
        section.appendChild(this.createCheckbox('Post-Processing', 'effects.postProcessing'));
        section.appendChild(this.createCheckbox('Bloom Glow', 'effects.bloom'));
        section.appendChild(this.createCheckbox('Depth of Field', 'effects.depthOfField'));
        
        section.appendChild(this.createSlider('Bloom Strength', 'effects.bloomStrength', 0.0, 3.0, 0.1));
        section.appendChild(this.createSlider('Bloom Radius', 'effects.bloomRadius', 0.0, 1.0, 0.05));
        section.appendChild(this.createSlider('Bloom Threshold', 'effects.bloomThreshold', 0.0, 1.0, 0.05));
        
        section.appendChild(this.createSlider('Focus Distance', 'effects.depthFocus', 1.0, 100.0, 1.0));
        section.appendChild(this.createSlider('Aperture', 'effects.depthAperture', 0.001, 0.1, 0.001));
        section.appendChild(this.createSlider('Max Blur', 'effects.depthMaxBlur', 0.001, 0.05, 0.001));
        
        return section;
    }
    
    createThemeSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.textContent = 'Color Theme';
        
        section.appendChild(title);
        section.appendChild(this.createColorPicker('Primary Color', 'theme.primaryColor'));
        section.appendChild(this.createColorPicker('Secondary Color', 'theme.secondaryColor'));
        section.appendChild(this.createSlider('Glow Intensity', 'theme.glowIntensity', 0.0, 2.0, 0.1));
        
        return section;
    }
    
    createAnimationSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.textContent = 'Animation';
        
        section.appendChild(title);
        section.appendChild(this.createSlider('Rotation Speed', 'animation.rotationSpeed', 0.0, 3.0, 0.1));
        section.appendChild(this.createSlider('Movement Speed', 'animation.movementSpeed', 0.0, 3.0, 0.1));
        section.appendChild(this.createCheckbox('Character Rotation', 'animation.characterRotation'));
        
        return section;
    }
    
    createInputSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.textContent = 'Input Controls';
        
        section.appendChild(title);
        
        // Mouse controls
        const mouseGroup = document.createElement('div');
        mouseGroup.className = 'matrix-config-group';
        
        const mouseTitle = document.createElement('div');
        mouseTitle.className = 'matrix-config-group-title';
        mouseTitle.textContent = 'Mouse Parallax';
        mouseGroup.appendChild(mouseTitle);
        
        mouseGroup.appendChild(this.createCheckbox('Enable Mouse Control', 'input.mouseEnabled'));
        mouseGroup.appendChild(this.createSlider('Mouse Sensitivity', 'input.mouseSensitivity', 0.1, 2.0, 0.1));
        mouseGroup.appendChild(this.createCheckbox('Invert X-Axis', 'input.mouseInvertX'));
        mouseGroup.appendChild(this.createCheckbox('Invert Y-Axis', 'input.mouseInvertY'));
        
        section.appendChild(mouseGroup);
        
        // Keyboard controls
        const keyboardGroup = document.createElement('div');
        keyboardGroup.className = 'matrix-config-group';
        
        const keyboardTitle = document.createElement('div');
        keyboardTitle.className = 'matrix-config-group-title';
        keyboardTitle.textContent = 'Keyboard Shortcuts';
        keyboardGroup.appendChild(keyboardTitle);
        
        keyboardGroup.appendChild(this.createCheckbox('Enable Keyboard Control', 'input.keyboardEnabled'));
        
        // Keyboard shortcut info
        const shortcutInfo = document.createElement('div');
        shortcutInfo.className = 'matrix-config-info';
        shortcutInfo.innerHTML = `
            <div>• Space: Pause/Resume</div>
            <div>• R: Reset Camera</div>
            <div>• F: Toggle Fullscreen</div>
        `;
        keyboardGroup.appendChild(shortcutInfo);
        
        section.appendChild(keyboardGroup);
        
        // Touch controls
        const touchGroup = document.createElement('div');
        touchGroup.className = 'matrix-config-group';
        
        const touchTitle = document.createElement('div');
        touchTitle.className = 'matrix-config-group-title';
        touchTitle.textContent = 'Touch Controls';
        touchGroup.appendChild(touchTitle);
        
        touchGroup.appendChild(this.createCheckbox('Enable Touch Control', 'input.touchEnabled'));
        touchGroup.appendChild(this.createSlider('Touch Sensitivity', 'input.touchSensitivity', 0.1, 1.0, 0.1));
        
        section.appendChild(touchGroup);
        
        return section;
    }
    
    createPresetSection() {
        const section = document.createElement('div');
        section.className = 'matrix-config-section';
        
        const title = document.createElement('div');
        title.className = 'matrix-config-section-title';
        title.innerHTML = 'Performance Presets <span class="matrix-preset-current" id="current-preset">Auto</span>';
        
        section.appendChild(title);
        
        // Current preset info
        const infoDiv = document.createElement('div');
        infoDiv.className = 'matrix-preset-info';
        infoDiv.style.cssText = `
            margin-bottom: 12px;
            padding: 8px;
            background: rgba(0, 255, 0, 0.05);
            border: 1px solid rgba(0, 255, 0, 0.2);
            border-radius: 4px;
            font-size: 12px;
            color: #00aa00;
        `;
        infoDiv.id = 'preset-info';
        infoDiv.textContent = 'Auto-detected preset based on hardware';
        section.appendChild(infoDiv);
        
        // Preset grid
        const grid = document.createElement('div');
        grid.className = 'matrix-preset-grid';
        grid.style.cssText = `
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
            gap: 8px;
            margin-bottom: 12px;
        `;
        
        // Get available presets from performance preset system
        if (this.matrixField && this.matrixField.performancePresets) {
            const presets = this.matrixField.performancePresets.getAvailablePresets();
            
            presets.forEach(preset => {
                const button = document.createElement('button');
                button.className = 'matrix-preset-button';
                button.style.cssText = `
                    padding: 8px 12px;
                    background: rgba(0, 0, 0, 0.7);
                    border: 1px solid #00aa00;
                    border-radius: 4px;
                    color: #00ff00;
                    font-family: 'Courier New', monospace;
                    font-size: 11px;
                    cursor: pointer;
                    transition: all 0.2s ease;
                    text-align: center;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                `;
                
                button.innerHTML = `${preset.icon} ${preset.name}`;
                button.title = `${preset.description} (Target: ${preset.targetFPS} FPS)`;
                
                // Highlight current preset
                const currentPreset = this.matrixField.performancePresets.getCurrentPreset();
                if (preset.key === currentPreset.name) {
                    button.style.background = 'rgba(0, 255, 0, 0.2)';
                    button.style.borderColor = '#00ff00';
                    button.style.boxShadow = '0 0 8px rgba(0, 255, 0, 0.3)';
                }
                
                button.addEventListener('click', () => this.applyPerformancePreset(preset.key));
                
                button.addEventListener('mouseenter', () => {
                    if (preset.key !== currentPreset.name) {
                        button.style.background = 'rgba(0, 255, 0, 0.1)';
                        button.style.boxShadow = '0 0 5px rgba(0, 255, 0, 0.2)';
                    }
                });
                
                button.addEventListener('mouseleave', () => {
                    if (preset.key !== currentPreset.name) {
                        button.style.background = 'rgba(0, 0, 0, 0.7)';
                        button.style.boxShadow = 'none';
                    }
                });
                
                grid.appendChild(button);
            });
        }
        
        section.appendChild(grid);
        
        // Advanced controls
        const advancedGroup = document.createElement('div');
        advancedGroup.style.marginTop = '12px';
        
        const benchmarkButton = document.createElement('button');
        benchmarkButton.className = 'matrix-control-button';
        benchmarkButton.textContent = '📊 Run Benchmark';
        benchmarkButton.style.cssText = `
            padding: 6px 12px;
            margin-right: 8px;
            background: rgba(0, 0, 0, 0.7);
            border: 1px solid #00aa00;
            border-radius: 4px;
            color: #00ff00;
            font-family: 'Courier New', monospace;
            font-size: 11px;
            cursor: pointer;
        `;
        benchmarkButton.addEventListener('click', () => this.runPresetBenchmark());
        
        const autoOptimizeButton = document.createElement('button');
        autoOptimizeButton.className = 'matrix-control-button';
        autoOptimizeButton.textContent = '🎯 Auto-Optimize';
        autoOptimizeButton.style.cssText = `
            padding: 6px 12px;
            background: rgba(0, 0, 0, 0.7);
            border: 1px solid #00aa00;
            border-radius: 4px;
            color: #00ff00;
            font-family: 'Courier New', monospace;
            font-size: 11px;
            cursor: pointer;
        `;
        autoOptimizeButton.addEventListener('click', () => this.autoOptimizePreset());
        
        advancedGroup.appendChild(benchmarkButton);
        advancedGroup.appendChild(autoOptimizeButton);
        section.appendChild(advancedGroup);
        
        return section;
    }
    
    // Helper methods for creating controls
    createSlider(label, configPath, min, max, step) {
        const group = document.createElement('div');
        group.className = 'matrix-control-group';
        
        const labelEl = document.createElement('label');
        labelEl.className = 'matrix-control-label';
        
        const valueDisplay = document.createElement('span');
        valueDisplay.className = 'matrix-value-display';
        
        const currentValue = this.getConfigValue(configPath);
        valueDisplay.textContent = currentValue;
        labelEl.innerHTML = `${label} <span class="matrix-value-display">${currentValue}</span>`;
        
        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'matrix-control-range';
        slider.min = min;
        slider.max = max;
        slider.step = step;
        slider.value = currentValue;
        slider.dataset.configPath = configPath; // For UI state persistence
        
        slider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            valueDisplay.textContent = value;
            labelEl.innerHTML = `${label} <span class="matrix-value-display">${value}</span>`;
            this.setConfigValue(configPath, value);
            this.updateSystem(configPath, value);
        });
        
        group.appendChild(labelEl);
        group.appendChild(slider);
        
        return group;
    }
    
    createCheckbox(label, configPath) {
        const group = document.createElement('div');
        group.className = 'matrix-control-row';
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'matrix-control-checkbox';
        checkbox.checked = this.getConfigValue(configPath);
        checkbox.dataset.configPath = configPath; // For UI state persistence
        
        checkbox.addEventListener('change', (e) => {
            const value = e.target.checked;
            this.setConfigValue(configPath, value);
            this.updateSystem(configPath, value);
        });
        
        const labelEl = document.createElement('label');
        labelEl.className = 'matrix-control-label';
        labelEl.textContent = label;
        
        group.appendChild(checkbox);
        group.appendChild(labelEl);
        
        return group;
    }
    
    createSelect(label, configPath, options) {
        const group = document.createElement('div');
        group.className = 'matrix-control-group';
        
        const labelEl = document.createElement('label');
        labelEl.className = 'matrix-control-label';
        labelEl.textContent = label;
        
        const select = document.createElement('select');
        select.className = 'matrix-control-select';
        
        Object.entries(options).forEach(([value, text]) => {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = text;
            if (value === this.getConfigValue(configPath)) {
                option.selected = true;
            }
            select.appendChild(option);
        });
        
        select.addEventListener('change', (e) => {
            const value = e.target.value;
            this.setConfigValue(configPath, value);
            this.updateSystem(configPath, value);
        });
        
        group.appendChild(labelEl);
        group.appendChild(select);
        
        return group;
    }
    
    createColorPicker(label, configPath) {
        const group = document.createElement('div');
        group.className = 'matrix-control-group';
        
        const labelEl = document.createElement('label');
        labelEl.className = 'matrix-control-label';
        labelEl.textContent = label;
        
        const input = document.createElement('input');
        input.type = 'color';
        input.className = 'matrix-control-input';
        input.value = this.getConfigValue(configPath);
        
        input.addEventListener('change', (e) => {
            const value = e.target.value;
            this.setConfigValue(configPath, value);
            this.updateSystem(configPath, value);
        });
        
        group.appendChild(labelEl);
        group.appendChild(input);
        
        return group;
    }
    
    // Configuration management
    getConfigValue(path) {
        const keys = path.split('.');
        let value = this.config;
        for (const key of keys) {
            value = value[key];
        }
        return value;
    }
    
    setConfigValue(path, value) {
        const keys = path.split('.');
        let target = this.config;
        for (let i = 0; i < keys.length - 1; i++) {
            target = target[keys[i]];
        }
        target[keys[keys.length - 1]] = value;
        this.saveConfig();
    }
    
    updateSystem(configPath, value) {
        // Update the actual system based on configuration changes
        const pathParts = configPath.split('.');
        const section = pathParts[0];
        const property = pathParts[1];
        
        try {
            switch (section) {
                case 'rain':
                    this.updateRainSystem(property, value);
                    break;
                case 'streams':
                    this.updateStreamSystemSmooth(property, value); // Task 8.2: Smooth transitions
                    break;
                case 'effects':
                    this.updateEffectsSystem(property, value);
                    break;
                case 'theme':
                    this.updateThemeSystem(property, value);
                    break;
                case 'animation':
                    this.updateAnimationSystem(property, value);
                    break;
                case 'input':
                    this.updateInputSystem(property, value);
                    break;
                case 'performance':
                    this.updatePerformanceSystem(property, value);
                    break;
            }
        } catch (error) {
            console.error('Error updating system:', error);
        }
    }
    
    updateRainSystem(property, value) {
        if (!this.matrixRainSystem) return;
        
        switch (property) {
            case 'speed':
                // Update rain speed
                if (this.matrixRainSystem.movementSystem) {
                    this.matrixRainSystem.movementSystem.speedMultiplier = value;
                }
                break;
            case 'density':
                // Update target density
                this.matrixRainSystem.config.targetDensity = value;
                break;
            case 'spawnRate':
                // Update spawn rate
                this.matrixRainSystem.config.spawnRate = value;
                if (this.matrixRainSystem.spawnController) {
                    this.matrixRainSystem.spawnController.baseSpawnRate = value;
                }
                break;
            case 'characterSet':
                // Change character set
                if (this.matrixRainSystem.characterSystem && this.matrixRainSystem.characterSystem.characterSetManager) {
                    this.matrixRainSystem.characterSystem.characterSetManager.setActiveCharacterSet(value);
                }
                break;
        }
    }
    
    updateStreamSystem(property, value) {
        // Update the StreamManager system (Task 8 integration)
        const streamManager = this.matrixField?.streamManager;
        if (!streamManager) {
            console.warn('StreamManager not available for configuration update');
            return;
        }
        
        switch (property) {
            case 'density':
                // Update stream count (10-50)
                streamManager.setTargetStreams(value);
                console.log(`Stream density updated to ${value} streams`);
                break;
                
            case 'intensity':
                // Update rain intensity multiplier (0.5x-3x)
                // This affects spawn rate and character creation frequency
                if (streamManager.config) {
                    const baseSpawnRate = streamManager.config.targetStreams || 25;
                    streamManager.config.targetStreams = Math.round(baseSpawnRate * value);
                    console.log(`Rain intensity updated to ${value}x (${streamManager.config.targetStreams} target streams)`);
                }
                break;
                
            case 'accelerationStrength':
                // Update starfield acceleration multiplier (0.5x-2x)
                if (streamManager.config && streamManager.config.acceleration) {
                    const baseVelocity = 0.1; // Original base velocity
                    streamManager.config.acceleration.baseVelocity = baseVelocity * value;
                    const baseMaxVelocity = 15; // Original max velocity
                    streamManager.config.acceleration.maxVelocity = baseMaxVelocity * value;
                    console.log(`Acceleration strength updated to ${value}x`);
                }
                break;
                
            case 'characterScaling':
                // Update character scaling multiplier (0.5x-1.5x)
                // This would affect the character size calculations - store for reference
                if (!streamManager.config.characterScaling) {
                    streamManager.config.characterScaling = {};
                }
                streamManager.config.characterScaling.multiplier = value;
                console.log(`Character scaling updated to ${value}x`);
                break;
                
            default:
                console.warn(`Unknown stream system property: ${property}`);
        }
    }
    
    updateEffectsSystem(property, value) {
        const postProcessing = this.sceneManager?.getPostProcessingManager();
        if (!postProcessing) return;
        
        switch (property) {
            case 'postProcessing':
                postProcessing.setEnabled(value);
                break;
            case 'bloom':
                postProcessing.setBloomEnabled(value);
                break;
            case 'depthOfField':
                postProcessing.setDepthOfFieldEnabled(value);
                break;
            case 'bloomStrength':
                postProcessing.setBloomStrength(value);
                break;
            case 'bloomRadius':
                postProcessing.setBloomRadius(value);
                break;
            case 'bloomThreshold':
                postProcessing.setBloomThreshold(value);
                break;
            case 'depthFocus':
                postProcessing.setDepthOfFieldFocus(value);
                break;
            case 'depthAperture':
                postProcessing.setDepthOfFieldAperture(value);
                break;
            case 'depthMaxBlur':
                postProcessing.setDepthOfFieldMaxBlur(value);
                break;
        }
    }
    
    updateThemeSystem(property, value) {
        // Update material colors and theme
        if (!this.materialManager) return;
        
        switch (property) {
            case 'primaryColor':
            case 'secondaryColor':
            case 'glowIntensity':
                // Update material colors
                this.materialManager.updateThemeColors({
                    primary: this.config.theme.primaryColor,
                    secondary: this.config.theme.secondaryColor,
                    glowIntensity: this.config.theme.glowIntensity
                });
                break;
        }
    }
    
    updateAnimationSystem(property, value) {
        // Update animation parameters
        switch (property) {
            case 'rotationSpeed':
                // Update rotation speed multiplier
                if (window.matrixField && window.matrixField.animationConfig) {
                    window.matrixField.animationConfig.rotationSpeed = value;
                }
                break;
            case 'movementSpeed':
                // Update movement speed multiplier
                if (this.matrixRainSystem && this.matrixRainSystem.movementSystem) {
                    this.matrixRainSystem.movementSystem.speedMultiplier = value;
                }
                break;
            case 'characterRotation':
                // Toggle character rotation
                if (window.matrixField && window.matrixField.animationConfig) {
                    window.matrixField.animationConfig.characterRotation = value;
                }
                break;
        }
    }
    
    updateInputSystem(property, value) {
        const inputManager = this.matrixField.inputManager;
        if (!inputManager) return;
        
        switch (property) {
            case 'mouseEnabled':
                inputManager.setMouseEnabled(value);
                console.log(`Mouse control ${value ? 'enabled' : 'disabled'}`);
                break;
            case 'mouseSensitivity':
                inputManager.setMouseSensitivity(value);
                console.log(`Mouse sensitivity set to ${value}`);
                break;
            case 'mouseInvertX':
                inputManager.updateConfig({
                    mouse: { invertX: value }
                });
                console.log(`Mouse X-axis ${value ? 'inverted' : 'normal'}`);
                break;
            case 'mouseInvertY':
                inputManager.updateConfig({
                    mouse: { invertY: value }
                });
                console.log(`Mouse Y-axis ${value ? 'inverted' : 'normal'}`);
                break;
            case 'keyboardEnabled':
                inputManager.setKeyboardEnabled(value);
                console.log(`Keyboard control ${value ? 'enabled' : 'disabled'}`);
                break;
            case 'touchEnabled':
                inputManager.setTouchEnabled(value);
                console.log(`Touch control ${value ? 'enabled' : 'disabled'}`);
                break;
            case 'touchSensitivity':
                inputManager.setTouchSensitivity(value);
                console.log(`Touch sensitivity set to ${value}`);
                break;
        }
    }
    
    updatePerformanceSystem(property, value) {
        switch (property) {
            case 'targetFPS':
                // Update target FPS
                break;
            case 'adaptiveQuality':
                const postProcessing = this.sceneManager?.getPostProcessingManager();
                if (postProcessing) {
                    postProcessing.updateConfig({
                        performance: {
                            adaptiveQuality: value
                        }
                    });
                }
                break;
            case 'showStats':
                // Toggle statistics display
                this.updateStatsDisplay(value);
                break;
        }
    }
    
    updateStatsDisplay(show) {
        // Update performance indicator
        const indicator = document.getElementById('perf-indicator');
        if (indicator) {
            indicator.style.display = show ? 'inline-block' : 'none';
        }
    }
    
    // Preset management
    applyPreset(presetKey) {
        const preset = this.presets[presetKey];
        if (!preset) return;
        
        // Apply preset configuration
        Object.entries(preset).forEach(([section, settings]) => {
            if (section === 'name') return;
            
            Object.entries(settings).forEach(([property, value]) => {
                const path = `${section}.${property}`;
                this.setConfigValue(path, value);
                this.updateSystem(path, value);
            });
        });
        
        // Update UI controls
        this.refreshAllControls();
        
        // Update active preset button
        document.querySelectorAll('.matrix-preset-button').forEach(btn => {
            btn.classList.remove('active');
        });
        
        const activeButton = Array.from(document.querySelectorAll('.matrix-preset-button'))
            .find(btn => btn.textContent === preset.name);
        if (activeButton) {
            activeButton.classList.add('active');
        }
        
        console.log('Applied preset:', preset.name);
    }
    
    saveCustomPreset() {
        const name = prompt('Enter preset name:', 'Custom');
        if (!name) return;
        
        const customPreset = {
            name: name,
            rain: { ...this.config.rain },
            effects: { ...this.config.effects },
            theme: { ...this.config.theme },
            animation: { ...this.config.animation }
        };
        
        this.presets[`custom_${Date.now()}`] = customPreset;
        
        // Rebuild preset section
        const presetSection = document.querySelector('.matrix-preset-grid');
        if (presetSection) {
            presetSection.innerHTML = '';
            Object.entries(this.presets).forEach(([key, preset]) => {
                const button = document.createElement('button');
                button.className = 'matrix-preset-button';
                button.textContent = preset.name;
                button.addEventListener('click', () => this.applyPreset(key));
                presetSection.appendChild(button);
            });
        }
        
        this.saveConfig();
        console.log('Custom preset saved:', name);
    }
    
    resetToDefaults() {
        if (confirm('Reset all settings to defaults?')) {
            this.applyPreset('classic');
            console.log('Settings reset to defaults');
        }
    }
    
    refreshAllControls() {
        // Update all slider values and checkboxes to match current config
        const sliders = this.panel.querySelectorAll('.matrix-control-range');
        sliders.forEach(slider => {
            const configPath = slider.dataset.configPath;
            if (configPath) {
                const value = this.getConfigValue(configPath);
                if (value !== undefined) {
                    slider.value = value;
                    
                    // Update display value if it exists
                    const valueDisplay = slider.parentElement.querySelector('.matrix-control-value');
                    if (valueDisplay) {
                        // Format the value based on the control type
                        if (configPath.includes('characterScaling')) {
                            valueDisplay.textContent = `${value.toFixed(1)}x`;
                        } else if (configPath.includes('intensity')) {
                            valueDisplay.textContent = `${value.toFixed(1)}x`;
                        } else if (configPath.includes('accelerationStrength')) {
                            valueDisplay.textContent = `${value.toFixed(1)}x`;
                        } else {
                            valueDisplay.textContent = value;
                        }
                    }
                }
            }
        });
        
        // Update checkboxes
        const checkboxes = this.panel.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            const configPath = checkbox.dataset.configPath;
            if (configPath) {
                const value = this.getConfigValue(configPath);
                if (value !== undefined) {
                    checkbox.checked = value;
                }
            }
        });
        
        console.log('UI controls refreshed to match current configuration');
    }
    
    // Panel visibility and interaction
    setupEventListeners() {
        // Toggle button
        this.toggleButton.addEventListener('click', () => this.toggle());
        
        // Keyboard shortcut
        document.addEventListener('keydown', (e) => {
            if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.altKey && !e.shiftKey) {
                const activeElement = document.activeElement;
                if (!activeElement || activeElement === document.body) {
                    this.toggle();
                    e.preventDefault();
                }
            }
            
            // Escape to close
            if (e.key === 'Escape' && this.isVisible) {
                this.hide();
                e.preventDefault();
            }
        });
        
        // Drag functionality
        let isDragging = false;
        let dragStart = { x: 0, y: 0 };
        let panelStart = { x: 0, y: 0 };
        
        this.header.addEventListener('mousedown', (e) => {
            if (e.target === this.header || e.target.className === 'matrix-config-title') {
                isDragging = true;
                dragStart = { x: e.clientX, y: e.clientY };
                
                const rect = this.panel.getBoundingClientRect();
                panelStart = { x: rect.left, y: rect.top };
                
                e.preventDefault();
            }
        });
        
        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                const deltaX = e.clientX - dragStart.x;
                const deltaY = e.clientY - dragStart.y;
                
                this.panel.style.left = `${panelStart.x + deltaX}px`;
                this.panel.style.top = `${panelStart.y + deltaY}px`;
                this.panel.style.right = 'auto';
            }
        });
        
        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        // Performance monitoring
        this.startPerformanceMonitoring();
    }
    
    startPerformanceMonitoring() {
        setInterval(() => {
            if (!this.isVisible) return;
            
            const perfInfo = this.sceneManager?.getPerformanceInfo();
            if (!perfInfo) return;
            
            const indicator = document.getElementById('perf-indicator');
            if (!indicator) return;
            
            const fps = perfInfo.fps;
            let className = 'good';
            
            if (fps < 30) className = 'critical';
            else if (fps < 45) className = 'warning';
            
            indicator.className = `matrix-perf-indicator ${className}`;
        }, 1000);
    }
    
    show() {
        this.isVisible = true;
        this.panel.classList.add('visible');
        this.toggleButton.classList.add('active');
        this.refreshAllControls();
    }
    
    hide() {
        this.isVisible = false;
        this.panel.classList.remove('visible');
        this.toggleButton.classList.remove('active');
    }
    
    toggle() {
        if (this.isVisible) {
            this.hide();
        } else {
            this.show();
        }
    }
    
    // Configuration persistence
    saveConfig() {
        try {
            localStorage.setItem('matrix-config', JSON.stringify(this.config));
            localStorage.setItem('matrix-presets', JSON.stringify(this.presets));
        } catch (error) {
            console.warn('Could not save configuration:', error);
        }
    }
    
    loadSavedConfig() {
        try {
            const savedConfig = localStorage.getItem('matrix-config');
            if (savedConfig) {
                const parsed = JSON.parse(savedConfig);
                this.config = { ...this.config, ...parsed };
            }
            
            const savedPresets = localStorage.getItem('matrix-presets');
            if (savedPresets) {
                const parsed = JSON.parse(savedPresets);
                this.presets = { ...this.presets, ...parsed };
            }
        } catch (error) {
            console.warn('Could not load saved configuration:', error);
        }
    }
    
    // Performance Preset methods
    applyPerformancePreset(presetKey) {
        if (!this.matrixField || !this.matrixField.performancePresets) {
            console.warn('Performance presets not available');
            return;
        }
        
        const success = this.matrixField.performancePresets.applyPreset(presetKey, {
            renderer: this.matrixField.sceneManager.getRenderer(),
            sceneManager: this.matrixField.sceneManager,
            matrixRainSystem: this.matrixField.matrixRainSystem,
            lodManager: this.matrixField.lodManager,
            frustumCuller: this.matrixField.frustumCuller,
            instancedRenderer: this.matrixField.instancedRenderer,
            qualityManager: this.matrixField.qualityManager,
            motionBlurManager: this.matrixField.motionBlurManager,
            postProcessingManager: this.matrixField.sceneManager.getPostProcessingManager()
        });
        
        if (success) {
            // Update UI to reflect current preset
            this.updatePresetUI(presetKey);
            console.log('Applied performance preset:', presetKey);
        } else {
            console.warn('Failed to apply preset:', presetKey);
        }
    }
    
    updatePresetUI(currentPresetKey) {
        // Update current preset indicator
        const currentPresetSpan = document.getElementById('current-preset');
        if (currentPresetSpan) {
            const presets = this.matrixField.performancePresets.getAvailablePresets();
            const currentPreset = presets.find(p => p.key === currentPresetKey);
            if (currentPreset) {
                currentPresetSpan.textContent = `${currentPreset.icon} ${currentPreset.name}`;
            }
        }
        
        // Update preset info
        const infoDiv = document.getElementById('preset-info');
        if (infoDiv && this.matrixField.performancePresets) {
            const presetInfo = this.matrixField.performancePresets.getCurrentPreset();
            if (presetInfo.preset) {
                infoDiv.textContent = presetInfo.preset.description;
            }
        }
        
        // Highlight active preset button
        document.querySelectorAll('.matrix-preset-button').forEach(btn => {
            btn.style.background = 'rgba(0, 0, 0, 0.7)';
            btn.style.borderColor = '#00aa00';
            btn.style.boxShadow = 'none';
        });
        
        // Find and highlight current button
        const buttons = document.querySelectorAll('.matrix-preset-button');
        buttons.forEach(btn => {
            if (btn.textContent.includes(currentPresetKey) || 
                btn.textContent.toLowerCase().includes(currentPresetKey.toLowerCase())) {
                btn.style.background = 'rgba(0, 255, 0, 0.2)';
                btn.style.borderColor = '#00ff00';
                btn.style.boxShadow = '0 0 8px rgba(0, 255, 0, 0.3)';
            }
        });
    }
    
    async runPresetBenchmark() {
        if (!this.matrixField || !this.matrixField.performancePresets) {
            console.warn('Performance presets not available');
            return;
        }
        
        // Show benchmark in progress
        const infoDiv = document.getElementById('preset-info');
        if (infoDiv) {
            infoDiv.textContent = '🔄 Running benchmark... Please wait';
            infoDiv.style.color = '#ffaa00';
        }
        
        try {
            const systems = {
                renderer: this.matrixField.sceneManager.getRenderer(),
                sceneManager: this.matrixField.sceneManager,
                matrixRainSystem: this.matrixField.matrixRainSystem,
                lodManager: this.matrixField.lodManager,
                frustumCuller: this.matrixField.frustumCuller,
                instancedRenderer: this.matrixField.instancedRenderer,
                qualityManager: this.matrixField.qualityManager,
                motionBlurManager: this.matrixField.motionBlurManager,
                postProcessingManager: this.matrixField.sceneManager.getPostProcessingManager()
            };
            
            const results = await this.matrixField.performancePresets.benchmarkPresets(systems, 3000);
            
            // Display results
            let resultsText = '📊 Benchmark Results:\n';
            Object.entries(results).forEach(([preset, data]) => {
                resultsText += `${preset}: ${data.averageFPS.toFixed(1)} FPS (min: ${data.minFPS.toFixed(1)})\n`;
            });
            
            alert(resultsText);
            
            if (infoDiv) {
                infoDiv.textContent = 'Benchmark completed';
                infoDiv.style.color = '#00aa00';
            }
            
        } catch (error) {
            console.error('Benchmark failed:', error);
            if (infoDiv) {
                infoDiv.textContent = 'Benchmark failed';
                infoDiv.style.color = '#ff4444';
            }
        }
    }
    
    autoOptimizePreset() {
        if (!this.matrixField || !this.matrixField.performancePresets) {
            console.warn('Performance presets not available');
            return;
        }
        
        const recommendation = this.matrixField.performancePresets.getRecommendedPreset();
        
        if (recommendation.preset) {
            const infoDiv = document.getElementById('preset-info');
            if (infoDiv) {
                infoDiv.textContent = `💡 ${recommendation.reason}`;
                infoDiv.style.color = '#ffaa00';
            }
            
            if (recommendation.preset !== this.matrixField.performancePresets.getCurrentPreset().name) {
                const shouldApply = confirm(
                    `Recommended preset: ${recommendation.preset}\n\nReason: ${recommendation.reason}\n\nApply this preset?`
                );
                
                if (shouldApply) {
                    this.applyPerformancePreset(recommendation.preset);
                }
            } else {
                alert(`Current preset (${recommendation.preset}) is already optimal for your system.`);
            }
        }
    }
    
    // Cleanup
    dispose() {
        if (this.toggleButton && this.toggleButton.parentNode) {
            this.toggleButton.parentNode.removeChild(this.toggleButton);
        }
        
        if (this.panel && this.panel.parentNode) {
            this.panel.parentNode.removeChild(this.panel);
        }
        
        // Remove event listeners
        document.removeEventListener('keydown', this.handleKeydown);
        
        console.log('ConfigurationPanel disposed');
    }
}