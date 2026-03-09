function calculate() {
    // 获取输入值
    let amount = document.getElementById('amount').value; // 万元
    let rate = document.getElementById('rate').value; // 年利率%
    let years = document.getElementById('years').value; // 年

    // 核心公式：等额本息月供 = [本金×月利率×(1+月利率)^还款月数] ÷ [(1+月利率)^还款月数-1]
    let principal = amount * 10000; // 转为元
    let monthlyRate = (rate / 100) / 12; // 月利率
    let months = years * 12; // 总月数

    if (principal > 0 && monthlyRate > 0 && months > 0) {
        // Math.pow 是幂运算
        let monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        document.getElementById('result').innerText = monthlyPayment.toFixed(2); // 保留两位小数
    } else {
        document.getElementById('result').innerText = '请输入有效数字';
    }
}