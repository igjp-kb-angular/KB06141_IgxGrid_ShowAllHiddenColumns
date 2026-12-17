# igxGrid 全ての非表示列を再表示する

IgxGrid で非表示にした列を、プログラムからすべて再表示するサンプルです。
各列 (`IgxColumnComponent`) の `hidden` プロパティに `false` を設定すると、列が再表示されます。ボタンのクリックで、すべての列に対してこれを行います。

詳しい解説は、KB 記事「[igxGrid 全ての非表示列を再表示する](https://kb.jp.infragistics.com/?p=6141)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `clearHidden` メソッドで、グリッドの `columns` の各列の `hidden` を `false` にしています。
- [src/app/home/home.html](src/app/home/home.html): 列の非表示 (`igx-grid-toolbar-hiding`) を持つツールバーと、再表示するボタンを配置した IgxGrid です。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
