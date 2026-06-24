@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ========================================
echo   THE GOLD OF TOILET - Website
echo ========================================
echo.

if not exist "node_modules\" (
    echo [1/4] Dang cai dat thu vien...
    call npm install
    if errorlevel 1 (
        echo LOI: Khong cai dat duoc. Can cai Node.js tu https://nodejs.org
        pause
        exit /b 1
    )
) else (
    echo [1/4] Thu vien da co san.
)

echo [2/4] Kiem tra hinh anh PowerPoint...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\ensure-images.ps1"

echo [3/4] Dang khoi dong server...
echo       DOI 10-15 giay roi trinh duyet se tu mo.
echo.

start "GoldOfToilet-Server" cmd /k "npm run dev"

echo [4/4] Cho server san sang...
timeout /t 12 /nobreak >nul

start http://127.0.0.1:3000

echo.
echo ========================================
echo   Mo trinh duyet tai:
echo   http://127.0.0.1:3000
echo   hoac http://localhost:3000
echo.
echo   KHONG mo file .html truc tiep!
echo   Phai chay file start.bat nay truoc.
echo ========================================
echo.
pause
