const translations = {
  ar: {
    title: "تقييم المطاعم والمقاهي في الأردن",
    name1: "مطعم اليرموك",
    city1: "المدينة: إربد",
    menu1Title: "قائمة الطعام:",
    menu1: ["منسف - 6 د.أ", "مقلوبة - 4 د.أ", "مشاوي مشكلة - 8 د.أ"],
    name2: "كافيه السلطان",
    city2: "المدينة: عمان",
    menu2Title: "قائمة المشروبات:",
    menu2: ["قهوة عربية - 1.2 د.أ", "ايس لاتيه - 2.5 د.أ", "كيك شوكولاتة - 3 د.أ"],
  },
  en: {
    title: "Restaurant & Café Reviews in Jordan",
    name1: "Al-Yarmouk Restaurant",
    city1: "City: Irbid",
    menu1Title: "Menu:",
    menu1: ["Mansaf - 6 JD", "Maqluba - 4 JD", "Mixed Grill - 8 JD"],
    name2: "Sultan Café",
    city2: "City: Amman",
    menu2Title: "Drinks Menu:",
    menu2: ["Arabic Coffee - 1.2 JD", "Iced Latte - 2.5 JD", "Chocolate Cake - 3 JD"],
  },
  fr: {
    title: "Avis sur les Restaurants et Cafés en Jordanie",
    name1: "Restaurant Al-Yarmouk",
    city1: "Ville : Irbid",
    menu1Title: "Menu :",
    menu1: ["Mansaf - 6 JD", "Maqluba - 4 JD", "Grillade Mixte - 8 JD"],
    name2: "Café Sultan",
    city2: "Ville : Amman",
    menu2Title: "Boissons :",
    menu2: ["Café Arabe - 1.2 JD", "Latte Glacé - 2.5 JD", "Gâteau au Chocolat - 3 JD"],
  },
};

document.getElementById("languageSelect").addEventListener("change", (e) => {
  const lang = e.target.value;
  const t = translations[lang];

  document.getElementById("title").innerText = t.title;
  document.getElementById("name1").innerText = t.name1;
  document.getElementById("city1").innerText = t.city1;
  document.getElementById("menu1Title").innerText = t.menu1Title;
  document.getElementById("menu1").innerHTML = t.menu1.map(i => <li>${i}</li>).join("");

  document.getElementById("name2").innerText = t.name2;
  document.getElementById("city2").innerText = t.city2;
  document.getElementById("menu2Title").innerText = t.menu2Title;
  document.getElementById("menu2").innerHTML = t.menu2.map(i => <li>${i}</li>).join("");
});