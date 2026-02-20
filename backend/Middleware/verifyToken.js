import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

/**
 * Middleware: Verify JWT from cookie and attach decoded payload to req.user
 * Expects token in cookie (default name: 'token')
 */
export const verifyToken = (cookieName = "token") => (req, res, next) => {
 
  
  const token = req.cookies?.[cookieName];

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ error: "Token expired. Please sign in again." });
    }
    if (err.name === "JsonWebTokenError") {
      return res.status(401).json({ error: "Invalid token." });
    }
    return res.status(401).json({ error: "Authentication failed." });
  }
};

export default verifyToken;
