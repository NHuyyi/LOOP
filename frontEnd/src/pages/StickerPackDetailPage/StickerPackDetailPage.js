import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import classNames from "classnames/bind";
import styles from "./StickerPackDetailPage.module.css";
import { getStickerByPackId } from "../../services/shop/getStickerByPackId";
import Loading from "../../component/Loading/Loading";

const cx = classNames.bind(styles);

function StickerPackDetailPage({ isAdmin = false }) {
    const { packId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    // Nhận thông tin pack truyền qua state khi click (nếu F5 thì vẫn hiện được danh sách sticker)
    const packInfo = location.state?.pack || null;

    const [stickers, setStickers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let isMounted = true;

        const fetchStickers = async () => {
            setLoading(true);
            setError("");
            const res = await getStickerByPackId(packId);
            if (!isMounted) return;
            if (res.success) {
                setStickers(res.stickers || []);
            } else {
                setError(res.message || "Không thể tải danh sách sticker");
            }
            setLoading(false);
        };

        if (packId) {
            fetchStickers();
        }

        return () => {
            isMounted = false;
        };
    }, [packId]);

    return (
        <div className={cx("page")}>
            <div className={cx("topBar")}>
                <button
                    type="button"
                    className={cx("backBtn")}
                    onClick={() => navigate(-1)}
                >
                    ← Quay lại
                </button>
                {isAdmin && <span className={cx("adminBadge")}>Chế độ Admin</span>}
            </div>

            {packInfo && (
                <div className={cx("packHeader")}>
                    <img
                        src={packInfo.coverImage}
                        alt={packInfo.name}
                        className={cx("cover")}
                    />
                    <div className={cx("packMeta")}>
                        <h1 className={cx("title")}>{packInfo.name}</h1>
                        <p className={cx("desc")}>
                            {packInfo.description || "Bộ sticker đặc biệt"}
                        </p>
                        <div className={cx("stats")}>
                            <span>{stickers.length} sticker</span>
                            <span>•</span>
                            <span>{packInfo.price?.toLocaleString() || 0} Ngân khố</span>
                        </div>
                    </div>
                </div>
            )}

            <h2 className={cx("sectionTitle")}>
                Danh sách Sticker ({stickers.length})
            </h2>

            {loading ? (
                <div className={cx("centerBox")}>
                    <Loading size="medium" text="Đang tải danh sách sticker..." />
                </div>
            ) : error ? (
                <p className={cx("errorText")}>{error}</p>
            ) : stickers.length === 0 ? (
                <p className={cx("emptyText")}>Bộ này chưa có sticker nào.</p>
            ) : (
                <div className={cx("grid")}>
                    {stickers.map((s) => (
                        <div key={s._id} className={cx("card")}>
                            <img
                                src={s.imageUrl}
                                alt={s.name}
                                className={cx("stickerImg")}
                            />
                            <span className={cx("stickerName")}>{s.name}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default StickerPackDetailPage;