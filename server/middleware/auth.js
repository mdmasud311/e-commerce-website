import jwt from "jsonwebtoken";

export const authUser = (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token)
      return res.status(401).json({ success: false, message: "No token" });

    // Use the same env var used to sign tokens
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.userId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid token" });
  }
};
