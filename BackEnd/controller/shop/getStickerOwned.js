const UserStickerPackSchema = require("../../model/UserStickerPack.Model")

exports.getStickerOwned = async (req, res) => {
    try {

        const userID = req.user.id

        const Owned = (await UserStickerPackSchema.find({ userId: userID }).sort({ createAt: -1 }))
        return res.status(200).json({
            success: true,
            mypacks: Owned
        })
    } catch (err) {
        console.error("getStickerOwned error:", err);
        return res.status(500).json({
            success: false,
            message: "Lỗi server"
        })
    }
}