const express = require("express");
const router = express.Router();
const {
  applyLeave, getMyLeaves, getAllLeaves, updateLeaveStatus, deleteLeave
} = require("../controllers/leaveController");
const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.post("/apply", protect, authorize("employee"), applyLeave);
router.get("/my", protect, authorize("employee"), getMyLeaves);
router.get("/all", protect, authorize("admin", "manager"), getAllLeaves);
router.put("/:id/status", protect, authorize("admin", "manager"), updateLeaveStatus);
router.delete("/:id", protect, authorize("admin"), deleteLeave);

module.exports = router;