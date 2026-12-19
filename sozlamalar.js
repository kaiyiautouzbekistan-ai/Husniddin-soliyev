// ============================================================
//  KREDIT SOZLAMALARI — har oy faqat shu faylni yangilang.
//  GitHub'da: shu faylni oching → qalamcha (Edit) → o'zgartiring → Commit.
// ============================================================
window.SOZLAMALAR = {
  // Bankdagi foiz jadvalining nomi (PDF va saytda chiqadi)
  versiya: "Avtokredit 2.6",

  // Narxlar qaysi sanaga to'g'ri ekani
  narxSanasi: "17.12.2026",

  // Saytda qaysi ustundagi foiz ishlatiladi:
  //   0 = Ish haqi loyihasida, 1 = Rasmiy daromadli, 2 = Rasmiy daromadsiz
  daromadTuri: 1,

  // Yillik foizlar.
  //   muddat (oy): { boshlang'ich badal (shu % dan boshlab): [Ish haqi loyihasida, Rasmiy daromadli, Rasmiy daromadsiz] }
  //   null — bu shartda kredit berilmaydi (jadvaldagi "-").
  foizlar: {
    12: { 30: [18.9, 19.9, 19.9] },
    24: { 30: [19.9, 20.9, 20.9] },
    36: { 20: [21.9, 22.9, null], 30: [20.9, 21.9, 22.9], 50: [19.9, 20.9, 21.9] },
    48: { 20: [22.9, 23.9, null], 30: [21.9, 22.9, 23.9], 50: [20.9, 21.9, 22.9] },
    60: { 20: [23.9, 24.9, null], 30: [22.9, 23.9, 24.9], 50: [21.9, 22.9, 23.9] }
  }
};
