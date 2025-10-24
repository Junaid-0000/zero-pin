// ==========================
// 1️⃣ প্রোফাইল লোগো প্রিভিউ
// ==========================
const profileInput = document.getElementById("profileInput");
const profilePreview = document.getElementById("profilePreview");

if (profileInput && profilePreview) {
  profileInput.addEventListener("change", function () {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        profilePreview.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  });
}

// ==========================
// 2️⃣ অর্ডার ফর্ম সাবমিশন (Popup সহ)
// ==========================
const orderForm = document.querySelector("form");

if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault(); // রিফ্রেশ বন্ধ

    // পপআপ দেখাও
    showPopup("✅ আপনার অর্ডার গ্রহণ করা হয়েছে! আমাদের টিম শীঘ্রই যোগাযোগ করবে।");

    // ফর্ম রিসেট
    orderForm.reset();
  });
}

// ==========================
// 3️⃣ স্মার্ট পপআপ ফাংশন
// ==========================
function showPopup(message) {
  const popup = document.createElement("div");
  popup.className = "popup";
  popup.textContent = message;

  document.body.appendChild(popup);

  // কিছু সময় পর popup অদৃশ্য করে দাও
  setTimeout(() => {
    popup.classList.add("hide");
    setTimeout(() => popup.remove(), 500);
  }, 3500);
}

// ==========================
// 4️⃣ স্ক্রল করলে হেডার ইফেক্ট
// ==========================
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});
