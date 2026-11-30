import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import FadeIn from "../components/FadeIn";
import { NEWS } from "../assets/newsData";
import { asset } from "../lib/asset";
import "./Home.css";
import { usePageMeta } from "../lib/usePageMeta";

export default function Home() {
    usePageMeta(
        "Hiroo Robotics | 世界的なロボコンに挑戦する高校生チーム",
        "Hiroo Robotics (#32682) は、広尾学園の生徒で構成された FIRST Tech Challenge (FTC) 出場チームです。ロボットの設計・製作から広報・資金調達まで、生徒主体で世界大会を目指しています。"
    );
    return (
        <>
            <Header />
            <main>
                <div className="topMain EN">
                    <div className="heroBg" />
                    <div className="heroOverlay" />
                    <div className="heroContent">
                        <FadeIn delayMs={0}>
                            <h3 className="teamMotto JP">
                                <span className="EN">STEM</span>
                                教育から、未来を創る
                            </h3>
                        </FadeIn>
                        <FadeIn delayMs={300}>
                            <h1 className="teamName">
                                <span className="goldSpan">HIROO</span> ROBOTICS{" "}
                                <span className="teamNum">#32682</span>
                            </h1>
                        </FadeIn>
                    </div>
                    <FadeIn delayMs={700}>
                        <svg
                            fill="#FFFFFF"
                            width="32px"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            className="arrow"
                        >
                            <path d="M15.71,17.29a1,1,0,0,0-1.42,0L13,18.59V3a1,1,0,0,0-2,0V18.59l-1.29-1.3a1,1,0,0,0-1.42,1.42l3,3a1,1,0,0,0,1.42,0l3-3A1,1,0,0,0,15.71,17.29Z" />
                        </svg>
                    </FadeIn>
                </div>
                <div className="news">
                    <div className="newsTitleContainer">
                        <h2 className="newsTitle JP">お知らせ</h2>
                    </div>
                    {NEWS.slice(0, 3).map((item) => (
                        <div key={item.id} className="newsContainer">
                            <Link to={`/news/${item.id}`}>
                                <div className="newsColumn">
                                    <div className="columnDate JP">
                                        <p>{item.date}</p>
                                    </div>
                                    <div className="columnTitle JP">
                                        <p>{item.title}</p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                    <div className="newsMoreContainer">
                        <Link to="/news" className="newsMore JP">
                            お知らせ一覧 →
                        </Link>
                    </div>
                </div>
                <div className="intro">
                    <h1 className="introTitle EN">About Us</h1>
                    <h2 className="introSub EN">
                        HIROO ROBOTICS
                        <span className="introSub JP">について</span>
                    </h2>
                    <div className="layoutContainer1">
                        <div className="textContainer">
                            <h3 className="JP">
                                <span className="EN">Hiroo Robotics</span>
                                は、
                                <span className="EN">FIRST Tech Challenge</span>
                                というロボコンに出場することを目標とした高校生チームです。
                            </h3>
                            <p className="JP">
                                多方向の<span className="EN">STEM</span>
                                分野に興味と情熱を持った生徒が集まったこのチームが目指すのは、韓国大会で結果を残すことだけでなく、アメリカで行われるFTC本大会への日本チームの出場権の獲得、そして日本の子どもたちへの実用的な
                                <span className="EN">STEM</span>
                                教育です。
                            </p>
                            <div className="moreButtonContainer">
                                <Link to="/about-us" className="moreButton JP">
                                    詳細はこちら
                                </Link>
                            </div>
                        </div>
                        <div className="imageContainer">
                            <img src={asset("robotBuilding.webp")} alt="ロボットを組み立てるメンバー" />
                        </div>
                    </div>
                </div>

                <div className="aboutFtc">
                    <h1 className="ftcTitle EN">
                        FTC<span className="JP">とは</span>?
                    </h1>
                    <h2 className="ftcSub EN">What is FIRST Tech Challenge?</h2>
                    <div className="layoutContainer1">
                        <div className="imageContainer">
                            <img src={asset("koreaChampionship.jpg")} alt="Korea Robot Championship の FTC フィールド" />
                        </div>
                        <div className="textContainer">
                            <h3 className="JP">
                                <span className="EN">
                                    FIRST Tech Challenge (FTC)
                                </span>{" "}
                                は、アメリカの非営利団体{" "}
                                <span className="EN">
                                    FIRST (For Inspiration and Recognition of
                                    Science and Technology)
                                </span>
                                が主催する、中高生（12歳〜18歳、中学1年生〜高校3年生相当）を対象とした国際的なロボット競技会です。
                            </h3>
                            <p className="JP">
                                全世界から約9000チームが参加する世界最大規模のロボットコンテストです。
                            </p>
                            <div className="moreButtonContainer">
                                <Link to="/about-ftc" className="moreButton JP">
                                    詳細はこちら
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
