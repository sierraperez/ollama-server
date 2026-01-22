const { spawn } = require('child_process');
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
const PORT = 3000;

app.post('/api/generate', (req, res) => {
    const prompt = req.body.prompt;
    if (!prompt) return res.status(400).json({ error: 'No prompt provided' });

    // Spawn com modelo llama3
    const ollama = spawn('ollama', ['run', 'llama3'], { stdio: ['pipe', 'pipe', 'pipe'] });
    let output = '';
    let errorOutput = '';

    ollama.stdout.on('data', (data) => output += data.toString());
    ollama.stderr.on('data', (data) => errorOutput += data.toString());

    ollama.on('close', (code) => {
        if (code !== 0) return res.status(500).json({ error: 'Ollama process failed', details: errorOutput });
        res.json({ response: output.trim() });
    });

    ollama.stdin.write(prompt + "\n");
    ollama.stdin.end();
});

app.listen(PORT, '0.0.0.0', () => console.log(`Servidor Ollama wrapper rodando em http://0.0.0.0:${PORT}`));
