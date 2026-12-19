// ============================================================
//  SAYT SOZLAMALARI — narx, foiz yoki ma'lumot o'zgarsa, faqat shu faylni yangilang.
//  GitHub'da: shu faylni oching → qalamcha (Edit) → o'zgartiring → "Commit changes".
// ============================================================
window.SOZLAMALAR = {

  // ---------- Avtosalon ----------
  salon: {
    nomi: "KAIYI AVTOSALON",            // saytning tepasida chiqadigan nom
    ishVaqti: "09:00 – 21:00",          // har kuni
    manzil: "[MANZILNI YOZING]",        // masalan: "Toshkent sh., Chilonzor t., ..."
    xarita: "",                         // Google yoki Yandex xarita havolasi (bo'lmasa bo'sh qoldiring)
    telegram: "",                       // masalan: "https://t.me/kanal_nomi"
    instagram: "",                      // masalan: "https://instagram.com/sahifa_nomi"
    telefonlar: {                       // qaysi marka uchun qaysi raqam
      KAIYI: "+998 55 588 75 55",
      FAW: "+998 55 999 10 10",
      Wuling: "+998 55 999 10 10"
    }
  },

  // Menejer (saytda va PDF'da chiqadi; menejer saytda o'z ismini yozsa, o'shanisi chiqadi)
  menejer: { ism: "Husniddin Soliyev", telefon: "913241347" },

  // ---------- Kredit ----------
  versiya: "Avtokredit 2.6",            // bankdagi foiz jadvalining nomi
  narxSanasi: "17.12.2026",             // narxlar qaysi sanaga to'g'ri

  // Yillik foizlar:
  //   muddat (oy): { boshlang'ich badal (shu % dan boshlab): [Ish haqi loyihasida, Rasmiy daromadli, Rasmiy daromadsiz] }
  //   null — bu shartda kredit berilmaydi (jadvaldagi "-").
  foizlar: {
    12: { 30: [18.9, 19.9, 19.9] },
    24: { 30: [19.9, 20.9, 20.9] },
    36: { 20: [21.9, 22.9, null], 30: [20.9, 21.9, 22.9], 50: [19.9, 20.9, 21.9] },
    48: { 20: [22.9, 23.9, null], 30: [21.9, 22.9, 23.9], 50: [20.9, 21.9, 22.9] },
    60: { 20: [23.9, 24.9, null], 30: [22.9, 23.9, 24.9], 50: [21.9, 22.9, 23.9] }
  },

  // ---------- Modellar ----------
  //   rasm: img/ papkasidagi fayl nomi (.webp siz)
  modellar: [
    { marka: "KAIYI", nomi: "Kaiyi X7 1.5 Turbo", narx: 274000000, tur: "cross",
      tavsif: "1.5 Turbo, 156 ot kuchi", kafolat: "5 yil yoki 150 000 km",
      ranglar: [["Qora","Чёрный","#151716","x7_black"],["Oq","Белый","#f4f4f2","x7_white"],["Kumush-kulrang","Серебристо-серый","#b9bcbf","x7_silver"]] },
    { marka: "KAIYI", nomi: "Kaiyi X7 1.6 Turbo", narx: 319500000, tur: "cross",
      tavsif: "1.6 Turbo, 190 ot kuchi", kafolat: "5 yil yoki 150 000 km",
      ranglar: [["Qora","Чёрный","#151716","x7_black"],["Oq","Белый","#f4f4f2","x7_white"],["Kumush-kulrang","Серебристо-серый","#b9bcbf","x7_silver"]] },
    { marka: "KAIYI", nomi: "Kaiyi X7 PHEV", narx: 336000000, tur: "cross",
      tavsif: "110 PRO, 19.4 kWh, 1.5 Turbo", kafolat: "5 yil yoki 150 000 km; 8 yil yoki 150 000 km",
      ranglar: [["Qora","Чёрный","#151716","x7_black"],["Oq","Белый","#f4f4f2","x7_white"],["Kumush-kulrang","Серебристо-серый","#b9bcbf","x7_silver"]] },
    { marka: "KAIYI", nomi: "Kaiyi X7 AWD", narx: 354000000, tur: "cross",
      tavsif: "2.0 Turbo 4x4, 232 ot kuchi", kafolat: "5 yil yoki 150 000 km",
      ranglar: [["Qora","Чёрный","#151716","x7_black"],["Oq","Белый","#f4f4f2","x7_white"],["Kumush-kulrang","Серебристо-серый","#b9bcbf","x7_silver"]] },
    { marka: "FAW", nomi: "FAW S04 EV PRO", narx: 254190000, tur: "cross",
      tavsif: "61.47 kWh (LFP), CLTC 565 km, 166 ot kuchi", kafolat: "3 yil yoki 100 000 km; 8 yil yoki 120 000 km",
      ranglar: [["Qora","Чёрный","#151716","s04_black"],["Oq","Белый","#f4f4f2","s04_white"],["Havorang","Небесно-голубой","#93bfe6","s04_sky"]] },
    { marka: "FAW", nomi: "FAW S04 EV MAX", narx: 270590000, tur: "cross",
      tavsif: "61.47 kWh (LFP), CLTC 565 km, 166 ot kuchi", kafolat: "3 yil yoki 100 000 km; 8 yil yoki 150 000 km",
      ranglar: [["Qora","Чёрный","#151716","s04_black"],["Oq","Белый","#f4f4f2","s04_white"],["Havorang","Небесно-голубой","#93bfe6","s04_sky"]] },
    { marka: "FAW", nomi: "FAW N09 PHEV", narx: 309990000, tur: "sedan",
      tavsif: "27.8 kWh (LFP), CLTC 240 km, 275 ot kuchi", kafolat: "6 yil yoki 150 000 km; 8 yil yoki 150 000 km",
      ranglar: [["Qora","Чёрный","#151716","n09_black"],["Oq","Белый","#f4f4f2","n09_white"],["Yalpiz-kulrang","Ментоловый серый","#bcd3cd","n09_menthol"]] },
    { marka: "FAW", nomi: "FAW N09 PRO EV", narx: 322390000, tur: "sedan",
      tavsif: "59.04 kWh (LFP), CLTC 565 km, 275 ot kuchi", kafolat: "6 yil yoki 150 000 km; 8 yil yoki 150 000 km",
      ranglar: [["Qora","Чёрный","#151716","n09_black"],["Oq","Белый","#f4f4f2","n09_white"],["Yalpiz-kulrang","Ментоловый серый","#bcd3cd","n09_menthol"]] },
    { marka: "Wuling", nomi: "Wuling Starlight L", narx: 399900000, tur: "cross",
      tavsif: "37.9 kWh (LFP), CLTC 565 km, 166 ot kuchi", kafolat: "3 yil yoki 100 000 km; 8 yil yoki 120 000 km",
      ranglar: [["Qora","Чёрный","#151716","wl_black"],["Oq","Белый","#f4f4f2","wl_white"],["To'q yashil","Тёмно-зелёный","#1f4a3a","wl_green"]] }
  ]
};
