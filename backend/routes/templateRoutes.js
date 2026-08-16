import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    getTemplates,
    createTemplate,
    updateTemplate,
    deleteTemplate
} from "../controllers/templateController.js";

const router = express.Router();

router.use(protect);

router.get("/", getTemplates);
router.post("/", createTemplate);
router.put("/:id", updateTemplate);
router.delete("/:id", deleteTemplate);

export default router;