import { Link } from "react-router-dom";
import type { NewsItem } from "../../assets/newsData";
import { asset } from "../../lib/asset";
import "./NewsCard.css";

interface NewsCardProps {
    item: NewsItem;
    /** "row": thumbnail beside text (news list). "card": thumbnail on top (grids). */
    layout?: "row" | "card";
}

export function NewsThumb({ item }: { item: NewsItem }) {
    if (item.image) {
        return (
            <img
                src={asset(item.image.src)}
                alt={item.image.alt}
                loading="lazy"
                style={{ objectPosition: item.image.position ?? "center" }}
            />
        );
    }
    // No photo yet: a branded tile instead of a stock image
    return (
        <div className="newsThumbFallback" aria-hidden="true">
            <img src={asset("logo.png")} alt="" />
            <span>{item.category}</span>
        </div>
    );
}

export default function NewsCard({ item, layout = "row" }: NewsCardProps) {
    return (
        <Link to={`/news/${item.id}`} className={`newsCard newsCard--${layout}`}>
            <div className="newsCardThumb">
                <NewsThumb item={item} />
            </div>
            <div className="newsCardBody">
                <div className="newsCardMeta">
                    <time>{item.date}</time>
                    <span className="newsCardCategory">{item.category}</span>
                </div>
                <h4 className="newsCardTitle">{item.title}</h4>
                {item.highlight && <p className="newsCardHighlight">{item.highlight}</p>}
                <p className="newsCardSummary">{item.summary}</p>
            </div>
        </Link>
    );
}
