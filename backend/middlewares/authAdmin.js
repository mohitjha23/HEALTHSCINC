import jwt from "jsonwebtoken";

// Admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    const aToken = req.headers.atoken; // ✅ fix: use lowercase
    if (!aToken) {
      return res.status(401).json({
        success: false,
        message: "Not authorised login again",
      });
    }

    const token_decode = jwt.verify(aToken, process.env.JWT_SECRET);

    // ✅ correct check
    if (token_decode.email !== process.env.ADMIN_EMAIL) {
      return res.status(401).json({
        success: false,
        message: "Not authorised login again",
      });
    }

    next();
  } catch (error) {
    console.log("Auth error:", error);
    res
      .status(401)
      .json({ success: false, message: "Not authorised login again" });
  }
};

export default authAdmin;
