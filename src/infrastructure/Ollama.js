const { spawn } = require('child_process');

class Ollama {
    run(prompt) {
        return new Promise((resolve, reject) => {
            const process = spawn('ollama', ['run', 'llama3'], { stdio: ['pipe', 'pipe', 'pipe'] });
            let output = '';
            let errorOutput = '';

            process.stdout.on('data', (data) => output += data.toString());
            process.stderr.on('data', (data) => errorOutput += data.toString());

            process.on('close', (code) => {
                if (code !== 0) {
                    return reject(new Error(`Ollama process failed with code ${code}: ${errorOutput}`));
                }
                resolve(output.trim());
            });

            process.on('error', (err) => {
                reject(err);
            });

            process.stdin.write(prompt.toString() + "\n");
            process.stdin.end();
        });
    }
}

module.exports = Ollama;
