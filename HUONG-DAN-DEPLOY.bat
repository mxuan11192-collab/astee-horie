@echo off
chcp 65001 >nul
echo ============================================
echo  HUONG DAN DEPLOY LEN NETLIFY (CHAC CHAN)
echo ============================================
echo.
echo Deploy tu Windows CMD thuong loi voi Next.js.
echo Cach tot nhat: day code len GitHub, Netlify build tren cloud.
echo.
echo --- BUOC 1: Cai Git (neu chua co) ---
echo   Tai: https://git-scm.com/download/win
echo   Cai xong, mo CMD moi.
echo.
echo --- BUOC 2: Day code len GitHub ---
echo   1. Tao repo moi tren https://github.com/new
echo      Ten: astee-horie-website (Public hoac Private)
echo   2. Trong CMD:
echo.
echo      cd C:\Users\AHVN\gold-of-toilet-website
echo      git init
echo      git add .
echo      git commit -m "Deploy ASTEE HORIE website"
echo      git branch -M main
echo      git remote add origin https://github.com/TEN-GITHUB/astee-horie-website.git
echo      git push -u origin main
echo.
echo   (Thay TEN-GITHUB bang tai khoan GitHub cua ban)
echo.
echo --- BUOC 3: Link Netlify voi GitHub ---
echo   1. Vao: https://app.netlify.com/projects/asteehorie/configuration/deploys
echo   2. Bam "Link repository" -^> chon GitHub -^> chon repo
echo   3. Build command: npm run build
echo   4. Publish directory: DE TRONG
echo   5. Deploy site
echo.
echo --- HOAC thu lai CLI (Windows, khong chac chan) ---
echo      cd C:\Users\AHVN\gold-of-toilet-website
echo      node scripts\fix-netlify-publish.mjs
echo      netlify deploy --prod
echo.
pause
