// Learning version: only checks that the header exists. It does NOT verify a
// token, so do not rely on it to protect real data.
const requireAuth = (req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(401).json({ error: 'No authorization header' });
    }
    next();
};

module.exports = requireAuth;
