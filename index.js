const Ollama = require('./src/infrastructure/Ollama');
const AskLlama = require('./src/application/AskLlama');
const Routes = require('./src/interface/http/Routes');
const Server = require('./src/interface/http/Server');

// Dependency Injection Composition Root
const ollamaProvider = new Ollama();
const askLlamaUseCase = new AskLlama(ollamaProvider);
const routes = new Routes(askLlamaUseCase);
const server = new Server(routes.getRouter());

server.start();
