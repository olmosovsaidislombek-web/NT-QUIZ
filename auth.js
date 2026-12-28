// NT QUIZ — Telegram Mini App registration with a Telegram-delivered 4-digit OTP.
// Telegram initData is verified server-side. Never expose bot/service keys in this file.
const SUPABASE_URL = "https://kuzdabpjjqortwwovmgq.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_M5a4uEAeDvgbd-sw47AnJw_QPYAS2Kw";
const TELEGRAM_AUTH_FUNCTION = "telegram-auth";

const statusEl = document.getElementById("status");
const requestButton = document.getElementById("telegramLoginBtn");
const verifyButton = document.getElementById("verifyCodeBtn");
const codePanel = document.getElementById("codePanel");
const codeInput = document.getElementById("telegramCode");
const telegramApp = window.Telegram?.WebApp;

function showStatus(text, type = "") {
  statusEl.textContent = text;
  statusEl.className = "auth-status " + type;
}

if (telegramApp) {
  telegramApp.ready();
  telegramApp.expand();
}

if (!telegramApp || !telegramApp.initData) {
  requestButton.disabled = true;
  showStatus("Bu sahifa Telegram Mini App ichida ochilmagan. @NTQuizProBot botiga qayting, avval /start yuboring, so‘ng Menu → NT QUIZ orqali oching.", "error");
} else {
  showStatus("Avval @NTQuizProBot botiga /start yuborganingizga ishonch hosil qiling. Keyin kod olish tugmasini bosing.");
}

async function callAuth(action, extra = {}) {
  const initData = telegramApp?.initData;
  if (!initData) throw new Error("Telegram ma’lumoti topilmadi. Mini App’ni bot menyusidan qayta oching.");
  const response = await fetch(`${SUPABASE_URL}/functions/v1/${TELEGRAM_AUTH_FUNCTION}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "apikey": SUPABASE_PUBLISHABLE_KEY
    },
    body: JSON.stringify({ action, initData, ...extra })
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.ok) {
    throw new Error(result.error || "So‘rov bajarilmadi. Qayta urinib ko‘ring.");
  }
  return result;
}

requestButton.addEventListener("click", async () => {
  requestButton.disabled = true;
  showStatus("Telegram botga kod yuborilmoqda…");
  try {
    await callAuth("request_code");
    codePanel.hidden = false;
    codeInput.focus();
    showStatus("4 xonali kod @NTQuizProBot botiga yuborildi. Telegram chatini tekshiring.", "ok");
    requestButton.textContent = "📩 Kodni qayta yuborish";
  } catch (error) {
    showStatus(error.message || "Kod yuborishda xatolik yuz berdi.", "error");
  } finally {
    requestButton.disabled = false;
  }
});

verifyButton.addEventListener("click", async () => {
  const code = codeInput.value.trim();
  if (!/^\d{4}$/.test(code)) {
    showStatus("Iltimos, bot yuborgan 4 xonali kodni kiriting.", "error");
    codeInput.focus();
    return;
  }
  verifyButton.disabled = true;
  requestButton.disabled = true;
  showStatus("Kod tekshirilmoqda…");
  try {
    const result = await callAuth("verify_code", { code });
    sessionStorage.setItem("ntQuizTelegramUser", JSON.stringify(result.user));
    showStatus("Kod tasdiqlandi! Profil ochilmoqda…", "ok");
    if (telegramApp?.HapticFeedback) telegramApp.HapticFeedback.notificationOccurred("success");
    window.location.assign("profile.html");
  } catch (error) {
    showStatus(error.message || "Kod tasdiqlanmadi. Qayta urinib ko‘ring.", "error");
    verifyButton.disabled = false;
    requestButton.disabled = false;
  }
});

codeInput.addEventListener("input", () => {
  codeInput.value = codeInput.value.replace(/\D/g, "").slice(0, 4);
});
