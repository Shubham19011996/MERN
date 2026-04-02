const { default: mongoose } = require("mongoose");
const mongo = require("mongoose");

mongo.connect(
  "mongodb://root:rootpasswd@127.0.0.1:27017/wmio?directConnection=true&ssl=false&authSource=admin&readPreference=primary",
);
const userSchema = new mongo.Schema({
  username: String,
  password: String,
});
const todoSchema = new mongo.Schema({
  title: String,
  description: String,
  user_id: mongo.Types.ObjectId,
});
const userModel = mongo.model("todousers", userSchema);
const todoModel = mongo.model("todos", todoSchema);

module.exports = {
  userModel: userModel,
  todoModel: todoModel,
};
