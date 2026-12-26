# gebcn

私の好みにカスタムしたコンポーネントやshadcn/ui互換のテーマ CSS を、shadcn/ui CLI で配布する個人用の GitHub レジストリ

## Geb Theme

**Geb Theme は、淡いアンバーと濃紺を組み合わせた shadcn/ui テーマです。**
ライトとダークに対応し、英字には Ubuntu、日本語には Noto Sans JP を使います。フォントは Google Fonts から読み込みます。

**Tailwind CSS v4 と CSS 変数を使う shadcn/ui プロジェクトで、次のコマンドを実行します。**

```sh
bunx shadcn@latest add geb-algebra/gebcn/geb-theme
```

**CLI は、導入先の `components.json` の `tailwind.css` が指す CSS にテーマを反映します。**
導入後は、その CSS の `:root`、`.dark`、テーマ変数を編集して調整できます。

## Shake Field

**`base-vega` のプロジェクトで、公式の Field を導入し、エラー時の横揺れを追加できます。**
エラー状態に切り替わったときに入力欄が一度揺れます。端末で動きを減らす設定を有効にしている場合は、エラー表示だけが出ます。

```sh
bunx shadcn@latest add geb-algebra/gebcn/shake-field
```

**`Field` に `data-invalid`、対象の `input` または `textarea` に `aria-invalid` を渡します。**

```tsx
<Field data-invalid={isInvalid}>
  <FieldLabel htmlFor="email">メールアドレス</FieldLabel>
  <Input
    id="email"
    type="email"
    aria-invalid={isInvalid}
    aria-describedby={isInvalid ? "email-error" : undefined}
  />
  {isInvalid && (
    <FieldError id="email-error">メールアドレスの形式を確認してください。</FieldError>
  )}
</Field>
```

## Input

**Input は、shadcn/ui の Base Vega と同じスタイルから始めた、このレジストリの独立アイテムです。**
配布元は `registry/ui/input.tsx` です。上の Shake Field の例でも使用できます。

```sh
bunx shadcn@latest add geb-algebra/gebcn/input
```

## Button・Textarea・Select・Switch

shadcn/ui の Base Vega 版を個別のアイテムとして導入できます。

```sh
bunx shadcn@latest add geb-algebra/gebcn/button geb-algebra/gebcn/textarea geb-algebra/gebcn/select geb-algebra/gebcn/switch
```

追加時の手順は [レジストリの運用](docs/design/registry.md) を参照してください。

## インライン編集

最初の子要素に `Input` または `Textarea` を置きます。初期値やラベルは `Editable` に指定します。`EditableIndicator` を続けて置くと、欄の右側に編集・確定・キャンセルのボタンが表示されます。

```sh
bunx shadcn@latest add geb-algebra/gebcn/editable geb-algebra/gebcn/input
```

```tsx
import { Editable, EditableIndicator } from "@/components/ui/editable"
import { Input } from "@/components/ui/input"

<Editable label="名前" defaultValue="山田">
  <Input />
  <EditableIndicator />
</Editable>
```

## ドキュメントサイトの開発

```sh
bun install
bun run dev
```

`bun run build` で公開用の静的ファイルを `build/client` に生成します。`bun run preview` で確認できます。
サイトの配色と書体は `registry.json` の Geb Theme から取得します。
各コンポーネントのページで、バリアントやサイズ、無効・エラー状態の操作例を確認できます。
