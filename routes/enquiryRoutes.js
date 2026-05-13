const express = require("express");
const router = express.Router();

const enquiryController = require("../controllers/enquiryController");
const { ensureAdmin } = require("../middleware/authMiddleware");

router.get("/contact", enquiryController.getContact);
router.post("/contact", enquiryController.createEnquiry);
router.put("/contact/:id", ensureAdmin, enquiryController.updateEnquiryStatus);
router.delete("/contact/:id", ensureAdmin, enquiryController.deleteEnquiry);

module.exports = router;
