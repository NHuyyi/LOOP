import React, { useEffect, useState } from "react";
import classNames from "classnames/bind";
import styles from "./StickerManagement.module.css";
import StickerUploadForm from "../../component/Stickers/StickerUploadForm/StickerUploadForm";
import { getShopItems } from "../../services/shop/getShopItems";
import { useNavigate } from "react-router-dom";

const cx = classNames.bind(styles);

function StickerManagement() {
    const [packs, setPacks] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const fetchPacks = async () => {
        setLoading(true);
        const res = await getShopItems();
        if (res.success) {
            setPacks(res.packs || []);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchPacks();
    }, []);

    const handleCreated = (newPack) => {
        setPacks((prev) => [newPack, ...prev]);
    };

    return (
        <div className={cx("page")}>
            <h1 className={cx("heading")}>Quản lý Bộ Sticker</h1>

            <StickerUploadForm onCreated={handleCreated} />

            <div>
                <h2 className={cx("subHeading")}>
                    Danh sách Bộ Sticker hiện có ({packs.length})
                </h2>

                {loading ? (
                    <p>Đang tải...</p>
                ) : packs.length === 0 ? (
                    <p>Chưa có bộ sticker nào trong cửa hàng.</p>
                ) : (
                    <div className={cx("grid")}>
                        {packs.map((pack) => (
                            <div key={pack._id} className={cx("card")} onClick={() => navigate(`/admin/stickers/${pack._id}`, { state: { pack } })}>
                                <img src={pack.coverImage} alt={pack.name} className={cx("image")} />
                                <h4 className={cx("name")}>{pack.name}</h4>
                                <p className={cx("desc")}>
                                    {pack.stickers?.length || 0} tấm • {pack.description || "Không có mô tả"}
                                </p>
                                <div className={cx("price")}>{pack.price} Ngân khố</div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default StickerManagement;