import { Link, useParams } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { NewsThumb } from "../components/NewsCard/NewsCard";
import { NEWS } from "../assets/newsData";
import NotFound from "./NotFound";
import { usePageMeta } from "../lib/usePageMeta";
import "./About.css";
import "./News.css";

export default function NewsArticle() {
    const { id } = useParams();
    const index = NEWS.findIndex((n) => n.id === id);
    const item = NEWS[index];

    if (!item) return <NotFound />;
    return <Article index={index} />;
}

function Article({ index }: { index: number }) {
    const item = NEWS[index];
    usePageMeta(`${item.title} | Hiroo Robotics`, item.summary);

    const newer = NEWS[index - 1];
    const older = NEWS[index + 1];

    return (
        <>
            <Header />
            <main className="articleMain">
                <article className="article">
                    <nav className="articleCrumbs">
                        <Link to="/news">お知らせ</Link>
                        <span aria-hidden="true">/</span>
                        <span>{item.category}</span>
                    </nav>

                    <div className="articleMeta">
                        <time>{item.date}</time>
                        <span className="newsCardCategory">{item.category}</span>
                    </div>
                    <h1 className="articleTitle">{item.title}</h1>
                    {item.highlight && <p className="newsCardHighlight">{item.highlight}</p>}

                    {item.image && (
                        <figure className="articleImage">
                            <NewsThumb item={item} />
                        </figure>
                    )}

                    <div className="articleBody">
                        {item.body.slice(0, item.points ? 2 : undefined).map((p, i) => (
                            <p key={i}>{p}</p>
                        ))}

                        {item.points && (
                            <ul className="articlePoints">
                                {item.points.map((pt) => (
                                    <li key={pt.heading}>
                                        <h3>{pt.heading}</h3>
                                        <p>{pt.text}</p>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {item.points &&
                            item.body.slice(2).map((p, i) => <p key={`after-${i}`}>{p}</p>)}

                        {item.link && (
                            <a
                                href={item.link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="newsLink"
                            >
                                {item.link.label}
                                <span aria-hidden="true">→</span>
                            </a>
                        )}
                    </div>

                    <nav className="articlePager">
                        {newer ? (
                            <Link to={`/news/${newer.id}`} className="articlePagerLink">
                                <span>← 次の記事</span>
                                {newer.title}
                            </Link>
                        ) : (
                            <span />
                        )}
                        {older ? (
                            <Link
                                to={`/news/${older.id}`}
                                className="articlePagerLink articlePagerLink--older"
                            >
                                <span>前の記事 →</span>
                                {older.title}
                            </Link>
                        ) : (
                            <span />
                        )}
                    </nav>

                    <div className="articleBack">
                        <Link to="/news" className="moreButton">
                            お知らせ一覧へ
                        </Link>
                    </div>
                </article>
            </main>
            <Footer />
        </>
    );
}
