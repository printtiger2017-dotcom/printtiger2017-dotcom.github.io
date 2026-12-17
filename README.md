# 榮太整合印刷有限公司 官方網站

本專案為「榮太整合印刷有限公司」的純靜態官方網站，免伺服器費用、載入快速，支援電腦與手機 RWD 瀏覽，適合免費部署於 **GitHub Pages**、**Cloudflare Pages** 或 **Vercel**。

## 專案檔案說明
- `index.html`：網站主頁面（含服務項目、流程、完稿須知、FAQ、聯絡與詢價單、SEO 與 Google 地圖）
- `styles.css`：版面樣式與手機響應式設計
- `script.js`：手機選單、服務快捷選取與線上快速詢價清單產生器
- `assets/`：網站圖示與視覺圖片

## 本機預覽方式
直接雙擊 `index.html` 用瀏覽器開啟，或在終端機執行：
```bash
python3 -m http.server 8080
```
接著開啟 `http://localhost:8080` 即可預覽。

## 免費部署到 GitHub Pages（使用 `gh` CLI）
1. 登入 GitHub：`gh auth login`
2. 建立遠端儲存庫並推送：
   ```bash
   git init
   git add .
   git commit -m "Initial commit: 榮太整合印刷官方網站"
   gh repo create rongtai-print-website --public --source=. --remote=origin --push
   ```
3. 開啟 GitHub Pages（Settings → Pages → Source 選擇 `main` 分支 `/ (root)`）。
