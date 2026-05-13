const express = require("express");
const router = express.Router();

const eventController = require("../controllers/eventController");
const { ensureAdmin } = require("../middleware/authMiddleware");

router.get("/", eventController.getHome);

router.get("/admin/events", ensureAdmin, eventController.getAdminEvents);
router.post("/admin/events", ensureAdmin, eventController.createEvent);
router.get("/admin/events/:id/edit", ensureAdmin, eventController.getEditEvent);
router.put("/admin/events/:id", ensureAdmin, eventController.updateEvent);
router.delete("/admin/events/:id", ensureAdmin, eventController.deleteEvent);

module.exports = router;
