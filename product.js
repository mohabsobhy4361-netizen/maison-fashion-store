// اختيار اللون
const colorButtons = document.querySelectorAll(".color-btn");
const mainImage = document.getElementById("mainImage");

colorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    colorButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    mainImage.style.background = btn.dataset.color;
  });
});

// اختيار المقاس
const sizeButtons = document.querySelectorAll(".size-btn");
sizeButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    sizeButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// الكمية
let quantity = 1;
const qtyEl = document.getElementById("qty");

document.getElementById("plus").addEventListener("click", () => {
  quantity++;
  qtyEl.textContent = quantity;
});

document.getElementById("minus").addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    qtyEl.textContent = quantity;
  }
});

// الاختيارات الحالية
function getSelections() {
  return {
    color: document.querySelector(".color-btn.active").dataset.color,
    size: document.querySelector(".size-btn.active").textContent,
  };
}

// أضف للسلة
document.querySelector(".btn-primary").addEventListener("click", () => {
  const { color, size } = getSelections();
  addToCart({
    id: "coat-001",
    name: "معطف صوف طويل",
    price: 1450,
    color,
    size,
    quantity,
  });
  alert("اتضاف للسلة ✓");
});

// TRY IT ON: بيفتح صفحة الكاميرا
document.querySelector(".btn-tryon").addEventListener("click", () => {
  const { color, size } = getSelections();
  const params = new URLSearchParams({ name: "معطف صوف طويل", color, size });
  window.location.href = `tryon.html?${params}`;
});
