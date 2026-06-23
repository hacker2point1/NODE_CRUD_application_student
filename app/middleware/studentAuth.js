const jwt = require("jsonwebtoken");
const StatusCode = require("../utils/statusCode");
const auth = (req, res, next) => {
  let token =
    req.header("x-access-token") ||
    req.header("authorization") ||
    req.headers["x-access-token"];
  if (!token) {
    return res.status(StatusCode.BAD_REQUEST).json({
      status: false,
      message: "Access denied, no token provided",
    });
  }

  if (typeof token === "string" && token.startsWith("Bearer ")) {
    token = token.slice(7).trim();
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
  } catch (error) {
    return res.status(StatusCode.BAD_REQUEST).json({
      status: false,
      message: "Something went wrong or invalid token",
      error: error.message,
    });
  }
  return next();
};
module.exports = auth;
