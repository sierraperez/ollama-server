const Prompt = require('../domain/Prompt');

class AskLlama {
    constructor(ollamaProvider) {
        this.ollama = ollamaProvider;
    }

    async execute(promptText) {
        const prompt = new Prompt(promptText);
        return await this.ollama.run(prompt);
    }
}

module.exports = AskLlama;
