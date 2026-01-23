const express = require('express');

class Routes {
    constructor(askLlamaUseCase) {
        this.askLlama = askLlamaUseCase;
        this.router = express.Router();
        this.mountRoutes();
    }

    mountRoutes() {
        this.router.post('/generate', async (req, res) => {
            try {
                const { prompt } = req.body;
                const response = await this.askLlama.execute(prompt);
                res.json({ response });
            } catch (error) {
                if (error.message === 'Prompt cannot be empty') {
                    return res.status(400).json({ error: error.message });
                }
                console.error('Generative Error:', error);
                res.status(500).json({ error: 'Internal Server Error', details: error.message });
            }
        });
    }

    getRouter() {
        return this.router;
    }
}

module.exports = Routes;
