const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'livesrilanka-secret-key-2026-x7k9m2';
const ADMIN_USERNAME = 'Miya45FREW$#';
const ADMIN_PASSWORD = 'K$g_y.i#570';

function createToken() {
    return jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '24h' });
}

function verifyToken(token) {
    try {
        return jwt.verify(token, JWT_SECRET);
    } catch {
        return null;
    }
}

function validateCredentials(username, password) {
    return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}

function getTokenFromRequest(request) {
    const cookie = request.cookies.get('admin_token');
    return cookie ? cookie.value : null;
}

function isAuthenticated(request) {
    const token = getTokenFromRequest(request);
    if (!token) return false;
    return verifyToken(token) !== null;
}

module.exports = {
    createToken,
    verifyToken,
    validateCredentials,
    getTokenFromRequest,
    isAuthenticated,
    JWT_SECRET,
};
