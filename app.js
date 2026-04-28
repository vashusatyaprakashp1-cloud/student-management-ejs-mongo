const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://localhost:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


const Student = require("./models/Student");

// show form
app.get("/", (req, res) => {
    res.render("form");
});

// add student
app.post("/add", async (req, res) => {
    await Student.create(req.body);
    res.redirect("/students");
});

// show all students
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.render("list", { students });
});

// delete student
app.get("/delete/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/students");
});

app.listen(3000, () => console.log("Server running"));