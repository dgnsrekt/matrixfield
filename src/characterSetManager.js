export class CharacterSetManager {
    constructor(fontLoadingSystem) {
        this.fontSystem = fontLoadingSystem;
        this.characterSets = new Map();
        this.activeSet = 'matrix';
        this.usageStats = new Map();
        this.customSets = new Map();
        
        this.initializeDefaultSets();
        this.initializeUsageTracking();
    }

    initializeDefaultSets() {
        // Matrix-style character sets
        this.characterSets.set('katakana', [
            'ア', 'イ', 'ウ', 'エ', 'オ', 'カ', 'キ', 'ク', 'ケ', 'コ',
            'サ', 'シ', 'ス', 'セ', 'ソ', 'タ', 'チ', 'ツ', 'テ', 'ト',
            'ナ', 'ニ', 'ヌ', 'ネ', 'ノ', 'ハ', 'ヒ', 'フ', 'ヘ', 'ホ',
            'マ', 'ミ', 'ム', 'メ', 'モ', 'ヤ', 'ユ', 'ヨ', 'ラ', 'リ',
            'ル', 'レ', 'ロ', 'ワ', 'ヲ', 'ン', 'ガ', 'ギ', 'グ', 'ゲ',
            'ゴ', 'ザ', 'ジ', 'ズ', 'ゼ', 'ゾ', 'ダ', 'ヂ', 'ヅ', 'デ',
            'ド', 'バ', 'ビ', 'ブ', 'ベ', 'ボ', 'パ', 'ピ', 'プ', 'ペ', 'ポ'
        ]);

        this.characterSets.set('latin_upper', [
            'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
            'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
        ]);

        this.characterSets.set('latin_lower', [
            'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
            'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'
        ]);

        this.characterSets.set('numbers', [
            '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'
        ]);

        this.characterSets.set('symbols', [
            '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '+', '=',
            '[', ']', '{', '}', '|', '\\', ':', ';', '"', "'", '<', '>',
            ',', '.', '?', '/', '~', '`'
        ]);

        this.characterSets.set('matrix_symbols', [
            ':', '|', 'ﾟ', '°', '･', '¨', '´', '`', '˜', '¯', '‾', '￣',
            '¦', '‖', '⌐', '¬', '½', '¼', '¡', '«', '»', '░', '▒', '▓'
        ]);

        // Combined sets for different Matrix effects
        this.characterSets.set('matrix', [
            ...this.characterSets.get('katakana'),
            ...this.characterSets.get('numbers'),
            ...this.characterSets.get('matrix_symbols')
        ]);

        this.characterSets.set('alphanumeric', [
            ...this.characterSets.get('latin_upper'),
            ...this.characterSets.get('latin_lower'),
            ...this.characterSets.get('numbers')
        ]);

        this.characterSets.set('all', [
            ...this.characterSets.get('matrix'),
            ...this.characterSets.get('latin_upper'),
            ...this.characterSets.get('latin_lower'),
            ...this.characterSets.get('symbols')
        ]);

        console.log('Character sets initialized:');
        for (const [name, chars] of this.characterSets) {
            console.log(`  ${name}: ${chars.length} characters`);
        }
    }

    initializeUsageTracking() {
        // Initialize usage stats for all character sets
        for (const setName of this.characterSets.keys()) {
            this.usageStats.set(setName, {
                totalUsage: 0,
                characterFrequency: new Map(),
                lastUsed: null
            });
        }
    }

    getCharacterSet(setName) {
        if (this.characterSets.has(setName)) {
            return [...this.characterSets.get(setName)]; // Return copy
        }
        
        if (this.customSets.has(setName)) {
            return [...this.customSets.get(setName)];
        }
        
        console.warn(`Character set "${setName}" not found, returning default`);
        return [...this.characterSets.get('matrix')];
    }

    getRandomCharacter(setName = null) {
        const targetSet = setName || this.activeSet;
        const characters = this.getCharacterSet(targetSet);
        
        if (characters.length === 0) {
            console.warn(`Empty character set: ${targetSet}`);
            return 'A';
        }

        const randomChar = characters[Math.floor(Math.random() * characters.length)];
        this.trackCharacterUsage(targetSet, randomChar);
        
        return randomChar;
    }

    getWeightedRandomCharacter(setName = null) {
        const targetSet = setName || this.activeSet;
        const characters = this.getCharacterSet(targetSet);
        const stats = this.usageStats.get(targetSet);
        
        if (!stats || characters.length === 0) {
            return this.getRandomCharacter(targetSet);
        }

        // Use inverse frequency weighting to balance character usage
        const weights = characters.map(char => {
            const frequency = stats.characterFrequency.get(char) || 0;
            return Math.max(1, 100 - frequency); // Higher weight for less used characters
        });

        const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
        let random = Math.random() * totalWeight;
        
        for (let i = 0; i < characters.length; i++) {
            random -= weights[i];
            if (random <= 0) {
                const selectedChar = characters[i];
                this.trackCharacterUsage(targetSet, selectedChar);
                return selectedChar;
            }
        }

        // Fallback
        return this.getRandomCharacter(targetSet);
    }

    trackCharacterUsage(setName, character) {
        if (!this.usageStats.has(setName)) {
            this.usageStats.set(setName, {
                totalUsage: 0,
                characterFrequency: new Map(),
                lastUsed: null
            });
        }

        const stats = this.usageStats.get(setName);
        stats.totalUsage++;
        stats.lastUsed = Date.now();
        
        const currentFreq = stats.characterFrequency.get(character) || 0;
        stats.characterFrequency.set(character, currentFreq + 1);
    }

    validateCharacterSet(setName) {
        const characters = this.getCharacterSet(setName);
        const font = this.fontSystem.getDefaultFont();
        
        if (!font) {
            console.warn('No font available for character validation');
            return { valid: [], invalid: characters };
        }

        const valid = [];
        const invalid = [];

        for (const char of characters) {
            if (this.fontSystem.validateCharacter(char, font)) {
                valid.push(char);
            } else {
                invalid.push(char);
            }
        }

        console.log(`Character set "${setName}" validation:`, {
            total: characters.length,
            valid: valid.length,
            invalid: invalid.length
        });

        return { valid, invalid };
    }

    filterCharacterSet(setName) {
        const validation = this.validateCharacterSet(setName);
        
        if (validation.invalid.length > 0) {
            console.log(`Filtering ${validation.invalid.length} unsupported characters from "${setName}"`);
            this.characterSets.set(setName, validation.valid);
        }

        return validation.valid;
    }

    /**
     * Validate character set against GeometryPool for renderability
     * @param {string} setName - Name of character set to validate
     * @param {GeometryPool} geometryPool - GeometryPool instance for validation
     * @returns {Object} - Object with valid and invalid character arrays
     */
    validateCharacterSetAgainstGeometry(setName, geometryPool) {
        const characters = this.getCharacterSet(setName);
        
        if (!geometryPool || !geometryPool.validateCharacters) {
            console.warn('GeometryPool not available for character validation');
            return { valid: characters, invalid: [], total: characters.length };
        }

        const results = geometryPool.validateCharacters(characters);
        
        console.log(`GeometryPool validation for "${setName}":`, {
            total: results.total,
            valid: results.valid.length,
            invalid: results.invalid.length,
            validPercentage: ((results.valid.length / results.total) * 100).toFixed(1) + '%'
        });

        if (results.invalid.length > 0) {
            console.log(`Invalid characters in "${setName}":`, results.invalid);
        }

        return results;
    }

    /**
     * Filter character set against GeometryPool and update the set with only valid characters
     * @param {string} setName - Name of character set to filter
     * @param {GeometryPool} geometryPool - GeometryPool instance for validation
     * @returns {string[]} - Array of valid characters
     */
    filterCharacterSetAgainstGeometry(setName, geometryPool) {
        const validation = this.validateCharacterSetAgainstGeometry(setName, geometryPool);
        
        if (validation.invalid.length > 0) {
            console.log(`Filtering ${validation.invalid.length} geometry-invalid characters from "${setName}"`);
            this.characterSets.set(setName, validation.valid);
            
            // Update usage stats to remove invalid characters
            const stats = this.usageStats.get(setName);
            if (stats && stats.characterFrequency) {
                for (const invalidChar of validation.invalid) {
                    stats.characterFrequency.delete(invalidChar);
                }
            }
        }

        return validation.valid;
    }

    createCustomSet(name, characters, replace = false) {
        if (this.characterSets.has(name) && !replace) {
            console.warn(`Character set "${name}" already exists. Use replace=true to overwrite.`);
            return false;
        }

        if (!Array.isArray(characters) || characters.length === 0) {
            console.error('Invalid characters array provided');
            return false;
        }

        // Remove duplicates and validate
        const uniqueChars = [...new Set(characters)];
        this.customSets.set(name, uniqueChars);
        
        // Initialize usage tracking
        this.usageStats.set(name, {
            totalUsage: 0,
            characterFrequency: new Map(),
            lastUsed: null
        });

        console.log(`Custom character set "${name}" created with ${uniqueChars.length} characters`);
        return true;
    }

    combineCharacterSets(name, setNames, removeDuplicates = true) {
        const combinedChars = [];
        
        for (const setName of setNames) {
            const chars = this.getCharacterSet(setName);
            combinedChars.push(...chars);
        }

        const finalChars = removeDuplicates ? [...new Set(combinedChars)] : combinedChars;
        return this.createCustomSet(name, finalChars, true);
    }

    setActiveCharacterSet(setName) {
        if (this.characterSets.has(setName) || this.customSets.has(setName)) {
            this.activeSet = setName;
            console.log(`Active character set changed to: ${setName}`);
            return true;
        }
        
        console.error(`Character set "${setName}" not found`);
        return false;
    }

    getActiveCharacterSet() {
        return this.activeSet;
    }

    getCharacterSetNames() {
        return [
            ...Array.from(this.characterSets.keys()),
            ...Array.from(this.customSets.keys())
        ];
    }

    getCharacterSetInfo(setName) {
        const characters = this.getCharacterSet(setName);
        const stats = this.usageStats.get(setName);
        
        return {
            name: setName,
            size: characters.length,
            characters: characters,
            isCustom: this.customSets.has(setName),
            usage: stats ? {
                totalUsage: stats.totalUsage,
                lastUsed: stats.lastUsed,
                mostUsedCharacters: this.getMostUsedCharacters(setName, 5)
            } : null
        };
    }

    getMostUsedCharacters(setName, count = 5) {
        const stats = this.usageStats.get(setName);
        if (!stats || stats.characterFrequency.size === 0) {
            return [];
        }

        return Array.from(stats.characterFrequency.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, count)
            .map(([char, frequency]) => ({ character: char, frequency }));
    }

    getUsageStats() {
        const stats = {};
        
        for (const [setName, data] of this.usageStats) {
            stats[setName] = {
                totalUsage: data.totalUsage,
                uniqueCharactersUsed: data.characterFrequency.size,
                lastUsed: data.lastUsed,
                averageFrequency: data.totalUsage / Math.max(1, data.characterFrequency.size)
            };
        }

        return stats;
    }

    resetUsageStats(setName = null) {
        if (setName) {
            if (this.usageStats.has(setName)) {
                this.usageStats.set(setName, {
                    totalUsage: 0,
                    characterFrequency: new Map(),
                    lastUsed: null
                });
                console.log(`Usage stats reset for character set: ${setName}`);
            }
        } else {
            this.initializeUsageTracking();
            console.log('All usage stats reset');
        }
    }

    removeCustomSet(name) {
        if (this.customSets.has(name)) {
            this.customSets.delete(name);
            this.usageStats.delete(name);
            
            if (this.activeSet === name) {
                this.activeSet = 'matrix';
            }
            
            console.log(`Custom character set "${name}" removed`);
            return true;
        }
        
        return false;
    }

    dispose() {
        this.characterSets.clear();
        this.customSets.clear();
        this.usageStats.clear();
        this.activeSet = 'matrix';
        console.log('CharacterSetManager disposed');
    }
}