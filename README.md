# 自動発音評価

Shadowing Saverで記録した音声ファイルを音声認識してテキストに変換、正解テキストと比較して発音評価スコアを算出する。
評価結果をPDF文書として保存する。

## 特徴・機能

* 複数の音声ファイル、テキストファイル、キーワードファイルを一括指定
* 一括指定されたファイルそれぞれに対して自動で音声認識、正解テキストとの比較、スコア算出を行う。
* テキストの正誤、スコアを記載した評価結果をPDF文書にて保存する。

## 動作環境（前提条件）
* PHP 8.0 以上
* Python 3.7 以上

## インストール・環境構築
所定のサーバーにdeployして実行します。下記記載のローカルでの実行は、音声認識はできますが、スコア算出、PDF作成ができません。
```bash
# 1. リポジトリのクローン
git clone https://github.com/sadatec/SpeechRecogAutoProcessing
cd SpeechRecogAutoProcessing

# 2. php built-in serverの起動
php -S localhost:3000
```

## 使い方
ローカル環境でのアクセス方法

```bash
# 自動音声認識ウエブページへのアクセス
http://localhost:3000
```
PDF生成と同時に保存を自動で行うためには、chromeをキオスクモードで起動します。

```bash
#キオスクプリントモードでの起動
"C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk-printing
```

### 初期画面

![dca96cdba29296f964bee520c3fbd4cd.png](./dca96cdba29296f964bee520c3fbd4cd.png)


### PDF評価結果の例

![results.png](./results.png)

## ライセンス

This project is licensed under the MIT License.
