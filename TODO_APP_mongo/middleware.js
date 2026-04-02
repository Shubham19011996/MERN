const jwt = require("jsonwebtoken");
function authmiddleware(req, res, next) {
  const token = req.headers.token;
  const decode = jwt.verify(token, "shubham96");
  if (decode.userID) {
    req.userID = decode.userID;
    next();
  } else {
    res.status(403).json({ message: "the use does not exists" });
  }
}
module.exports = {
  authmiddleware: authmiddleware,
};
