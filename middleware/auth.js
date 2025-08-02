const jwt = require('jsonwebtoken');

/**
 * Passport-based session auth middleware
 * Used for routes where you're using req.login() / req.isAuthenticated()
 */
exports.ensureAuth = (req, res, next) => {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    res.redirect('/login');
};
/**
 * JWT-based auth middleware (optional, for API routes or token-based access)
 * This checks the token stored in the cookie
 */
exports.verifyJWT = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: 'Access denied: No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ message: 'Access denied: Invalid token' });
    }
};
