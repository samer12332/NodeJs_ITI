const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const usersRouter = require("./routes/usersRouter");
const postsRouter = require("./routes/postsRouter");

const app = express();

// app level middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// define routes
app.use("/users", usersRouter);
app.use("/posts", postsRouter);

// global error middleware
app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    res.status(statusCode).json({
        message: err.message || "Something went wrong",
        status: err.status || "error",
    });
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});
