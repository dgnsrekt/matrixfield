import * as THREE from 'three';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';

export class FontLoadingSystem {
    constructor() {
        this.loader = new FontLoader();
        this.loadedFonts = new Map();
        this.loadingPromises = new Map();
        this.fontPaths = {
            // Default fallback font (usually available)
            default: 'https://threejs.org/examples/fonts/helvetiker_regular.typeface.json',
            // Backup fonts
            roboto: 'https://threejs.org/examples/fonts/droid/droid_sans_regular.typeface.json',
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
            
            // Load default font first
            this.defaultFont = await this.loadFont('default');
            
            if (!this.defaultFont) {
                throw new Error('Failed to load default font');
            }
            
            this.validateFont(this.defaultFont);
            this.initialized = true;
            
            console.log('Font loading system initialized successfully');
            console.log('Supported character sets:', Object.keys(this.characterSets));
            
            return true;
        } catch (error) {
            console.error('Failed to initialize font loading system:', error);
            return false;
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

    loadFontFromPath(fontPath) {
        return new Promise((resolve, reject) => {
            this.loader.load(
                fontPath,
                (font) => resolve(font),
                (progress) => {
                    console.log(`Font loading progress: ${(progress.loaded / progress.total * 100).toFixed(1)}%`);
                },
                (error) => reject(error)
            );
        });
    }

    validateFont(font) {
        if (!font || !font.data) {
            throw new Error('Invalid font object');
        }

        // Test basic character support
        const testChars = ['A', '0', '!'];
        for (const char of testChars) {
            if (!font.data.glyphs[char]) {
                console.warn(`Font missing basic character: ${char}`);
            }
        }

        console.log('Font validation completed');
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