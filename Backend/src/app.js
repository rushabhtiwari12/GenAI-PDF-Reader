const cookieParser = require("cookie-parser");
const express = require("express");
const authRouter = require("./routers/auth.route");
const cors = require("cors");
const interviewRouter = require("./routers/interview.route");
const app = express();


app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

module.exports = app