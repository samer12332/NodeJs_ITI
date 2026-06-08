require("dotenv").config();

const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
const mongoSanitize = require("@exortek/express-mongo-sanitize");
const { xss } = require("express-xss-sanitizer");
const hpp = require("hpp");

const connectDB = require("./config/db");

const usersRouter = require("./routes/usersRouter");
const postsRouter = require("./routes/postsRouter");
const donationsRouter = require("./routes/donationsRouter");

const globalErrorHandler = require("./middlewares/globalErrorHandler");

const app = express();

app.use(helmet());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    message: {
        message: "Too many requests from this IP, please try again later",
    },
});

app.use(limiter);

app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

app.use(mongoSanitize());
app.use(xss());
app.use(hpp());

connectDB();

// define routes
app.use("/users", usersRouter);
app.use("/posts", postsRouter);
app.use("/donations", donationsRouter);

// global error middleware
app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
