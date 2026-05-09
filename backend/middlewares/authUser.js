import jwt from "jsonwebtoken";

// User authentication middleware
const authUser = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authorised, login again",
      });
    }

    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

    if (!req.body) req.body = {}; // ✅ Fix: initialize req.body
    req.body.userId = token_decode.id;

    next();
  } catch (error) {
    console.log("Auth error:", error);
    res
      .status(401)
      .json({ success: false, message: "Not authorised, login again" });
  }
};

export default authUser;
