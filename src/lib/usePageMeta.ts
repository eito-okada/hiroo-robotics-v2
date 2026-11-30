import { useEffect } from "react";

function setMeta(name: string, content: string | null) {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
    if (content === null) {
        el?.remove();
        return;
    }
    if (!el) {
        el = document.createElement("meta");
        el.name = name;
        document.head.appendChild(el);
    }
    el.content = content;
}

/** Sets the tab title, meta description and (optionally) noindex for the current page. */
export function usePageMeta(title: string, description: string, opts?: { noindex?: boolean }) {
    const noindex = opts?.noindex ?? false;
    useEffect(() => {
        document.title = title;
        setMeta("description", description);
        if (noindex) setMeta("robots", "noindex");
        return () => {
            if (noindex) setMeta("robots", null);
        };
    }, [title, description, noindex]);
}
