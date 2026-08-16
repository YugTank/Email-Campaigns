import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
    getCampaigns,
    createCampaign,
    updateCampaign,
    deleteCampaign
} from "../controllers/campaignController.js";

const router = express.Router();

router.use(protect);

router.get("/", getCampaigns);
router.post("/", createCampaign);
router.put("/:id", updateCampaign);
router.delete("/:id", deleteCampaign);

export default router;