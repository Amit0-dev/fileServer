const signup = async (req, res) => {
    let body = "";
    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        const { username, password } = JSON.parse(body);
        console.log(username, password);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Signup successful !" }));
    });
};

const login = async (req, res) => {
    let body = "";
    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        const { username, password } = JSON.parse(body);
        console.log(username, password);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Login successful !" }));
    });
};

const logout = async (req, res) => {};

const me = async (req, res) => {};

module.exports = { signup, login, logout, me };
