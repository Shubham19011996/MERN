const express = require("express");
const jwt = require("jsonwebtoken");
const { authmiddleware } = require("./middleware");
const { userModel, todoModel } = require("./models");

let CURRENT_user_id = 1;
let CURRENT_todo_id = 1;
let USERS = [];
let TODOS = [];
const app = express();
app.use(express.json());
app.post("/signup", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const userExists = await userModel.findOne({
    username: username,
    password: password,
  });
  if (userExists) {
    res.status(403).json({ message: "user with this userId exists already" });
    return;
  }
  const newUser = await userModel.create({
    username: username,
    password: password,
  });
  res.status(201).json({
    message: "user with  created successfully",
    id: newUser._id,
  });
});
app.post("/signin", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const userExists = await userModel.findOne({
    username: username,
    password: password,
  });
  if (!userExists) {
    res.status(403).json({ message: "user does not exists" });
  }

  const token = jwt.sign({ userID: userExists.id }, "shubham96");
  res.status(200).json({ token });
});
app.get("/todos", authmiddleware, async (req, res) => {
  const user_id = req.userID;
  const todos = await todoModel.find({ user_id: user_id });
  res.json({ todos });
});
app.post("/todo", authmiddleware, async (req, res) => {
  const user_id = req.userID;
  const description = req.body.description;
  const title = req.body.title;
  // TODOS.push({
  //   id: CURRENT_todo_id++,
  //   title,
  //   description,
  //   user_id,
  // });
  todoModel.create({
    title,
    description,
    user_id,
  });
  res.status(200).json({ message: "todo created" });
});
app.delete("/todo/:todoId", authmiddleware, async (req, res) => {
  const user_id = req.userID;
  const todoId = req.params.todoId;

  const doesTodoExistsForTheUser = await todoModel.findOne({
    user_id: user_id,
    _id: todoId,
  });

  if (doesTodoExistsForTheUser) {
    await todoModel.deleteOne({ _id: todoId });
    res.status(200).json({ message: "todo deleted successfully" });
  } else {
    res.status(411).json({ message: "the todo does not exists for the user" });
  }
});
app.delete("/todos", authmiddleware, async (req, res) => {
  const user_id = req.userID;

  const result = await todoModel.deleteMany({ user_id: user_id });

  res.status(200).json({
    message: "All todos deleted successfully",
    deletedCount: result.deletedCount,
  });
});

app.listen(3000);
