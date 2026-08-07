const express = require("express");
const router = express.Router();
const { signup, login, completeOnboarding, getMe } = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.post("/onboard", authMiddleware, completeOnboarding);
router.get("/me", authMiddleware, getMe);

module.exports = router;
