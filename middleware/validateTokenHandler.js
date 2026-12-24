const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateToken = asyncHandler(async (req, res, next) => {
    let token;
    let authHeader = req.headers.authorization;
    /* When a user tries to access a private route, the frontend sends the JWT access token in the Authorization header using the Bearer scheme. 
    The backend authentication middleware verifies the token. If valid, access is granted; otherwise, the request is rejected.(It always send the token. If required the backend verifies) */
    // Bearer Token is an authentication method where the client sends a token to the server to prove its identity.
    // The word Bearer means the person or client carrying the token.
    if (authHeader && authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1]; // Starts with Bearer <token> so we have to split it and get the token part
        jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
            if (err) {
                res.status(401);
                throw new Error("User is not authorized");
            }
            // console.log(decoded); // decoded consits of payload, for jwt.sign() we passed username, email, and id 
            req.user = decoded.user;
            next(); // next() is an Express function that passes control to the next middleware or route handler in the request-response cycle.
        });
        if (!token) {
            res.status(401);
            throw new Error("User is not authorized or token is missing")
        }
    }
});

module.exports = validateToken;

/*
req.user stores the verified user's details in the request object. Since Express passes the same request object through the middleware and controller during a request-response cycle, 
subsequent handlers can access those details without verifying the token again within that request.
*/