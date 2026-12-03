import { useEffect, useState } from "react";
import {
  Links,
  Meta,
  NavLink,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router";
import type { Route } from "./+types/root";
import { items, repository } from "./lib/catalog";
import styles from "./site.module.css";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    return () => document.documentElement.classList.remove("dark");
  }, [dark]);

  return (
    <>
      <header className={`${styles.header} border-b border-border bg-card`}>
        <div className={styles.headerInner}>
          <NavLink to="/" className="text-xl font-bold tracking-tight">
            gebcn
          </NavLink>
          <div className={styles.headerActions}>
            <button
              type="button"
              aria-pressed={dark}
              onClick={() => setDark((current) => !current)}
              className="rounded-md border border-border px-3 py-1.5 text-sm font-medium hover:bg-accent aria-pressed:bg-accent aria-pressed:text-accent-foreground"
            >
              ダークモード
            </button>
            <a
              href={repository}
              className="text-sm font-medium text-muted-foreground hover:text-primary"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </header>
      <div className={styles.shell}>
        <nav aria-label="ドキュメント" className={styles.sidebar}>
          <NavLink to="/" end className={navClass}>
            概要
          </NavLink>
          {items.map((item) => (
            <NavLink key={item.name} to={`/docs/${item.name}`} className={navClass}>
              {item.title}
            </NavLink>
          ))}
        </nav>
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
    </>
  );
}

function navClass({ isActive }: { isActive: boolean }) {
  return `rounded-md px-3 py-2 text-sm ${isActive ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const missing = isRouteErrorResponse(error) && error.status === 404;
  return (
    <main className={styles.errorPage}>
      <h1 className="text-2xl font-bold">
        {missing ? "ページが見つかりません" : "ページを表示できませんでした"}
      </h1>
      <NavLink to="/" className="text-sm underline">
        概要に戻る
      </NavLink>
    </main>
  );
}
