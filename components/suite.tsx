import type { ReactNode } from "react";
import Link from "next/link";
import {
  EXTENSION_STATS as stats,
  MARKETPLACE_URL,
  GITHUB_URL,
  JQ_MANUAL_URL,
  LAZY_URL,
  TRACE_URL,
} from "@/lib/site";

const links = [
  ["/vscode", "VS Code"],
  ["/jqtrace", "jqtrace"],
  ["/lazyjq", "lazyjq"],
  ["/playground", "Playground"],
  ["/docs", "Docs"],
] as const;

const resources = [
  [JQ_MANUAL_URL, "jq manual"],
  [GITHUB_URL + "/blob/main/CHANGELOG.md", "Changelog"],
  [GITHUB_URL + "/issues", "Report an issue"],
] as const;

export function Suite({
  page,
  children,
}: {
  page?: "home" | "vscode" | "jqtrace" | "playground" | "lazyjq" | "docs";
  children: ReactNode;
}) {
  const [name, repo] =
    page === "vscode" || page === "docs"
      ? ["jq Playground", GITHUB_URL]
      : page === "lazyjq"
        ? ["lazyjq", LAZY_URL]
        : ["jqtrace", TRACE_URL];
  const brand = (
    <Link className="brand" href="/">
      <svg aria-hidden="true">
        <use href="#paths" />
      </svg>
      jq Playground
    </Link>
  );
  const star = (
    <a className="star" href={repo}>
      <svg aria-hidden="true">
        <use href="#star" />
      </svg>
      Star {name}
    </a>
  );
  const menu = (
    <div className="menu">
      {links.map(([href, label]) => (
        <a
          key={href}
          href={href}
          aria-current={href === "/" + page ? "page" : undefined}
        >
          {label}
        </a>
      ))}
    </div>
  );
  return (
    <>
      <div className="jq-launch">
        <svg
          className="sprites"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <symbol id="paths" viewBox="0 0 36 36">
            <path
              d="M6 8h4c8 0 8 20 16 20h4M6 28h4c8 0 8-20 16-20h4"
              stroke="currentColor"
              strokeWidth="3.5"
              fill="none"
            />
            <g fill="currentColor">
              <circle cx="5" cy="8" r="4" />
              <circle cx="5" cy="28" r="4" />
              <circle cx="31" cy="8" r="4" />
              <circle cx="31" cy="28" r="4" />
            </g>
          </symbol>
          <symbol id="star" viewBox="0 0 24 24">
            <path
              d="m12 2 3 6.5 7 1-5 5 1 7-6-3.3-6 3.3 1-7-5-5 7-1Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </symbol>
        </svg>
        <header>
          <nav aria-label="Suite">
            {brand}
            {menu}
            {star}
          </nav>
        </header>
      </div>
      <main className="suite-main">{children}</main>
      <div className="jq-launch">
        <footer>
          {brand}
          {menu}
          {star}
          <div className="credits">
            <p>
              Open source, by David Nussio at{" "}
              <a href="https://dambox.ch">dambox Sagl</a>. Also from dambox:{" "}
              <a href="https://bizcard.ch">bizCARD</a>, digital business cards
              for companies.
            </p>
            <ul>
              {resources.map(([href, label]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </div>
    </>
  );
}

export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="jq-launch">
      <div className="intro">
        <svg
          className="streams"
          viewBox="0 0 1440 380"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <g id="threads" stroke="currentColor" fill="none">
              <path opacity=".31" d="M-20 60 C180 60 108 337 305 337 H480" />
              <path opacity=".31" d="M-20 71 C180 71 108 330 305 330 H480" />
              <path opacity=".31" d="M-20 82 C180 82 108 323 305 323 H480" />
              <path opacity=".31" d="M-20 93 C180 93 108 316 305 316 H480" />
              <path opacity=".31" d="M-20 104 C180 104 108 309 305 309 H480" />
              <path opacity=".31" d="M-20 115 C180 115 108 302 305 302 H480" />
              <path opacity=".95" d="M-20 126 C180 126 108 295 305 295 H480" />
              <path opacity=".31" d="M-20 137 C180 137 108 288 305 288 H480" />
              <path opacity=".31" d="M-20 148 C180 148 108 281 305 281 H480" />
              <path opacity=".31" d="M-20 159 C180 159 108 274 305 274 H480" />
              <path opacity=".31" d="M-20 170 C180 170 108 267 305 267 H480" />
              <path opacity=".31" d="M-20 181 C180 181 108 260 305 260 H480" />
              <path opacity=".31" d="M-20 192 C180 192 108 253 305 253 H480" />
              <path opacity=".31" d="M-20 203 C180 203 108 246 305 246 H480" />
              <g fill="currentColor">
                <circle cx="305" cy="295" r="4" />
                <circle cx="254" cy="331" r="2.5" />
                <circle cx="99" cy="147" r="3" />
              </g>
            </g>
          </defs>
          <use href="#threads" />
          <use href="#threads" transform="translate(1440 0) scale(-1 1)" />
        </svg>
        <div className="eyebrow">
          <span />
          {label}
        </div>
        <h1>{title}</h1>
        {children}
      </div>
    </div>
  );
}

export function MarketplaceProof() {
  return (
    <a className="proof" href={MARKETPLACE_URL + "#review-details"}>
      <span>VS Code Marketplace since {stats.since}</span>
      <span>
        <b>{stats.installs}</b> installs
      </span>
      <span>
        <b>★ {stats.ratingValue}/5</b> from {stats.ratingCount} ratings
      </span>
    </a>
  );
}
