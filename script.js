// ЗАМЕНИТЕ НА ВАШ РЕАЛЬНЫЙ АДРЕС КОШЕЛЬКА
const recipientAddress = 'UQA2-xO8Ij1iAK-Htjv24OTBABDCrsiwIKlmJ2gv-kc5r5-c';
// ЗАМЕНИТЕ НА АДРЕС КОНТРАКТА CHA COIN
const chaCoinContract = 'EQBH3-_7MZsJzRyCsxcNMeywLcgCT9OM3Hdy414YgD5rQpof';

function openTonPayment() {
    const amount = 1;
    const comment = 'Payment for service - TON';
    const tonkeeperDeepLink = `ton://transfer/${recipientAddress}?amount=${amount * 1000000000}&text=${encodeURIComponent(comment)}`;
    
    window.location.href = tonkeeperDeepLink;
    setTimeout(() => {
        window.open(`https://app.tonkeeper.com/transfer/${recipientAddress}?amount=${amount}`, '_blank');
    }, 500);
}

function openChaCoinPayment() {
    const amount = 100;
    const comment = 'Payment for service - CHA Coin';
    const chaCoinDeepLink = `ton://transfer/${recipientAddress}?jetton=${chaCoinContract}&amount=${amount * 10000000}&text=${encodeURIComponent(comment)}`;
    
    window.location.href = chaCoinDeepLink;
    setTimeout(() => {
        window.open(`https://app.tonkeeper.com/transfer/${recipientAddress}`, '_blank');
    }, 500);
}

function openQRCode(type) {
    let qrData, title, addressText;
    
    if (type === 'ton') {
        const amount = 1;
        qrData = `ton://transfer/${recipientAddress}?amount=${amount * 1000000000}&text=Payment%20for%20service`;
        title = 'QR-код для оплаты 1 TON';
        addressText = `Адрес: ${recipientAddress}\nСумма: 1 TON (${amount * 1000000000} наноTON)`;
    } else if (type === 'cha') {
        const amount = 100;
        qrData = `ton://transfer/${recipientAddress}?jetton=${chaCoinContract}&amount=${amount * 10000000}&text=Payment%20for%20service%20CHA`;
        title = 'QR-код для оплаты 100 CHA';
        addressText = `Адрес: ${recipientAddress}\nТокен: CHA Coin\nСумма: ${amount * 10000000} CHA`;
    }

    // Обновляем заголовок
    document.getElementById('qrTitle').textContent = title;
    document.getElementById('qrAddress').textContent = addressText;

    // Генерируем QR-код
    const qrCodeDiv = document.getElementById('qrCode');
    qrCodeDiv.innerHTML = '';
    
    QRCode.toCanvas(qrData, { 
        width: 200, 
        height: 200,
        margin: 1,
        color: {
            dark: '#000000',
            light: '#ffffff'
        }
    }, function (error, canvas) {
        if (error) console.error(error);
        qrCodeDiv.appendChild(canvas);
    });

    // Показываем модальное окно
    document.getElementById('qrModal').style.display = 'flex';
}

function closeQRCode() {
    document.getElementById('qrModal').style.display = 'none';
}

// Закрытие по клику вне окна
document.getElementById('qrModal').addEventListener('click', function(e) {
    if (e.target === this) closeQRCode();
});

// Закрытие по ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeQRCode();
});