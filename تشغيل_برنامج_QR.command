#!/bin/bash
cd "$(dirname "$0")"

echo "=========================================================="
echo "      🚀 تشغيل برنامج QR Studio Pro (بديل QR.io)         "
echo "=========================================================="

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "❌ خطأ: Node.js غير مثبت في جهازك."
    exit 1
fi

# Check if port 3001 is already running
if ! lsof -i :3001 > /dev/null 2>&1; then
    echo "⚙️  جاري تشغيل الخادم المحلي..."
    node server.js &
    sleep 1.5
else
    echo "✅ الخادم يعمل بالفعل!"
fi

echo "🌐 جاري فتح البرنامج في المتصفح الخاص بك..."
open "http://localhost:3001"

echo "=========================================================="
echo "  البرنامج يعمل بنجاح على: http://localhost:3001          "
echo "  يمكنك إغلاق هذه النافذة أو تركها مفتوحة.               "
echo "=========================================================="
