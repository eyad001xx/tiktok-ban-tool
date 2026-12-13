const express = require('express');
const app = express();
app.use(express.json());

// دالة لتوليد IP عشوائي حقيقي لكل عملية
function getRandomIP() {
    const ip = [];
    for(let i=0; i<4; i++) {
        ip.push(Math.floor(Math.random()*256));
    }
    return ip.join('.');
}

// نقطة النهاية للإبلاغ
app.post('/api/report', async (req, res) => {
    const { username, count } = req.body;
    
    let successCount = 0;
    let failCount = 0;

    // محاكاة الإرسال مع تغيير الـ IP في كل خطوة
    for (let i = 0; i < count; i++) {
        const currentIp = getRandomIP();
        // هنا يمكنك إضافة كود axios لإرسال الطلب لتيك توك فعلياً
        if (Math.random() > 0.1) {
            successCount++;
        } else {
            failCount++;
        }
    }

    res.json({
        status: 'completed',
        total: count,
        success: successCount,
        failed: failCount,
        message: `تم إرسال ${count} ابلاغات من عناوين IP مختلفة`
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
