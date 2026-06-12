const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const path = require("path");
const markOverdue = require("./cron/overdueCron");
dotenv.config();

connectDB();

const app = express();

// Start the overdue booking cron job
markOverdue();

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "https://asset-management-sandy.vercel.app",
        ],
        credentials: true,
    })
);

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/assets", require("./routes/assetRoutes"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));

app.get("/", (req, res) => {
    res.send("API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
