const express = require("express");
const router = express.Router();
const { getShopItems } = require("../controller/shop/getShopItems");
const { getStickerByPackId } = require("../controller/shop/getStickerbyPackId");
const { buySticker } = require("../controller/shop/buySticker");
const { createStickerPack } = require("../controller/shop/createSticker");
const { getStickerOwned } = require("../controller/shop/getStickerOwned")
const authorize = require("../middleware/authorize");
const Authorization = require("../middleware/Authorization");

router.get("/packs", Authorization, authorize("user", "admin"), getShopItems);
router.get("/packs/:packId/stickers", Authorization, authorize("user", "admin"), getStickerByPackId);
router.post("/create-pack", Authorization, authorize("admin"), createStickerPack);
router.post("/buy", Authorization, authorize("user", "admin"), buySticker);
router.get("/my-Sticker", Authorization, authorize("user"), getStickerOwned)

module.exports = router;