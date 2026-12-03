import { useState } from "react";
import { data } from "react-router";
import { z } from "zod";
import type { Route } from "./+types/item";
import { installCommand, items, repository } from "../lib/catalog";
import { descriptions, InputPreview, ShakePreview, ThemePreview } from "../lib/examples";
import styles from "../site.module.css";

const itemName = z.string().min(1);

export function loader({ params }: Route.LoaderArgs) {
  const name = itemName.safeParse(params.name);
  const item = name.success && items.find((candidate) => candidate.name === name.data);
  if (!item) throw data(null, { status: 404 });
  return { name: item.name, title: item.title, description: item.description };
}

export function meta({ data: item }: Route.MetaArgs) {
  return [{ title: item ? `${item.title} | gebcn` : "ページが見つかりません | gebcn" }];
}

const examples: Record<string, { Preview: React.ComponentType; usage: string; note: string }> = {
  "geb-theme": {
    Preview: ThemePreview,
    note: "Tailwind CSS v4 と CSS 変数を有効にした shadcn/ui プロジェクト向けです。CLI が更新したグローバル CSS の :root と .dark で配色を調整できます。",
    usage:
      '<div className="rounded-lg bg-card p-4 text-card-foreground">\n  テーマに追従するカード\n</div>',
  },
  "shake-field": {
    Preview: ShakePreview,
    note: "base-vega プロジェクトで使えます。エラー状態に切り替わったときに一度揺れます。「動きを減らす」設定が有効な場合はエラー表示だけが出ます。",
    usage:
      '<Field data-invalid={invalid}>\n  <FieldLabel htmlFor="name">名前</FieldLabel>\n  <Input id="name" aria-invalid={invalid}\n    aria-describedby={invalid ? "name-error" : undefined} />\n  {invalid && <FieldError id="name-error">入力してください。</FieldError>}\n</Field>',
  },
  input: {
    Preview: InputPreview,
    note: "Tailwind CSS v4 の shadcn/ui プロジェクトで使えます。Input は標準の input 属性を受け取り、className でスタイルを調整できます。",
    usage:
      'import { Input } from "@/components/ui/input"\n\n<label htmlFor="name">名前</label>\n<Input id="name" placeholder="名前を入力" />',
  },
};

export default function Item({ loaderData }: Route.ComponentProps) {
  const { name, title, description } = loaderData;
  const example = examples[name];
  const Preview = example?.Preview;

  return (
    <article className={styles.page}>
      <div className={styles.intro}>
        <h1 className="text-4xl font-bold tracking-tight text-primary">{title}</h1>
        <p className="leading-relaxed text-muted-foreground">{descriptions[name] ?? description}</p>
      </div>
      {Preview && (
        <section className={styles.section}>
          <h2 className="text-lg font-bold">プレビュー</h2>
          <div className="rounded-lg border border-border bg-card text-card-foreground shadow-xs">
            <Preview />
          </div>
        </section>
      )}
      <section className={styles.section}>
        <h2 className="text-lg font-bold">インストール</h2>
        <InstallCommand key={name} command={installCommand(name)} />
        {example && <p className="text-sm leading-relaxed text-muted-foreground">{example.note}</p>}
      </section>
      {example && (
        <section className={styles.section}>
          <h2 className="text-lg font-bold">使用例</h2>
          <pre className={`${styles.code} rounded-lg border border-border bg-muted p-4 text-sm`}>
            <code>{example.usage}</code>
          </pre>
        </section>
      )}
      <a
        className="w-fit text-sm underline underline-offset-4"
        href={
          name === "input"
            ? `${repository}/blob/HEAD/registry/ui/input.tsx`
            : `${repository}/blob/HEAD/registry.json`
        }
      >
        配布元を GitHub で見る ↗
      </a>
    </article>
  );
}

function InstallCommand({ command }: { command: string }) {
  const [status, setStatus] = useState("");
  return (
    <>
      <div className={`${styles.command} rounded-lg border border-border bg-muted`}>
        <pre className={`${styles.code} text-sm`}>
          <code>{command}</code>
        </pre>
        <button
          type="button"
          className="rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium hover:bg-accent"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(command);
              setStatus("コピーしました");
            } catch {
              setStatus("コピーできませんでした。コマンドを選択してコピーしてください。");
            }
          }}
        >
          コピー
        </button>
      </div>
      <span role="status" className="text-sm text-muted-foreground">
        {status}
      </span>
    </>
  );
}
