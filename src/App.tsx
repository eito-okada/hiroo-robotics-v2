import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Ftc from "./pages/Ftc";
import News from "./pages/News";
import NewsArticle from "./pages/NewsArticle";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { SITE_URL } from "./lib/site";

// Client-side navigation keeps the previous scroll position by default.
// Jump to the top on page change, or to the element named by the #hash.
function ScrollManager() {
    const { pathname, hash } = useLocation();
    useEffect(() => {
        if (hash) {
            const el = document.getElementById(decodeURIComponent(hash.slice(1)));
            if (el) {
                el.scrollIntoView();
                return;
            }
        }
        window.scrollTo(0, 0);
    }, [pathname, hash]);

    // Point search engines at the hiroo-robotics.com copy of this page
    useEffect(() => {
        let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!link) {
            link = document.createElement("link");
            link.rel = "canonical";
            document.head.appendChild(link);
        }
        link.href = SITE_URL + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));
    }, [pathname]);
    return null;
}

export default function App() {
    return (
        <>
            <ScrollManager />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about-us" element={<About />} />
                <Route path="/about-ftc" element={<Ftc />} />
                <Route path="/news" element={<News />} />
                <Route path="/news/:id" element={<NewsArticle />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}
