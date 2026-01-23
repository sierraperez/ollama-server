const express = require('express');
const bodyParser = require('body-parser');

class Server {
    constructor(routes) {
        this.app = express();
        this.port = 3000;
        this.routes = routes;

        this.configureMiddleware();
        this.configureRoutes();
    }

    configureMiddleware() {
        this.app.use(bodyParser.json());
    }

    configureRoutes() {
        this.app.use('/api', this.routes);
    }

    start() {
        this.app.listen(this.port, '0.0.0.0', () => {
            console.log(`Server running on http://0.0.0.0:${this.port}`);
        });
    }
}

module.exports = Server;
