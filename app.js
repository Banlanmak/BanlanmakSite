// Aktivasyon kodu kontrolü
function checkActivation() {
    const code = document.getElementById('activationCode').value;
    const message = document.getElementById('message');

    if (code === "admin") {
        message.style.color = "green";
        message.textContent = "Kod doğru! Ana sayfaya yönlendiriliyorsun...";
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1500);
    } else {
        message.style.color = "red";
        message.textContent = "Kod yanlış!";
    }
}

// Animasyon sayfaları için YouTube + MediaFire adımları
function goToChannel() {
    const youtubeChannelURL = "https://www.youtube.com/@Banlanmak";
    window.open(youtubeChannelURL, "_blank");

    // 5 saniye sonra videoya yönlendir
    setTimeout(() => {
        document.getElementById('videoStep').style.display = "block";
    }, 5000);

    // butonu gizle
    document.getElementById('youtubeChannelBtn').style.display = "none";
    document.getElementById('stepMessage').textContent = "Şimdi videoyu beğen!";
}

function goToVideo() {
    const youtubeVideoURL = "https://www.youtube.com/watch?v=4o4u9oM1grA";
    window.open(youtubeVideoURL, "_blank");

    // 5 saniye sonra MediaFire linki göster
    setTimeout(() => {
        document.getElementById('mediafireStep').style.display = "block";
    }, 5000);

    document.getElementById('youtubeVideoBtn').style.display = "none";
}
