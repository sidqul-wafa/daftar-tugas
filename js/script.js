const form = document.getElementById("form");
const isian = document.getElementById("isian");
const daftar = document.getElementById("daftar");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const teks = isian.value.trim();
  if (teks === "") return;

  const item = document.createElement("li");
  const label = document.createElement("label");
  const centang = document.createElement("input");
  const tulisan = document.createElement("span");

  centang.type = "checkbox";
  tulisan.textContent = " " + teks;
  centang.addEventListener("change", function () {
    item.classList.toggle("selesai", centang.checked);
  });

  label.append(centang, tulisan);
  item.append(label);
  daftar.append(item);

  isian.value = "";
  isian.focus();
});
