#!/bin/bash

echo "========================================"
echo "  Cultural Creativity Adding Value"
echo "  正在安裝套件並啟動應用程式..."
echo "========================================"
echo ""

echo "[1/2] 安裝 npm 套件..."
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "錯誤：套件安裝失敗"
    read -p "按 Enter 鍵退出..."
    exit 1
fi

echo ""
echo "[2/2] 啟動開發伺服器..."
echo ""
echo "應用程式將在瀏覽器中自動開啟"
echo "按 Ctrl+C 可停止伺服器"
echo ""

npm run dev
