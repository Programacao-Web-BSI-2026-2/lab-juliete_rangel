
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";

const PORT = 3000;

const PUBLIC_DIR = path.resolve(import.meta.dirname, "public");

const MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".txt": "text/plain; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".webp": "image/webp"
};

const server = http.createServer(async (req, res) => {

    // Desafio opcional: log das requisições
    res.on("finish", () => {
        const horario = new Date().toLocaleTimeString("pt-BR");

        console.log(
            `[${horario}] ${req.method} ${req.url} -> ${res.statusCode}`
        );
    });

    // Desafio opcional: permitir apenas GET
    if (req.method !== "GET") {
        res.writeHead(405, {
            "Content-Type": "text/plain; charset=utf-8",
            "Allow": "GET"
        });

        return res.end("405 - Método não permitido.");
    }

    try {

        const url = new URL(req.url, "http://localhost");

        const pathname = decodeURIComponent(url.pathname);

        // TODO 1 - Mapear a rota raiz
        const requestedPath = pathname === "/"
            ? "/index.html"
            : pathname;

        // TODO 2 - Resolver o caminho absoluto
        const filePath = path.resolve(
            PUBLIC_DIR,
            "." + requestedPath
        );

        // TODO 3 - Proteção contra Path Traversal
        const caminhoOriginal = decodeURIComponent(
            req.url.split("?")[0]
        );

        const tentativaTraversal = caminhoOriginal
            .split(/[\\/]/)
            .includes("..");

        if (
            !filePath.startsWith(PUBLIC_DIR + path.sep) ||
            tentativaTraversal
        ) {
            res.writeHead(403, {
                "Content-Type": "text/plain; charset=utf-8"
            });

            return res.end("403 - Acesso negado.");
        }

        // Proteção adicional contra links simbólicos
        const caminhoReal = await fs.realpath(filePath);
        const publicReal = await fs.realpath(PUBLIC_DIR);

        if (!caminhoReal.startsWith(publicReal + path.sep)) {
            res.writeHead(403, {
                "Content-Type": "text/plain; charset=utf-8"
            });

            return res.end("403 - Acesso negado.");
        }

        // TODO 4 - Identificar o MIME Type
        const ext = path.extname(filePath).toLowerCase();

        const contentType =
            MIME_TYPES[ext] || "application/octet-stream";

        // TODO 5 - Leitura assíncrona e resposta
        const content = await fs.readFile(filePath);

        res.writeHead(200, {
            "Content-Type": contentType
        });

        return res.end(content);

    } catch (err) {

        // TODO 6 - Página 404 personalizada
        if (err.code === "ENOENT") {

            try {

                const pagina404 = path.join(
                    PUBLIC_DIR,
                    "404.html"
                );

                const content = await fs.readFile(pagina404);

                res.writeHead(404, {
                    "Content-Type": "text/html; charset=utf-8"
                });

                return res.end(content);

            } catch {

                res.writeHead(404, {
                    "Content-Type": "text/plain; charset=utf-8"
                });

                return res.end("404 - Página não encontrada.");
            }
        }

        if (err instanceof URIError) {
            res.writeHead(400, {
                "Content-Type": "text/plain; charset=utf-8"
            });

            return res.end("400 - Requisição inválida.");
        }

        // Tratamento de erros internos
        res.writeHead(500, {
            "Content-Type": "text/plain; charset=utf-8"
        });

        return res.end("500 - Erro interno do servidor.");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
