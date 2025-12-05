import config from "./config";
import http, { IncomingMessage, Server, ServerResponse } from "http";

const server: Server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
    console.log("Welcome Next Level Developers");
    if (req.url === "/" && req.method == "GET") {
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(
            {
                message: "Welcome Next Level Developers",
                path: req.url,
            }
        ))
    }

    if(req.url == "/api" && req.method == "GET"){
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify(
            {
                message: "Health Status OK",
                path: req.url,
            }
        ))
    }
});

server.listen(config.port, () => {
    console.log(`Server is running on ${config.port}`);
})