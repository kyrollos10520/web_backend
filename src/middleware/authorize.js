import jwt from "jsonwebtoken";

export const authorize = async (req, res, next) => {

    try {

        const authorizationHeader = req.headers.authorization;

        if (!authorizationHeader) {
            return res.status(401).json({
                error: "Unauthorized: No authorization header"
            });
        }

        const authorizationHeaderArray = authorizationHeader.split(" ");

        const token = authorizationHeaderArray[1];

        if (!token) {
            return res.status(401).json({
                error: "Unauthorized: No token provided"
            });
        }

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {

            if (err) {
                return res.status(401).json({
                    error: "Unauthorized: Invalid token"
                });
            }

            req.user = decoded;

            next();
        });

    } catch (error) {

        return res.status(500).json({
            error: error.message
        });
    }
};