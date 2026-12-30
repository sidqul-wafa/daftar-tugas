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
  const hapus = document.createElement("button");

  centang.type = "checkbox";
  tulisan.textContent = " " + teks;
  centang.addEventListener("change", function () {
    item.classList.toggle("selesai", centang.checked);
  });

  hapus.type = "button";
  hapus.textContent = "Hapus";
  hapus.addEventListener("click", function () {
    item.remove();
  });

  label.append(centang, tulisan);
  item.append(label, " ", hapus);
  daftar.append(item);

  isian.value = "";
  isian.focus();
});