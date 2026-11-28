import { INTRO, INTRO_KEY } from "~/config/intro";

/**
 * Runs in <head> before the first paint and decides whether the intro plays,
 * so the white overlay is already there on frame one and the homepage never
 * flashes behind it. When it decides yes, it sets data-intro="active" on
 * <html>; the overlay's CSS keys off that, so with JavaScript off nothing is
 * ever shown.
 *
 * It skips the intro for anyone who should not be held up: reduced motion,
 * ?nointro, a saveData or 2g connection, crawlers and automation (so search
 * engines and Lighthouse always measure the real page), any page other than
 * the home page, and anyone who has already seen it this session.
 */
export const introHeadScript = INTRO.enabled
  ? `(function(){try{
var d=document.documentElement,q=location.search,nav=navigator,conn=nav.connection||{};
var home=${INTRO.onlyOnHome ? `(location.pathname==="/"||location.pathname==="")` : "true"};
var forced=/[?&]intro\\b/.test(q);
var skip=!home
||/[?&]nointro\\b/.test(q)
||window.matchMedia("(prefers-reduced-motion: reduce)").matches
||nav.webdriver
||/bot|crawl|spider|lighthouse|headless/i.test(nav.userAgent)
||conn.saveData||/(^|-)2g$/.test(conn.effectiveType||"");
if(!skip&&!forced){var f=${JSON.stringify(INTRO.frequency)},k=${JSON.stringify(INTRO_KEY)};
if(f==="session"){if(sessionStorage.getItem(k))skip=true;}
else if(f==="daily"){var t=Number(localStorage.getItem(k)||0);if(Date.now()-t<864e5)skip=true;}}
if(!skip)d.setAttribute("data-intro","active");
}catch(e){}})();`
  : "";
