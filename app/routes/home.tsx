import { Link } from "react-router";
import { items } from "../lib/catalog";
import styles from "../site.module.css";
import { descriptions } from "../lib/examples";

export function meta() {
  return [{ title: "gebcn | shadcn/ui レジストリ" }];
}

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <h1 className="text-5xl font-bold tracking-tight text-primary">gebcn</h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          shadcn/ui
          のプロジェクトに、テーマやコンポーネントを一つずつ追加できる個人用レジストリです。
        </p>
      </section>
      <section className={styles.section} aria-labelledby="catalog">
        <h2 id="catalog" className="text-lg font-bold">
          アイテム
        </h2>
        <ul className={styles.cards}>
          {items.map((item) => (
            <li key={item.name}>
              <Link
                to={`/docs/${item.name}`}
                className={`${styles.card} rounded-lg border border-border bg-card text-card-foreground shadow-xs hover:border-ring`}
              >
                <span className="font-bold">{item.title}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">
                  {descriptions[item.name] ?? item.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
