import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let users = [
    { name: "Alice", email: "alice@example.com" },
  { name: "Bob", email: "bob@example.com" }
];
app.post("/api/addUser", (req, res) => {
  const user = req.body;
  users.push(user);
  res.json({ message: "User added successfully", user });
});

app.get("/api/user", (req, res) => {
  res.json(users);
});

app.get("/api/message", (req, res) => {
    res.json({ message: "Hello from frontend!"});
});

app.listen(3000, () =>{
    console.log(" Server running at http://localhost:3000");
});

