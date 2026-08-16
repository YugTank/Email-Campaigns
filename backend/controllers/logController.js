import Log from "../models/Log.js";

export const getLogs = async (req, res) => {
    try {
        const logs = await Log.find()
            .populate({
                path: "campaign",
                match: { user: req.user.id }
            })
            .populate("contact")
            .sort({ createdAt: -1 });

        const userLogs = logs.filter(log => log.campaign);

        res.json(userLogs);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};