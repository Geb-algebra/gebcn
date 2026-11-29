# gebcn

私の好みにカスタムしたコンポーネントやshadcn/ui互換のテーマ CSS を、shadcn/ui CLI で配布する個人用の GitHub レジストリ

## Geb Theme

**Geb Theme は、青みのある薄灰色の背景と濃紺の主要操作色を使う shadcn/ui テーマです。**
ライトとダークに対応し、英字には Ubuntu、日本語には Noto Sans JP を使います。フォントは Google Fonts から読み込みます。

**Tailwind CSS v4 と CSS 変数を使う shadcn/ui プロジェクトで、次のコマンドを実行します。**

```sh
bunx shadcn@latest add geb-algebra/gebcn/geb-theme
```

**CLI は、導入先の `components.json` の `tailwind.css` が指す CSS にテーマを反映します。**
導入後は、その CSS の `:root`、`.dark`、テーマ変数を編集して調整できます。

追加時の手順は [レジストリの運用](docs/design/registry.md) を参照してください。
