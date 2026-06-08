const cron = require("node-cron");

const Booking = require("../models/Booking");

const markOverdue = () => {
    cron.schedule("0 * * * *", async () => {
        const now = new Date();

        await Booking.updateMany(
            {
                status: "issued",

                endDate: {
                    $lt: now,
                },
            },
            {
                status: "overdue",
            },
        );

        console.log("Overdue check completed");
    });
};

module.exports = markOverdue;
