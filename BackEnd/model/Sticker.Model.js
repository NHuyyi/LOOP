const mongoose = require("mongoose");

const StickerSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true, minlenght: 2, maxlenght: 50 },
        imageUrl: { type: String, required: true, trim: true },
        packStikerId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "PackSticker",
            default: null
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Sticker", StickerSchema);