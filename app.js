if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

console.log(process.env.CLOUD_NAME);
console.log(process.env.CLOUD_API_KEY);
console.log(process.env.CLOUD_API_SECRET ? "SECRET LOADED" : "SECRET NOT LOADED");



const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const session = require("express-session");
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user");

const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");
}

main().catch((err) => console.log(err));

// =====================
// View Engine
// =====================
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.engine("ejs", ejsMate);

// =====================
// Middleware
// =====================
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.use(
    "/node_modules",
    express.static(path.join(__dirname, "node_modules"))
);

// =====================
// Session
// =====================
const sessionOptions = {
    secret: "mysupersecretstring",
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

app.use(session(sessionOptions));
app.use(flash());

// =====================
// Passport
// =====================
app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// =====================
// Flash Messages
// =====================
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.get("/demouser", async (req, res) => {
    let fakeUser = new User({
        email: "student2@gmail.com",
        username: "delta-student2"
    });

    let registeredUser = await User.register(fakeUser, "helloWorld");

    res.send(registeredUser);
});
// =====================
// Routes
// =====================
app.get("/", (req, res) => {
    res.send("Hi, I am root");
});

app.use("/", userRouter);
app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);

// =====================
// Error Handler
// =====================
app.use((err, req, res, next) => {
    console.log("==============");
    console.log(err);
    console.log("Name:", err.name);
    console.log("Message:", err.message);
    console.log("Field:", err.field);
    console.log("==============");
    res.status(500).send(err.message);
});
// =====================
// Server
// =====================
app.listen(8080, () => {
    console.log("Server is listening on port 8080");
});