@echo off
chcp 65001 >nul
setlocal

echo ============================================
echo  FIX + DEPLOY  asteehorie.netlify.app
echo ============================================
echo.

cd /d "%~dp0"

echo [1/4] Kiem tra Netlify...
call netlify status
if errorlevel 1 (
  echo LOI: Chua dang nhap. Chay: netlify login
  pause
  exit /b 1
)
echo >> Buoc 1 OK
echo.

echo [2/4] Sua cau hinh (xoa publish=.next)...
call node scripts\fix-netlify-publish.mjs
if errorlevel 1 (
  echo LOI o buoc 2
  pause
  exit /b 1
)
echo >> Buoc 2 OK
echo.

echo [3/4] Kiem tra cau hinh...
call node scripts\check-netlify-site.mjs
if errorlevel 1 (
  echo LOI o buoc 3 - xem huong dan tren
  pause
  exit /b 1
)
echo >> Buoc 3 OK
echo.

echo [4/4] Deploy len Netlify (doi 2-5 phut, dung dong cua so!)...
call netlify deploy --prod
if errorlevel 1 (
  echo.
  echo LOI o buoc 4. Copy log loi gui ho tro.
  pause
  exit /b 1
)

echo.
echo ============================================
echo  THANH CONG!
echo  Mo: https://asteehorie.netlify.app/
echo ============================================
pause
