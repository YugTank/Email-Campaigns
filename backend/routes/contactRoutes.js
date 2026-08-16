import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
    getContacts,
    createContact,
    updateContact,
    deleteContact
} from "../controllers/contactController.js";

const router = express.Router();

router.use(protect);

router.get("/", getContacts);
router.post("/", createContact);
router.put("/:id", updateContact);
router.delete("/:id", deleteContact);

export default router;