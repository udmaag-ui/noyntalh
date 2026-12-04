// 1) Firebase Console → Project settings → Your apps → Web app → "firebaseConfig"-оос хуулж бөглөнө.
//    databaseURL заавал байх ёстой (Realtime Database үүсгэсний дараа гарна).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyA5NT0-ss6JAlInwoU5IOaE9g1AUboGoyw",
  authDomain: "intagrats-hicheel.firebaseapp.com",
  databaseURL: "https://intagrats-hicheel-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "intagrats-hicheel",
  storageBucket: "intagrats-hicheel.firebasestorage.app",
  messagingSenderId: "259207486928",
  appId: "1:259207486928:web:24d455dc60d0162c47edd5"
};

// 2) Бичлэг, зураг хадгалах (үнэгүй, карт шаардахгүй) — cloudinary.com
//    Settings → Upload → Upload presets → Add preset → Signing mode: Unsigned
window.CLOUDINARY = { cloudName: "f3dfqa6g", uploadPreset: "talh_video" };

// Эсвэл Firebase Storage ашиглах бол true болгоно (Blaze төлөвлөгөө шаардана).
window.USE_FIREBASE_STORAGE = false;
