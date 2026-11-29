# レジストリの運用

**必要になったコンポーネントやテーマ CSS を、用途ごとに一つのアイテムとして追加する。**
コンポーネントの実装には、そのアイテムの振る舞いや導入先との相性に合うライブラリや HTML 要素を選ぶ。
テーマ CSS は必要なプロジェクトで個別に導入できるアイテムにする。

## アイテムの追加

**GitHub 上の配布元は、ルートの `registry.json` とそこから参照するソースファイルで構成する。**
テーマは `registry:theme` として CSS 変数や CSS ルールをカタログ内に定義できる。 [GitHub Registries](https://ui.shadcn.com/docs/registry/github)

1. `registry.json` にアイテムを登録し、配布するソースファイルがある場合は `registry/` に置く。
2. GitHub 上の検証用 ref から shadcn/ui CLI で導入し、ファイルの配置と依存の解決を確認する。
3. 利用先でコンポーネントの動作やテーマ CSS の反映を確認し、必要な使い方を README に追記する。
