import { useState } from "react";
import { data } from "react-router";
import { z } from "zod";
import { Button } from "../../registry/ui/button";
import type { Route } from "./+types/item";
import { installCommand, items, repository } from "../lib/catalog";
import {
  descriptions,
  ButtonPreview,
  EditablePreview,
  InputPreview,
  SelectPreview,
  ShakePreview,
  SwitchPreview,
  TextareaPreview,
  ThemePreview,
} from "../lib/examples";
import styles from "../site.module.css";

const itemName = z.string().min(1);

export function loader({ params }: Route.LoaderArgs) {
  const name = itemName.safeParse(params.name);
  const item = name.success && items.find((candidate) => candidate.name === name.data);
  if (!item) throw data(null, { status: 404 });
  return {
    name: item.name,
    title: item.title,
    description: item.description,
    source: "files" in item ? item.files?.[0]?.path : undefined,
  };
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
  button: {
    Preview: ButtonPreview,
    note: "variant で外観、size で大きさを指定します。",
    usage: `import { Button } from "@/components/ui/button"

<Button variant="outline" size="sm">保存</Button>`,
  },
  textarea: {
    Preview: TextareaPreview,
    note: "Textarea は標準の textarea 属性を受け取ります。",
    usage: `import { Textarea } from "@/components/ui/textarea"

<label htmlFor="memo">メモ</label>
<Textarea id="memo" placeholder="メモを入力" />`,
  },
  select: {
    Preview: SelectPreview,
    note: "items に値とラベルを渡し、SelectItem の value に対応する値を指定します。",
    usage: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Select items={[{ value: "apple", label: "りんご" }]}>
  <SelectTrigger aria-label="果物">
    <SelectValue placeholder="果物を選択" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">りんご</SelectItem>
  </SelectContent>
</Select>`,
  },
  editable: {
    Preview: EditablePreview,
    note: "最初の子要素に Input または Textarea を置きます。値とラベルは Editable に指定します。EditableIndicator を続けて置くと、欄外に操作ボタンが表示されます。",
    usage: `import { Editable, EditableIndicator } from "@/components/ui/editable"
import { Input } from "@/components/ui/input"

<Editable label="名前" defaultValue="山田">
  <Input />
  <EditableIndicator />
</Editable>`,
  },
  switch: {
    Preview: SwitchPreview,
    note: "defaultChecked で初期状態を指定します。",
    usage: `import { Switch } from "@/components/ui/switch"

<label htmlFor="notifications">通知</label>
<Switch id="notifications" defaultChecked />`,
  },
};

export default function Item({ loaderData }: Route.ComponentProps) {
  const { name, title, description, source } = loaderData;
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
            <Preview key={name} />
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
        href={`${repository}/blob/HEAD/${source ?? "registry.json"}`}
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
        <Button
          type="button"
          variant="outline"
          size="sm"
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
        </Button>
      </div>
      <span role="status" className="text-sm text-muted-foreground">
        {status}
      </span>
    </>
  );
}
