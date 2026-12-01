# HW06 井字棋 Tic-Tac-Toe（Web 版）

- 玩家先手（✕），電腦後手（○）
- 電腦使用 **Minimax + Alpha-Beta 剪枝**，窮盡搜尋整棵博弈樹，因此**不會輸**（最差平手）
- 動態效果：棋盤線條手繪動畫、✕○ 落筆動畫、連線劃線、獲勝格脈動、電腦思考中提示、戰績統計（localStorage）、深色模式、尊重「減少動態效果」設定

## 修改學號與姓名
開啟 `script.js`，修改最上方：

```js
const CONFIG = { studentId: '111xxxxx', name: '何大一' };
```
另外 `index.html` 的 `<title>` 也可一併修改。

## 本機執行
直接用瀏覽器開啟 `index.html`（或在 VS 以 Live Server 開啟）。

## 發佈到 GitHub Pages
1. GitHub 建立新 repo，例如 `HW06-tictactoe`
2. 上傳本資料夾所有檔案（或 `git init` → `git add .` → `git commit` → `git push`）
3. Repo → **Settings → Pages → Branch: main / (root) → Save**
4. 約 1 分鐘後網址為：`https://<你的帳號>.github.io/HW06-tictactoe/`

## 繳交格式
```
HW06-111xxxxx-何大一
(網站截圖與連結)
GitHub Repo：https://github.com/<帳號>/HW06-tictactoe
線上遊玩：https://<帳號>.github.io/HW06-tictactoe/
```
