require("dotenv").config();
const express=require("express");
const cors=require("cors");
const mainRouter = require("./routes/index");
const authMiddleWare=require("./middleware")

const app=express();
app.use(express.json());
app.use(cors());

app.use("/api/v1",mainRouter)

//what ever request comes to /api/v goes to mainRouter.

//By usign Router we can maintain different files for different class of endpoints such that code is maintainable and not all endpoints are stuck inindex.js

app.listen(3000);