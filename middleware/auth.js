
const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {

    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Token Not Found"
        });
    }

    try {
        const verify = jwt.verify(token, process.env.JWT_SECRET);

        req.user = verify;

        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid Token"
        });
    }
};

module.exports = auth;