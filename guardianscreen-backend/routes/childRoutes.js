const express = require("express");
const { addChild, getChildren, updateChild, deleteChild } = require("../controllers/childController");
const { protect } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/", protect, addChild);
router.get("/", protect, getChildren);
router.put("/:id", protect, updateChild);
router.delete("/:id", protect, deleteChild);

module.exports = router;
