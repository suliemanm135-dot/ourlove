/* ==============================
   إعدادات الموقع - غيّرها من هنا
   ============================== */
const SITE_PASSWORD = "ourlove2026"; // غيّر كلمة المرور بين علامتي التنصيص

const lockScreen = document.getElementById("lockScreen");
const siteContent = document.getElementById("siteContent");
const passwordForm = document.getElementById("passwordForm");
const passwordInput = document.getElementById("passwordInput");
const passwordMessage = document.getElementById("passwordMessage");

// فتح الموقع بعد إدخال كلمة المرور الصحيحة
passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredPassword = passwordInput.value;

  if (enteredPassword === SITE_PASSWORD) {
    passwordMessage.textContent = "";
    lockScreen.classList.add("unlocking");
    lockScreen.animate(
      [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.025)" }],
      { duration: 420, easing: "ease", fill: "forwards" }
    ).onfinish = () => {
      lockScreen.hidden = true;
      siteContent.hidden = false;
      document.body.classList.remove("locked");
      window.scrollTo({ top: 0, behavior: "instant" });
      startHearts();
      revealObserver?.observe(document.body);
    };
  } else {
    passwordMessage.textContent = "الباسورد مش مظبوط… جرّبي تاني ❤️";
    passwordInput.value = "";
    passwordInput.focus();
    passwordInput.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(0)" }],
      { duration: 260 }
    );
  }
});

// ظهور العناصر بهدوء أثناء النزول في الصفحة
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

if (revealObserver) {
  document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));
} else {
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("visible"));
}

// قلوب خفيفة متحركة في الخلفية
function createHeart() {
  const layer = document.getElementById("hearts-layer");
  if (!layer || siteContent.hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${11 + Math.random() * 15}px`;
  heart.style.setProperty("--drift", `${Math.round(Math.random() * 100 - 50)}px`);
  heart.style.animationDuration = `${7 + Math.random() * 5}s`;
  layer.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
}

let heartsTimer = null;
function startHearts() {
  if (heartsTimer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  heartsTimer = window.setInterval(createHeart, 950);
}

// تكبير الصور في نافذة مستقلة
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.querySelector("img").alt;
    lightboxCaption.textContent = card.dataset.caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  });
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

// رسالة المفاجأة في آخر الموقع
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
surpriseButton.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseButton.textContent = "♥";
  surpriseButton.disabled = true;
  surpriseButton.style.opacity = "0.8";
});

// البداية: قفل الصفحة لحد إدخال الباسورد
 document.body.classList.add("locked");
passwordInput.focus({ preventScroll: true });
