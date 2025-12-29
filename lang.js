const LANG = {
  en: {title:"NEXORA AI", subtitle:"AI Video, Image & Game", preview:"Preview", pay:"Pay with TON / USDT", generate:"Generate"},
  am: {title:"NEXORA AI", subtitle:"የቪዲዮ፣ ምስል እና ጨዋታ AI", preview:"አሳይ", pay:"TON / USDT ክፍያ", generate:"ፍጠር"},
  es: {title:"NEXORA AI", subtitle:"Creador IA de Video, Imagen y Juego", preview:"Vista previa", pay:"Pagar TON / USDT", generate:"Generar"},
  fr: {title:"NEXORA AI", subtitle:"Créateur IA Vidéo, Image et Jeu", preview:"Aperçu", pay:"Payer TON / USDT", generate:"Générer"}
};

let currentLang = localStorage.getItem("lang") || "en";

function setLang(lang){
  currentLang = lang;
  localStorage.setItem("lang", lang);
  document.getElementById("title").innerText = LANG[lang].title;
  document.getElementById("sub").innerText = LANG[lang].subtitle;
  document.getElementById("generateBtn").innerText = LANG[lang].generate;
  document.getElementById("payBtn").innerText = LANG[lang].pay;
}
window.onload = () => setLang(currentLang);