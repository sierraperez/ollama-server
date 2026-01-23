class Prompt {
    constructor(text) {
        if (!text || typeof text !== 'string' || !text.trim()) {
            throw new Error('Prompt cannot be empty');
        }
        this.value = text.trim();
    }

    toString() {
        return this.value;
    }
}

module.exports = Prompt;
