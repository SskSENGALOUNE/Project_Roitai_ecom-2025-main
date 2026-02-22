const express = require("express");
const { authCheck } = require("../middlewares/authCheck");
// import ชื่อฟังก์ชันให้ตรงกับที่ export
const {
  getOrderAdmin,
  changeOrderStatus,
} = require("../controllers/admin");
const router = express.Router();

// ใช้ PUT หรือ PATCH ก็ได้ — ตัวอย่างใช้ PUT
router.put("/admin/order-status", authCheck, changeOrderStatus);
router.get("/admin/orders", authCheck, getOrderAdmin);

module.exports = router;
