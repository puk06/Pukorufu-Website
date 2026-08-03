const fs = require("node:fs");
const path = require("node:path");

const PUKORUFU_TOP_PAGE = fs.readFileSync(path.join(__dirname, "Pages", "Home.html"), "utf-8");
const PUKORUFU_TOS_PAGE = fs.readFileSync(path.join(__dirname, "Pages", "Tos.html"), "utf-8");
const PUKORUFU_PAGE_AVATAR = fs.readFileSync(path.join(__dirname, "static", "Avatar8.png"));
const FABICON = fs.readFileSync(path.join(__dirname, "static", "favicon.ico"));

const LogUtils = require("./Utils/LogUtils");

require("node:http").createServer(async (req, res) => {
    try {
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
        
        if (req.method === 'OPTIONS') {
            res.writeHead(204);
            res.end();
            return;
        }
    
        const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
        const Logger = new LogUtils(ip);

        const urlParts = req.url.split("?");
        const endpoint = urlParts[0];

        switch (endpoint) {
            case "favicon.ico":
            case "/favicon.ico": {
                Logger.log("/favicon.ico was accessed")
                res.writeHead(200, { 'Content-Type': 'image/x-icon' });
                res.end(FABICON);
                break;
            }

            case "home":
            case "/home": {
                Logger.log("/home was accessed")
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(PUKORUFU_TOP_PAGE);
                break;
            }

            case "tos":
            case "/tos": {
                Logger.log("/tos was accessed")
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(PUKORUFU_TOS_PAGE);
                break;
            }

            case "/static/AvatarImage":
            case "/static/AvatarImage/": {
                Logger.log("Avatar Image was accessed")
                res.writeHead(200, { 'Content-Type': 'image/png' });
                res.end(PUKORUFU_PAGE_AVATAR);
                break;
            }

            default: {
                res.writeHead(302, { Location: "https://pukonya.com/home" });
                res.end();
                break;
            }
        }
    } catch (err) {
        logger.log(`Error handling request: ${err.message}`);

        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Internal server error" }));
    }
}).listen(3000, async () => {
    LogUtils.serverMessage(`Server is running on port 3000`);
});
