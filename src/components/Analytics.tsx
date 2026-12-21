"use client";

// Visit and click counting with GoatCounter (https://www.goatcounter.com): no cookies, so no consent banner.
//
// Page views: counted on first load and on every client-side route change (the site is a static export,
// so Next's <Link> navigation never reloads count.js on its own).
//
// Clicks: one delegated listener, so components don't need tracking code. A click on any element with
// data-track="name" counts as that name; any other link is named from its href (cv-pdf, github, linkedin,
// email, showreel, or out/<host><path>). The page area is added from the nearest nav, footer or element
// with an id, or from data-track-area, so the dashboard shows e.g. "click/cv-pdf@hero" and "click/cv-pdf@contact"
// (on other pages the page comes first: "click/linkedin@showreel:nav").
// Visit agolho.github.io/#toggle-goatcounter once in your own browser to stop counting your own visits.
// Same-page anchors (#work) are left out except when they carry data-track.

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** GoatCounter site code: the "agolho" in agolho.goatcounter.com. Empty turns tracking off. */
export const GOATCOUNTER_CODE = "agolho";

type GoatCounter = {
    count?: (vars: { path: string; title?: string; event?: boolean }) => void;
    no_onload?: boolean;
};

declare global {
    interface Window {
        goatcounter?: GoatCounter;
    }
}

const SCRIPT_ID = "goatcounter-js";
const pending: Array<{ path: string; title?: string; event?: boolean }> = [];

function send(vars: { path: string; title?: string; event?: boolean }) {
    const gc = window.goatcounter;
    if (gc?.count) gc.count(vars);
    else pending.push(vars); // script still loading (or blocked): sent once it loads
}

function loadScript() {
    if (document.getElementById(SCRIPT_ID)) return;
    // no_onload: we count page views ourselves so client-side navigation is counted too.
    window.goatcounter = { ...(window.goatcounter ?? {}), no_onload: true };
    const s = document.createElement("script");
    s.id = SCRIPT_ID;
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
    s.dataset.goatcounterSettings = JSON.stringify({ no_onload: true });
    s.onload = () => {
        while (pending.length) send(pending.shift()!);
    };
    document.head.appendChild(s);
}

/** Count a named event, such as trackEvent("recall-lab-play", "hero"). */
export function trackEvent(name: string, area?: string) {
    if (!GOATCOUNTER_CODE || typeof window === "undefined") return;
    const path = `click/${name}${area ? `@${area}` : ""}`;
    send({ path, title: path, event: true });
}

/** Name a link from where it goes. Returns null for same-page anchors, which aren't worth counting. */
export function nameForHref(href: string): string | null {
    let url: URL;
    try {
        url = new URL(href, window.location.href);
    } catch {
        return null;
    }
    if (url.protocol === "mailto:") return "email";
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;

    if (url.origin === window.location.origin) {
        const p = url.pathname.replace(/\/+$/, "") || "/";
        if (p.endsWith(".pdf")) return p.includes("resume") ? "cv-pdf" : `file${p}`;
        if (p === "/showreel") return "showreel";
        if (p === "/") return "home";
        const here = window.location.pathname.replace(/\/+$/, "") || "/";
        if (p === here) return null; // same page, hash only
        return `page${p}`;
    }

    const host = url.hostname.replace(/^www\./, "");
    const path = url.pathname.replace(/\/+$/, "");
    if (host === "github.com") {
        // github.com/agolho -> "github"; github.com/agolho/recall-lab -> "github/recall-lab"
        const parts = path.split("/").filter(Boolean);
        return parts.length <= 1 ? "github" : `github/${parts[1]}`;
    }
    if (host === "linkedin.com") return "linkedin";
    if (host === "youtube.com" || host === "youtu.be") return "youtube";
    return `out/${host}${path}`;
}

/** Where on the site a click happened: "hero", "contact", "nav"; on other pages prefixed, as "showreel:nav". */
function areaOf(el: Element): string | undefined {
    const spot = spotOf(el);
    const page = window.location.pathname.replace(/^\/+|\/+$/g, "");
    if (!page) return spot;
    return spot ? `${page}:${spot}` : page;
}

function spotOf(el: Element): string | undefined {
    const tagged = el.closest("[data-track-area]");
    if (tagged) return tagged.getAttribute("data-track-area") ?? undefined;
    if (el.closest("nav")) return "nav";
    if (el.closest("footer")) return "footer";
    const withId = el.closest("section[id], article[id], header[id], [role=dialog][id]");
    if (!withId) return undefined;
    return withId.id === "top" ? "hero" : withId.id;
}

export default function Analytics() {
    const pathname = usePathname();

    useEffect(() => {
        if (!GOATCOUNTER_CODE) return;
        loadScript();

        const onClick = (e: MouseEvent) => {
            if (!(e.target instanceof Element)) return;
            const el = e.target.closest("[data-track], a[href]");
            if (!el) return;
            const name = el.getAttribute("data-track") ?? nameForHref(el.getAttribute("href") ?? "");
            if (name) trackEvent(name, areaOf(el));
        };
        // Middle-click opens links in a new tab without a "click" event.
        const onAux = (e: MouseEvent) => {
            if (e.button === 1) onClick(e);
        };
        document.addEventListener("click", onClick, { capture: true });
        document.addEventListener("auxclick", onAux, { capture: true });
        return () => {
            document.removeEventListener("click", onClick, { capture: true });
            document.removeEventListener("auxclick", onAux, { capture: true });
        };
    }, []);

    useEffect(() => {
        if (!GOATCOUNTER_CODE) return;
        send({ path: pathname, title: document.title });
    }, [pathname]);

    return null;
}
