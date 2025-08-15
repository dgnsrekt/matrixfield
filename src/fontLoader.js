import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';

export class FontLoadingSystem {
    constructor() {
        this.loader = new FontLoader();
        this.loadedFonts = new Map();
        this.loadingPromises = new Map();
        this.fontPaths = {
            // Use public fonts directory (copied from Three.js)
            default: '/fonts/helvetiker_regular.typeface.json',
            // Backup fonts with fallback paths
            roboto: '/fonts/droid_sans_regular.typeface.json',
            // Fallback URLs if local fonts fail
            fallback_default: 'https://threejs.org/examples/fonts/helvetiker_regular.typeface.json',
            fallback_roboto: 'https://threejs.org/examples/fonts/droid/droid_sans_regular.typeface.json',
            // We'll create a simple Matrix-style font configuration
            matrix: null // Will be generated programmatically
        };
        
        this.defaultFont = null;
        this.initialized = false;
        
        this.characterSets = {
            katakana: [
                'ア', 'イ', 'ウ', 'エ', 'オ', 'カ', 'キ', 'ク', 'ケ', 'コ',
                'サ', 'シ', 'ス', 'セ', 'ソ', 'タ', 'チ', 'ツ', 'テ', 'ト',
                'ナ', 'ニ', 'ヌ', 'ネ', 'ノ', 'ハ', 'ヒ', 'フ', 'ヘ', 'ホ',
                'マ', 'ミ', 'ム', 'メ', 'モ', 'ヤ', 'ユ', 'ヨ', 'ラ', 'リ',
                'ル', 'レ', 'ロ', 'ワ', 'ヲ', 'ン'
            ],
            latin: [
                'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
                'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
                'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
                'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'
            ],
            numbers: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
            symbols: ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '+', '=', '[', ']', '{', '}', '|', '\\', ':', ';', '"', "'", '<', '>', ',', '.', '?', '/']
        };
    }

    async initialize() {
        try {
            console.log('Initializing font loading system...');
            
            // Try to load default font with fallback mechanism
            this.defaultFont = await this.loadFontWithFallback('default');
            
            if (!this.defaultFont) {
                console.warn('Failed to load any external fonts, creating programmatic fallback');
                this.defaultFont = this.createFallbackFont();
            }
            
            this.validateFont(this.defaultFont);
            this.initialized = true;
            
            console.log('Font loading system initialized successfully');
            console.log('Supported character sets:', Object.keys(this.characterSets));
            
            return true;
        } catch (error) {
            console.error('Failed to initialize font loading system:', error);
            // Create emergency fallback
            try {
                this.defaultFont = this.createFallbackFont();
                this.initialized = true;
                console.log('Font loading system initialized with emergency fallback');
                return true;
            } catch (fallbackError) {
                console.error('Emergency fallback failed:', fallbackError);
                return false;
            }
        }
    }

    async loadFont(fontKey) {
        if (this.loadedFonts.has(fontKey)) {
            return this.loadedFonts.get(fontKey);
        }

        if (this.loadingPromises.has(fontKey)) {
            return this.loadingPromises.get(fontKey);
        }

        const fontPath = this.fontPaths[fontKey];
        if (!fontPath) {
            throw new Error(`Font path not found for key: ${fontKey}`);
        }

        const loadingPromise = this.loadFontFromPath(fontPath)
            .then(font => {
                this.loadedFonts.set(fontKey, font);
                this.loadingPromises.delete(fontKey);
                console.log(`Font loaded successfully: ${fontKey}`);
                return font;
            })
            .catch(error => {
                this.loadingPromises.delete(fontKey);
                console.error(`Failed to load font ${fontKey}:`, error);
                throw error;
            });

        this.loadingPromises.set(fontKey, loadingPromise);
        return loadingPromise;
    }

    async loadFontWithFallback(fontKey) {
        try {
            // Try primary path first
            return await this.loadFont(fontKey);
        } catch (error) {
            console.warn(`Primary font loading failed for ${fontKey}, trying fallback:`, error.message);
            
            // Try fallback path
            const fallbackKey = `fallback_${fontKey}`;
            if (this.fontPaths[fallbackKey]) {
                try {
                    return await this.loadFont(fallbackKey);
                } catch (fallbackError) {
                    console.warn(`Fallback font loading failed for ${fontKey}:`, fallbackError.message);
                }
            }
            
            return null;
        }
    }

    loadFontFromPath(fontPath) {
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                reject(new Error(`Font loading timeout: ${fontPath}`));
            }, 5000); // 5 second timeout

            this.loader.load(
                fontPath,
                (font) => {
                    clearTimeout(timeout);
                    resolve(font);
                },
                (progress) => {
                    if (progress.total > 0) {
                        console.log(`Font loading progress: ${(progress.loaded / progress.total * 100).toFixed(1)}%`);
                    }
                },
                (error) => {
                    clearTimeout(timeout);
                    reject(error);
                }
            );
        });
    }

    createFallbackFont() {
        console.log('Creating programmatic fallback font...');
        
        // Create a minimal font object that can render basic characters
        const fallbackFont = {
            data: {
                familyName: 'FallbackFont',
                boundingBox: { xMin: 0, yMin: 0, xMax: 1000, yMax: 1000 },
                underlineThickness: 50,
                glyphs: {}
            }
        };

        // Create basic glyph shapes for common characters
        const basicCharacters = [
            'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
            'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
            'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
            'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
            '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
            '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '+', '=',
            // Add basic katakana characters
            'ア', 'イ', 'ウ', 'エ', 'オ', 'カ', 'キ', 'ク', 'ケ', 'コ',
            'サ', 'シ', 'ス', 'セ', 'ソ', 'タ', 'チ', 'ツ', 'テ', 'ト',
            'ナ', 'ニ', 'ヌ', 'ネ', 'ノ', 'ハ', 'ヒ', 'フ', 'ヘ', 'ホ',
            'マ', 'ミ', 'ム', 'メ', 'モ', 'ヤ', 'ユ', 'ヨ', 'ラ', 'リ',
            'ル', 'レ', 'ロ', 'ワ', 'ヲ', 'ン'
        ];

        // Create simple rectangular glyphs for each character
        for (const char of basicCharacters) {
            fallbackFont.data.glyphs[char] = {
                ha: 600, // horizontal advance
                x_min: 50,
                x_max: 550,
                y_min: 0,
                y_max: 700,
                o: 'M 50 0 L 550 0 L 550 700 L 50 700 Z' // Simple rectangle outline
            };
        }

        console.log(`Created fallback font with ${basicCharacters.length} character glyphs`);
        return fallbackFont;
    }

    validateFont(font) {
        if (!font || !font.data) {
            throw new Error('Invalid font object');
        }

        if (!font.data.glyphs || typeof font.data.glyphs !== 'object') {
            throw new Error('Font missing glyph data');
        }

        // Test basic character support
        const testChars = ['A', '0', '!'];
        let missingChars = 0;
        
        for (const char of testChars) {
            if (!font.data.glyphs[char]) {
                console.warn(`Font missing basic character: ${char}`);
                missingChars++;
            }
        }

        const totalGlyphs = Object.keys(font.data.glyphs).length;
        const fontName = font.data.familyName || 'Unknown';
        
        console.log(`Font validation completed: ${fontName} with ${totalGlyphs} glyphs, ${missingChars} missing test characters`);
        
        if (totalGlyphs === 0) {
            throw new Error('Font has no usable glyphs');
        }
    }

    getFont(fontKey = 'default') {
        return this.loadedFonts.get(fontKey) || this.defaultFont;
    }

    getDefaultFont() {
        return this.defaultFont;
    }

    hasFont(fontKey) {
        return this.loadedFonts.has(fontKey);
    }

    getCharacterSets() {
        return this.characterSets;
    }

    getCharacterSet(setName) {
        return this.characterSets[setName] || [];
    }

    getAllCharacters() {
        return Object.values(this.characterSets).flat();
    }

    validateCharacter(char, font = null) {
        const targetFont = font || this.defaultFont;
        if (!targetFont || !targetFont.data || !targetFont.data.glyphs) {
            return false;
        }

        return !!targetFont.data.glyphs[char];
    }

    getRandomCharacter(setName = null) {
        let characters;
        
        if (setName && this.characterSets[setName]) {
            characters = this.characterSets[setName];
        } else {
            characters = this.getAllCharacters();
        }

        if (characters.length === 0) {
            return 'A'; // Fallback
        }

        return characters[Math.floor(Math.random() * characters.length)];
    }

    getRandomMatrixCharacter() {
        // Prefer Katakana for authentic Matrix look, fallback to mixed
        const sets = ['katakana', 'numbers', 'symbols'];
        const randomSet = sets[Math.floor(Math.random() * sets.length)];
        return this.getRandomCharacter(randomSet);
    }

    addCustomCharacterSet(name, characters) {
        if (Array.isArray(characters)) {
            this.characterSets[name] = [...characters];
            console.log(`Added custom character set: ${name} (${characters.length} characters)`);
        }
    }

    getFontInfo(fontKey = 'default') {
        const font = this.getFont(fontKey);
        if (!font || !font.data) {
            return null;
        }

        return {
            familyName: font.data.familyName || 'Unknown',
            glyphCount: Object.keys(font.data.glyphs || {}).length,
            boundingBox: font.data.boundingBox,
            underlineThickness: font.data.underlineThickness
        };
    }

    isInitialized() {
        return this.initialized;
    }

    dispose() {
        this.loadedFonts.clear();
        this.loadingPromises.clear();
        this.defaultFont = null;
        this.initialized = false;
        console.log('Font loading system disposed');
    }
}