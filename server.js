const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/attendanceDB";
mongoose.connect(MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Failed to connect to MongoDB:", err));
// Schema
const User = mongoose.model("User", {
    username: String,
    password: String,
    role: String
});

const Attendance = mongoose.model("Attendance", {
    date: String,
    subject: String,
    students: Array
});

// ✅ Register
app.post("/register", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send("User Registered");
});

// ✅ Login
app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if(user){
        res.json({ success: true, role: user.role });
    } else {
        res.json({ success: false });
    }
});

// ✅ Save Attendance
app.post("/attendance", async (req, res) => {
    const data = new Attendance(req.body);
    await data.save();
    res.send("Attendance Saved");
});

// ✅ Get Attendance
app.get("/attendance", async (req, res) => {
    const data = await Attendance.find();
    res.json(data);
});

const PORT = process.env.PORT || 5050;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));