import { useEffect } from "react";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import FadeIn from "../components/FadeIn";
import NewsCard from "../components/NewsCard/NewsCard";
import { NEWS } from "../assets/newsData";
import "./About.css";
import "./News.css";

export default function News() {
    useEffect(() => {
        document.title = "お知らせ | Hiroo Robotics";
    }, []);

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
