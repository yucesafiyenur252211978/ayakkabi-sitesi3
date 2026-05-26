// -------------------------
// SEPET SİSTEMİ
// -------------------------

let sepet = JSON.parse(localStorage.getItem("sepet")) || [];

function sepeteEkle(ad, fiyat) {
    sepet.push({ ad: ad, fiyat: fiyat });
    localStorage.setItem("sepet", JSON.stringify(sepet));
    alert(ad + " sepete eklendi!");
}

document.addEventListener("DOMContentLoaded", function () {
    const butonlar = document.querySelectorAll(".addCartBtn");

    butonlar.forEach(btn => {
        btn.addEventListener("click", function () {
            let ad = this.getAttribute("data-name");
            let fiyat = this.getAttribute("data-price");
            sepeteEkle(ad, fiyat);
        });
    });

    const sepetListe = document.getElementById("sepetListe");
    const toplamFiyat = document.getElementById("toplamFiyat");

    if (sepetListe) {
        let toplam = 0;

        sepet.forEach(urun => {
            let li = document.createElement("li");
            li.textContent = urun.ad + " - " + urun.fiyat + " TL";
            sepetListe.appendChild(li);
            toplam += Number(urun.fiyat);
        });

        toplamFiyat.textContent = "Toplam: " + toplam + " TL";
    }

    const temizleBtn = document.getElementById("temizleBtn");
    if (temizleBtn) {
        temizleBtn.addEventListener("click", function () {
            localStorage.removeItem("sepet");
            location.reload();
        });
    }
});

// -------------------------
// AYAKKABI NUMARASI TAHMİNİ
// -------------------------
document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("tahminBtn");
    const input = document.getElementById("footLength");
    const sonuc = document.getElementById("tahminSonuc");

    if (btn) {
        btn.addEventListener("click", function () {
            let cm = parseFloat(input.value);

            // Geçersiz değer kontrolü
            if (isNaN(cm) || cm < 30 || cm > 50) {
                sonuc.textContent = "Geçerli değer girin.";
                return;
            }

            // 38 - 40 arası
            if (cm >= 38 && cm <= 40) {
                sonuc.textContent = "Senin için çok güzel ayakkabılarımız mevcut!";
                return;
            }

            // 30 - 38 arası veya 40 - 50 arası
            if ((cm >= 30 && cm < 38) || (cm > 40 && cm <= 50)) {
                sonuc.textContent = "Senin için de ayakkabılarımız mevcut!";
                return;
            }
        });
    }
});


