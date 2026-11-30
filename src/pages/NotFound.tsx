import { Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import "./NotFound.css";
import { usePageMeta } from "../lib/usePageMeta";

export default function NotFound() {
    usePageMeta(
        "ページが見つかりません | Hiroo Robotics",
        "お探しのページは見つかりませんでした。",
        { noindex: true }
    );

    return (
        <>
            <Header />
            <main className="notFoundMain">
                <div className="notFoundBg" />
                <div className="notFoundOverlay" />
                <div className="notFoundContent">
                    <p className="notFoundLabel EN">404 — PAGE NOT FOUND</p>

                    <h1 className="notFoundTitle JP">
                        ページが<span className="EN">見つかりません</span>
                    </h1>

                    <p className="notFoundBody JP">
                        ロボットが迷子になってしまったようです。
                        <br />
                        お探しのページは移動または削除された可能性があります。
                        <br />
                        URLをご確認のうえ、ホームからお探しください。
                    </p>

                    <Link to="/" className="notFoundBack JP">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                        >
                            <path
                                d="M19 12H5M5 12L12 19M5 12L12 5"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                        ホームに戻る
                    </Link>
                </div>
            </main>
            <Footer />
        </>
    );
}
