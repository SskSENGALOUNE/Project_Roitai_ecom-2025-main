const express = require("express");

const {
  listUsers,
  changStatus,
  changRole,
  userCart,
  getUserCart,
  emptyCart,
  saveAddress,
  saveOrder,
  getOrder,
} = require("../controllers/user");
const { authCheck, adminCheck } = require("../middlewares/authCheck");
const router = express.Router();

router.get("/users", authCheck, adminCheck, listUsers);

router.post("/change-status", authCheck, adminCheck, changStatus);
router.post("/change-role", authCheck, adminCheck, changRole);

router.post("/user/cart", authCheck, userCart);
router.get("/user/cart", authCheck, getUserCart);
router.delete("/user/cart", authCheck, emptyCart);

router.post("/user/address", authCheck, saveAddress);

router.post("/user/order", authCheck, saveOrder);
router.get("/user/order", authCheck, getOrder);

module.exports = router;
