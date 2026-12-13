# PackLab

[ブラウザで開く](https://nage17.github.io/PackLab/)

Minecraft 統合版向けの非公式 JavaScript / JSON ブロックエディターです。
GitHub Pages 版はブラウザ内で変換します。プロジェクトはこのブラウザの localStorage に保存されます。
大切なデータは書き出して保管してください。

## 使い方

1. 左側で JavaScript、アイテム設定、マニフェストなどを選びます。
2. 中央のブロックまたは右側のコードを編集します。
3. 必要に応じて PNG を変更し、対象のゲームに合う Script API バージョンを選びます。
4. 両パックを .mcaddon で書き出します。サンプルではリスポーン時にもアイテムを配布します。

## 開発

Node.js 22 以降で `node test.js` を実行し、`node build.cjs` で docs を再生成します。
docs/index.html をブラウザで開けます。main の docs ディレクトリが公開対象です。
別構成として `node server.js` でローカル API 版を起動できます。

Acorn 8.19.2 の latest、ES modules 形式。定型命令以外は構文ツリーのソース欄から編集できます。
対応する実行時 API はゲームのバージョンに依存します。型検査や実機検証は含みません。
既定の @minecraft/server は 2.12.0。BP 単体の利用には対応する RP も必要です。
ライセンス表示は acorn.txt と public/fflate.txt を参照してください。
