import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import FadeIn from "../components/FadeIn";
import NewsCard from "../components/NewsCard/NewsCard";
import { NEWS } from "../assets/newsData";
import "./About.css";
import "./News.css";
import { usePageMeta } from "../lib/usePageMeta";

export default function News() {
    usePageMeta(
        "お知らせ | Hiroo Robotics",
        "Hiroo Robotics の最新のお知らせ。大会結果やイベント出展、活動報告を掲載しています。"
    );

    return (
        <>
            <Header />
            <div className="newsBanner topBanner">
                <FadeIn delayMs={0}>
                    <h1 className="bannerTitle">NEWS</h1>
                </FadeIn>
                <FadeIn delayMs={300}>
                    <h2 className="bannerSub">お知らせ</h2>
                </FadeIn>
            </div>

            <div className="fullWidthContainer">
                <h3 className="heading">Latest News</h3>
                <h3 className="subHeading">最新のお知らせ</h3>
                <div className="newsList">
                    {NEWS.map((item) => (
                        <NewsCard key={item.id} item={item} />
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
}
