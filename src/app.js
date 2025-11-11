import express from "express";
import dotenv from "dotenv";
import categoriesRouter from './routes/categories.js';
import homeRouter from './routes/home.js';
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import protectedRoutes from "./routes/protectedRoutes.js";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/categories', categoriesRouter);
app.use('/api/home', homeRouter);

app.use(cors());
app.use("/api/auth", authRoutes);
app.use("/api/protected", protectedRoutes);


app.get('/', (req, res) => {
    res.send("Trip Management API is running...");
});

// Error handler middleware
app.use((err, req, res, next) => {
    console.error('ERROR', err.message);
    console.error(err.stack);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
