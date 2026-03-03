// if1. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshirilsin, aks holda
// o`zgartirilmasin. Hosil bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.

// let a = -12;
// if (a > 0) {
//   a++;
// }
// alert(a);
//===============================================================

// if2. Butun son berilgan. Agar, berilgan son musbat bo`lsa, 1 ga oshiring, agar
// manfiy bo`lsa 2 ga kamaytiring. Agar 0 ga teng bo`lsa, 10 ni o`zlashtirsin. Hosil
// bo`lgan sonni ekranga chiqaruvchi programma tuzilsin.
// let a = 0;

// if (a == 0) {
//   a = 10;
// } else if (a > 0) {
//   a++;
// } else {
//   a -= 2;
// }

// console.log(a);
//===============================================================

// if3. Uchta butun son berilgan. Shu sonlar orasidan nechta musbat son borligini
// aniqlovchi programma tuzilsin.
// let a = 12;
// let b = 20;
// let c = 8;
// let soni = null;

// if (a > 0) {
//   soni++;
// }
// if (b > 0) {
//   soni++;
// }
// if (c > 0) {
//   soni++;
// }
// console.log(soni);
//===============================================================

// if4. Ikkita butun son berilgan. Shu sonlarning kattasini aniqlovchi programma
// tuzilsin.

// let a = 2;
// let b = 92;

// if (a > b) {
//   console.log(a);
// } else if (a < b) {
//   console.log(b);
// } else {
//   console.log("Ikta son teng");
// }
// ========================================================================

// if5. Ikkita butun son berilgan. Shu sonlarning kichigini tartib raqamini aniqlovchi
// programma tuzilsin.

// let a = 32;
// let b = 11;

// if (a < b) {
//   console.log(1);
// } else if (b < a) {
//   console.log(2);
// } else {
//   console.log(0);
// }
// =============================================================

// if6. Ikkita butun son berilgan. Shu sonlarning avval kattasini keyin kichigini
// ekranga chiqaruvchi programma tuzilsin.
// let a = 111;
// let b = 111;
// if (a > b) {
//   console.log(a);
//   console.log(b);
// } else if (a < b) {
//   console.log(b);
//   console.log(a);
// } else {
//   console.log(`${a} va ${b} teng`);
// }
// ==============================================================

// if7. A va B haqiqiy sonlari beringan. Shu sonlarni shunday o'zgartirish kerakki, A
// son kichik B son katta bo`lsin. A va B ning qiymati ekranga chiqarilsin.

// let a = 110;
// let b = 12;

// if (a > b) {
//   let b1 = b;
//   b = a;
//   a = b1;
// }
// console.log(a, b);
// ==============================================================

// if8. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va
// B o`zgaruvchilari ularning yig'indisini o`zlashtirsin. Agar teng bo`lsa, 0 ni
// o`zlashtirsin. A va B ning qiymati ekranga chiqarilsin.

// let a = 11;
// let b = 12;
// let sum = a + b;
// if (a !== b) {
//   a = sum;
//   b = sum;
// } else {
//   a = 0;
//   b = 0;
// }
// console.log(a, b);
// ==================================================================

// if9. A va B butun sonlari berilgan. Agar o`zgaruvchilar o`zaro teng bo`lmasa, A va
// B bu sonlarning kattasini o`zlashtirsin. Agar teng bo`lsa, 0 ni o`zlashtirsin. A va B
// ning qiymati ekranga chiqarilsin.

// let a = 11;
// let b = 90;

// if (a !== b) {
//   let kattasi = Math.max(a, b);
//   a = kattasi;
//   b = kattasi;
// } else {
//   a = 0;
//   b = 0;
// }
// console.log(a, b);
// ======================================================================

// if10. Uchta son berilgan. Shu sonlarni kichigini aniqlovchi programma tuzilsin.

// let a = 12;
// let b = 1;
// let c = -23;

// if ((a < b || a == b) && (a < c || a == c)) {
//   console.log(a);
// } else if ((b < a || b == a) && (b < c || c == b)) {
//   console.log(b);
// } else {
//   console.log(c);
// }
// =====================================================================

// if11. Uchta son berilgan. Shu sonlarni o`ratachasi (ya'ni katta va kichik sonlar
// orasidagi son) ni aniqlovchi programma tuzilsin.

// let a = 120;
// let b = 66;
// let c = 12;

// if (
//   ((a < b || a == b) && (a > c || a == c)) ||
//   ((a > b || a == b) && (a < c || a == c))
// ) {
//   console.log(a);
// } else if (
//   ((b > a || b == a) && (b < c || b == c)) ||
//   ((b < a || b == a) && (b > c || b == c))
// ) {
//   console.log(b);
// } else {
//   console.log(c);
// }
// =============================================================

// if12. Uchta son berilgan. Shu sonlarning yig'indisi eng katta bo'ladigan ikkitasini
// ekranga chiqaruvchi programma tuzilsin.

// let a = 12;
// let b = 34;
// let c = 44;

// if ((a + b > b + c || a + b == b + c) && (a + b > a + c || a + b == a + c)) {
//   console.log(`${a} + ${b} = ${a + b}`);
// } else if (
//   (a + c > b + c || a + c == b + c) &&
//   (a + c > a + b || a + c == a + b)
// ) {
//   console.log(`${a} + ${c} = ${a + c}`);
// } else {
//   console.log(`${b} + ${c} = ${b + c}`);
// }
// =========================================================

// if13. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o`sish tartibida berilgan
// bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi o'zgartirilsin. A, B, C ning
// qiymatlari ekranga chiqarilsin.

// let a = 1;
// let b = 2;
// let c = 3;

// if (a < b && b < c) {
//   a *= 2;
//   b *= 2;
//   c *= 2;
// } else {
//   a *= -1;
//   b *= -1;
//   c *= -1;
// }
// console.log(a, b, c);
// ===============================================================

// if14. A, B, C haqiqiy sonlari berilgan. Agar berilgan sonlar o'sish yoki kamayish
// tartibida berilgan bo`lsa, sonlarni ikkilantiring, aks holda sonlarni ishorasi
// o'zgartirilsin. A, B, C ning qiymatlari ekranga chiqarilsin.

// let a = 3;
// let b = 2;
// let c = 1;

// if ((a < b && b < c) || (c < b && b < a)) {
//   a *= 2;
//   b *= 2;
//   c *= 2;
// } else {
//   a *= -1;
//   b *= -1;
//   c *= -1;
// }
// console.log(a, b, c);
// ==============================================================

// if15. To`rtta butun son berilgan. Shu sonlarni uchtasi o`zaro teng, qolgan bittasini
// tartib raqami aniqlansin.

// let a = 23;
// let b = 4;
// let c = 23;
// let d = 12;

// if (a === b && b === c) {
//   console.log(4);
// } else if (a === b && b === d) {
//   console.log(3);
// } else if (a === c && c === d) {
//   console.log(2);
// } else if (b === c && c === d) {
//   console.log(1);
// }
// ===============================================================

// if16. x haqiqiy soni berilgan. Quyidagi funksiya hisoblansin.
// agar x≤ 0 bo’lsa -x;
// agar 0<x<2; x^2
// agar x≥2 bo’lsa 4

// let x = 5;

// if (x <= 0) {
//   x *= -1;
// } else if (x > 0 && x < 2) {
//   x ** 2;
// } else {
//   x = 4;
// }
// console.log(x);
// ================================================================

// if17. Yil berilgan (musbat butun son). Berilgan yilda nechta kun borligini
// aniqlovchi programma tuzilsin. Kabisa yilida 366 kun bor, kabisa bo'lmagan yilda
// 365 kun bor. Kabisa yil deb 4 ga karrali yillarga aytiladi. Lekin 100 ga karrali yillar
// ichida faqat 400 ga karrali bo'lganlari kabisa yil hisoblanadi. Masalan 300, 1300 va
// 1900 kabisa yili emas. 1200 va 2000 kabisa yili.

// let yil = 2024;
// let kunlar;

// if ((yil % 4 == 0 && yil % 100 != 0) || yil % 400 == 0) {
//   kunlar = yil * 366;
//   console.log(`Kabisa yili - ${kunlar} kun`);
// } else {
//   kunlar = yil * 365;
//   console.log(`${kunlar} kun`);
// }
// ===================================================================

// if18. 1-999 oraliqdagi sonlar berilgan. Berilgan sonni "ikki xonali juft son", "uch
// xonali toq son" va x.k. ekranga yozadigan programma tuzilsin.

// let n = 999;
// let son1 = 232;
// let son2 = 31;

// if (n >= 1 && n <= 9) {
//   console.log("bir xonali son");
// } else if (n >= 10 && n <= 99) {
//   if (n % 2 === 0) {
//     console.log("ikki xonali juft son");
//   } else {
//     console.log("ikki xonali toq son");
//   }
// } else if (n >= 100 && n <= 999) {
//   if (n % 2 === 0) {
//     console.log("uch xonali juft son");
//   } else {
//     console.log("uch xonali toq son");
//   }
// } else {
//   console.log("1–999 oralig‘idegi son emas");
// }

//CASE
// Case1. K butun soni berilgan. Baho natijalarini chiqaruvchi programma
// tuzing.(1-yomon, 2-qoniqarsiz, 3-qoniqarli, 4-yahshi, 5-a'lo). Agar k soni 1-5
// gacha oraliqqa tegishli bo`lmasa "xato" deb chiqarilsin.
// let k = 4;

// switch (k) {
//   case 1:
//     natija = "yomon";
//     break;
//   case 2:
//     natija = "qoniqarsiz";
//     break;
//   case 3:
//     natija = "qoniqarli";
//     break;
//   case 4:
//     natija = "yaxshi";
//     break;
//   case 5:
//     natija = "a'lo";
//     break;
//   default:
//     natija = "xato";
// }

// console.log(natija);
// -------------------------------------------------------------------------------------------------

// Case2. Oy raqamini berilgan. Kiritilgan oy qaysi faslga tegishli ekanligini
// chiqaruvchi programma tuzilsin. (Masalan: 2 chi oy, "qish")

// let oy = 8;
// let fasl = "";

// switch (oy) {
//   case 12:
//   case 1:
//   case 2:
//     fasl = "qish";
//     break;
//   case 3:
//   case 4:
//   case 5:
//     fasl = "bahor";
//     break;
//   case 6:
//   case 7:
//   case 8:
//     fasl = "yoz";
//     break;
//   case 9:
//   case 10:
//   case 11:
//     fasl = "kuz";
//     break;
//   default:
//     fasl = "xato";
// }

// console.log(` ${oy}-chi oy - ${fasl}`);
// -------------------------------------------------------------------------------------------------

// Case3. Oy raqami berilgan. Shu oyda nechta kun borligini aniqlovchi programma
// tuzilsin.

// let oy = 9;
// let kun;

// switch (oy) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     kun = 31;
//     break;
//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     kun = 30;
//     break;
//   case 2:
//     kun = 29;
//   default:
//     kun = "xato";
// }
// console.log(`${oy} da ${kun} kun bor`);
// -----------------------------------------------------------------------------------------

// Case4. Uzinlik birliklari quyidagi tartibda berilgan. 1-desimetr, 2-kilometr, 3-metr,
// 4-millimeter, 5- santimetr. Uzunlik birligini bildiruvchi son berilgan (1 - 5
// oraliqda) va shu birlikdagi kesma uzunligi berilgan (haqiqiy son). Kesmaning
// uzunligini metrlarda ifodalofchi programma tuzilsin.
// let birlik = 2;
// let uzunlik = 3.5;

// let metr = 0;

// switch (birlik) {
//   case 1:
//     metr = uzunlik / 10;
//     break;
//   case 2:
//     metr = uzunlik * 1000;
//     break;
//   case 3:
//     metr = uzunlik;
//     break;
//   case 4:
//     metr = uzunlik / 1000;
//     break;
//   case 5:
//     metr = uzunlik / 100;
//     break;
//   default:
//     console.log("Xato: birlik raqami kiritildii");
// }

// console.log(`${uzunlik} birligi ${birlik} → ${metr} metr`);
// -----------------------------------------------------------------------------------------

// Case5. Og'irlik birliklari quyidagi tartibda berilgan. 1-kilogramm, 2-milligramm,
// 3-gramm, 4-tonna, 5- sentner. Og'irlik birligini bildiruvchi soni berilgan va shu
// birlikdagi og`irlik qiymati berilgan. Og`irlikni kilogramda ifodalofchi programma
// tuzilsin
// let birlik = 4;
// let ogirlik = 2.5;

// let kg = 0;

// switch(birlik) {
//   case 1:
//     kg = ogirlik;
//     break;
//   case 2:
//     kg = ogirlik / 1_000_000;
//     break;
//   case 3:
//     kg = ogirlik / 1000;
//     break;
//   case 4:
//     kg = ogirlik * 1000;
//     break;
//   case 5:
//     kg = ogirlik * 100;
//     break;
//   default:
//     console.log("Xato: birlik raqami kiritildii");
// }

// console.log(`${ogirlik} birlik ${birlik} → ${kg} kilogramm`);
// --------------------------------------------------------------------------------------

// Case6. Sanani bildiruvchi ikkita butun son berilgan D (kun) va M (oy). (Kabisa
//   bo`lmagan yil sanasi kiritiladi). Berilgan sanani ifodalovchi programma tuzilsin.
//   Kabisa yilida 366 kun, kabisa bo'lmagan yilda 365 kun bor bo'ladi.
// let D = 29;
// let M = 2;
// let kunlarOylik;

// switch(M) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     kunlarOylik = 31;
//     break;
//   case 4: case 6: case 9: case 11:
//     kunlarOylik = 30;
//     break;
//   case 2:
//     kunlarOylik = 28;
//     break;
//   default:
//     kunlarOylik = 0;
// }

// if (kunlarOylik === 0) {
//   console.log("Xato: oy 1–12 oralig‘ida bo‘lishi kerak");
// } else if (D < 1 || D > kunlarOylik) {
//   console.log(`Xato: ${M}-chi oyda ${kunlarOylik} kundan ko‘p bo‘lmaydi`);
// } else {
//   console.log(`Sana: ${D}-chi oy, ${M}-chi oy`);
// }
// ---------------------------------------------------------------------------------------

// let D = 31;
// let M = 12;

// let kunlarOylik;

// switch(M) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     kunlarOylik = 31;
//     break;
//   case 4: case 6: case 9: case 11:
//     kunlarOylik = 30;
//     break;
//   case 2:
//     kunlarOylik = 28;
//     break;
//   default:
//     kunlarOylik = 0;
// }

// if (kunlarOylik === 0 || D < 1 || D > kunlarOylik) {
//   console.log("Xato: noto‘g‘ri kun yoki oy");
// } else {
//   D++;
//   if (D > kunlarOylik) {
//     D = 1;
//     M++;
//     if (M > 12) M = 1;
//   }
//   console.log(`Keyingi sana: ${D}-${M}`);
// }
// ------------------------------------------------------------------------

// let Y = "s";
// let K = 1;

// let yonalish = "";

// switch (Y) {
//   case "s":
//     if (K === 0) yonalish = "s";
//     else if (K === 1) yonalish = "g";
//     else if (K === 2) yonalish = "q";
//     break;
//   case "j":
//     if (K === 0) yonalish = "j";
//     else if (K === 1) yonalish = "q";
//     else if (K === 2) yonalish = "g";
//     break;
//   case "q":
//     if (K === 0) yonalish = "q";
//     else if (K === 1) yonalish = "s";
//     else if (K === 2) yonalish = "j";
//     break;
//   case "g":
//     if (K === 0) yonalish = "g";
//     else if (K === 1) yonalish = "j";
//     else if (K === 2) yonalish = "s";
//     break;
//   default:
//     yonalish = "Xato yonalish";
// }

// console.log(`Yangi yo'nalish: ${yonalish}`);
// -----------------------------------------------------------------------
