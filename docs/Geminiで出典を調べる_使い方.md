# Geminiで出典を調べる（使い方）

照合後の新規候補を対象に、出典URL・資料名・出典の種類・文化圏を調べます。WikipediaとWikidata、どちらから集めた候補にも使えます。

## 準備（初回だけ）

1. 受け取り済みの `gemini_sources.py` を、手元の `yaoyorozu-zukan\scripts` に置きます。Python 3の標準ライブラリで動きます。
2. [未登録候補の照合](未登録候補の照合_使い方.md)で出力した `*_新規.csv` を用意します。文字コードはUTF-8（BOM付きも可）です。

## APIキーなしで調べる

リポジトリのフォルダでターミナルを開き、CSVの場所を指定します。

```powershell
python scripts\gemini_sources.py "wikipedia_output\wikipedia_候補_新規.csv"
```

CSVと同じ場所に `wikipedia_候補_新規_Gemini_1-5_依頼.txt` ができます。テキストを開き、中身をブラウザのGeminiに貼り付けます。次の5件は、同じコマンドの末尾に `--start 6` を付けます。件数は `--limit 3` のように指定できます。

## APIキー取得後に自動で調べる

[Google AI Studio](https://aistudio.google.com/apikey) で取得したAPIキーを用意し、同じコマンドの末尾に `--api` を付けます。

```powershell
python scripts\gemini_sources.py "wikipedia_output\wikipedia_候補_新規.csv" --api
```

ターミナルにキーを入力します。入力文字は表示されません。すでに環境変数 `GEMINI_API_KEY` を設定している場合は、その値を使います。Google検索を使って1件ずつ調査し、資料名・該当箇所・検索参照先などを `*_調査.csv` に追記した形で保存します。途中で止まった場合は、表示された候補番号を `--start` に指定して再開できます。

## 調査後の確認

出典候補のページを開き、その名前や別名が実際に出てくる箇所を確認します。神話・宗教・伝承・科学・占いなど、根拠の種類は分けて記録します。Claude Codeに調査結果を渡し、最終確認と取り込みを依頼します。
