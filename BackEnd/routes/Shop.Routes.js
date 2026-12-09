const express = require("express");
const router = express.Router();
const { getShopItems } = require("../controller/shop/getShopItems");
const { buySticker } = require("../controller/shop/buySticker");
const { createStickerPack } = require("../controller/shop/createSticker");
const authorize = require("../middleware/authorize");
const Authorization = require("../middleware/Authorization");

router.get("/packs", Authorization, authorize("user", "admin"), getShopItems);
router.post("/create-pack", Authorization, authorize("admin"), createStickerPack);
router.post("/buy", Authorization, authorize("user", "admin"), buySticker);

module.exports = router;