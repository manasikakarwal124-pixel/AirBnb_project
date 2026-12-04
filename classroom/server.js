const express = require("express");
const app = express();

const session = require("express-session");
const flash = require("connect-flash");

const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: true,
};

app.use(session(sessionOptions));
app.use(flash());

// Make flash messages available in every request
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

// Register Route
app.get("/register", (req, res) => {

    let { name = "Anonymous" } = req.query;

    req.session.name = name;

    req.flash("success", "User Registered Successfully!");

    res.redirect("/hello");
});

// Hello Route
app.get("/hello", (req, res) => {

    res.send(`
        <h2>Hello, ${req.session.name}</h2>

        <h3>Success Message:</h3>
        <p>${res.locals.success}</p>

        <h3>Error Message:</h3>
        <p>${res.locals.error}</p>
    `);

});

// Home Route
app.get("/", (req, res) => {
    res.send("Home Page");
});

// Start Server
app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});