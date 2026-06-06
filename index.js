require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const cors = require("cors");

const connectDB = require("./config/db");

const usersRouter = require("./routes/usersRouter");
const postsRouter = require("./routes/postsRouter");
const globalErrorHandler = require("./middlewares/globalErrorHandler");

const app = express();

// app level middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

connectDB();

// define routes
app.use("/users", usersRouter);
app.use("/posts", postsRouter);

// global error middleware
app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
