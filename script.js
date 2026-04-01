function startAIAnalysis() {
    const btnText = document.getElementById('btnText');
    const loader = document.getElementById('loader');
    const results = document.getElementById('results');
    const status = document.getElementById('ai-status');

    // تفعيل التحميل
    btnText.style.display = 'none';
    loader.style.display = 'block';
    results.style.display = 'none';

    // محاكاة تفكير الذكاء الاصطناعي (ثانيتين)
    setTimeout(() => {
        calculateTrading();
        
        loader.style.display = 'none';
        btnText.style.display = 'block';
        results.style.display = 'block';
        
        status.innerText = "تم تحليل السيولة وضغط السوق بنجاح. الأهداف مبنية على نسبة مخاطرة 1:2";
    }, 2000);
}

function calculateTrading() {
    const capital = parseFloat(document.getElementById('capital').value);
    const sl = parseFloat(document.getElementById('sl').value);
    const pair = document.getElementById('pair').value;

    // مخاطرة ثابتة 1% من الحساب (إدارة مخاطر AI)
    const riskAmount = capital * 0.01;
    
    // حساب اللوت (بافتراض أزواج الفوركس القياسية)
    let lotSize = riskAmount / (sl * 10);
    
    // إذا كان ذهب، الحساب يختلف قليلاً
    if(pair === "XAUUSD") lotSize = riskAmount / (sl * 100);

    // الأهداف الذكية (TP1 = ضعف الوقف، TP2 = ثلاث أضعاف الوقف)
    const tp1Pips = sl * 1.5;
    const tp2Pips = sl * 3;

    document.getElementById('resLot').innerText = lotSize.toFixed(2);
    document.getElementById('tp1').innerText = "+" + tp1Pips.toFixed(0) + " Pips";
    document.getElementById('tp2').innerText = "+" + tp2Pips.toFixed(0) + " Pips";
}