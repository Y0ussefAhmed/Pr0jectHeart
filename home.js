// الاسم اللي هيظهر حرف حرف
const nameText = "Gogo";
const textElement = document.querySelector(".heart-text");

// الانتظار بعد رسم القلب (6 ثواني)
const delayBefore = 6000;
let i = 0;

setTimeout(() => {
  const interval = setInterval(() => {
    textElement.textContent += nameText[i];
    i++;
    if (i >= nameText.length) clearInterval(interval);
  }, 300); // سرعة ظهور كل حرف (300ms)
}, delayBefore);
