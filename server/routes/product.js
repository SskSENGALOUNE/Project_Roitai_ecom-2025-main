const express = require("express");
const { create, list, remove } = require("../controllers/product");
const {
  listby,
  searchFilters,
  read,
  update,
  createimages,
  removeimage,
} = require("../controllers/product");
const { authCheck, adminCheck } = require("../middlewares/authCheck");
const router = express.Router();

// @ENDPOINT http://localhost:5001/api/product
router.post("/product", create);
router.get("/products/:count", list);
router.get("/product/:id", read);
router.put("/product/:id", update);
router.delete("/product/:id", remove);
router.post("/productby", listby);
router.post("/search/filters", searchFilters);

router.post("/images", authCheck, adminCheck, createimages);
router.delete("/removeimage", authCheck, adminCheck, removeimage);

module.exports = router;
