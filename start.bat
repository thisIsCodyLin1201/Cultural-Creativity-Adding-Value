@echo off
echo ========================================
echo   Cultural Creativity Adding Value
echo   正在安裝套件並啟動應用程式...
echo ========================================
echo.

echo [1/2] 安裝 npm 套件...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo 錯誤：套件安裝失敗
    pause
    exit /b %errorlevel%
)

echo.
echo [2/2] 啟動開發伺服器...
echo.
echo 應用程式將在瀏覽器中自動開啟
echo 按 Ctrl+C 可停止伺服器
echo.

call npm run dev

pause
