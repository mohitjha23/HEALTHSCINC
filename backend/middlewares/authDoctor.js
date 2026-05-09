import jwt from "jsonwebtoken";

// Doctor authentication middleware
const authDoctor = async (req, res, next) => {
  try {
    const dtoken = req.headers.token;
    if (!dtoken) {
      return res.status(401).json({
        success: false,
        message: "Not authorised, login again",
      });
    }

    const token_decode = jwt.verify(dtoken, process.env.JWT_SECRET);

    if (!req.body) req.body = {}; // ✅ Fix: initialize req.body
    req.body.docId = token_decode.id;

    next();
  } catch (error) {
    console.log("Auth error:", error);
    res
      .status(401)
      .json({ success: false, message: "Not authorised, login again" });
  }
};

export default authDoctor;
