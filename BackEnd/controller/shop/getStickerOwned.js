const UserStickerPackSchema = require("../../model/UserStickerPack.Model")

exports.getStickerOwned = async (req, res) => {
    try {

        const userID = req.user.id

        const Owned = (await UserStickerPackSchema.find({ userId: userID }).populate("packStickerId", "name coverImage isActive").sort({ createAt: -1 }).lean())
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