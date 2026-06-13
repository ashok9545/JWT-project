//create middleware

const jwt = require('jsonwebtoken');
const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ 
            message: 'No token, authorization denied' 
        });
    }
    try {
        const decoded = jwt.verify(token, "mysecretkey");
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ 
            message: 'Invalid token.' 
        });
    }
};

module.exports = verifyToken;