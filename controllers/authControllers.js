const jwt = require("jsonwebtoken");

const login = (req, res) => {
    const { username, password } = req.body;

    if (username === "admin" && password === "123") {
        const token = jwt.sign(
            { username },
            "mysecretkey",
            { expiresIn: "1h" }
        );

        return res.json({ token });
    }

    return res.status(401).json({
        message: "Invalid credentials"
    });
};

module.exports = {
    login
};