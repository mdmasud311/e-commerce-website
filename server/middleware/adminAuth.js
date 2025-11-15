import jwt from "jsonwebtoken";

// middleware signature must include next so Express can continue the chain
export const adminAuth = async (req, res, next) => {
  try {
    const token = req.headers?.token || req.headers?.authorization;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorized. Please login again",
      });
    }

    // Verify token
    const tokon_decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // NOTE: Adjust this check to match however you encode the token payload.
    // If you store an object payload, compare properties instead of concatenated string.
    if (tokon_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    // proceed to next middleware / controller
    return next();
  } catch (error) {
    // Return serializable error information (Error object itself serializes to {})
    console.error("AdminAuth error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Server error",
      error: {
        message: error.message || null,
        stack: error.stack || null,
      },
    });
  }
};
