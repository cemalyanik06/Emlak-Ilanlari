const comparisonBody = document.getElementById("comparisonBody");
const compareMessage = document.getElementById("compareMessage");
const selectedIds = JSON.parse(localStorage.getItem("compareIds") || "[]");
const selectedListings = selectedIds.map(function(id) {
  return getListings().find(function(item) { return item.id === id; });
}).filter(Boolean);

const rows = [
  ["İlan türü", item => item.type],
  ["Fiyat", item => formatPrice(item.price)],
  ["Şehir", item => item.city],
  ["İlçe", item => item.district],
  ["Oda sayısı", item => item.rooms],
  ["Alan", item => item.area + " m²"],
  ["Bina yaşı", item => (item.age ?? "-") + " yıl"]
];

selectedListings.forEach(function(item, index) {
  document.getElementById("heading" + index).textContent = item.title;
});
for (let i = selectedListings.length; i < 3; i++) {
  document.getElementById("heading" + i).textContent = "İlan seçilmedi";
}

rows.forEach(function(row) {
  const tr = document.createElement("tr");
  let html = `<td>${row[0]}</td>`;
  for (let i = 0; i < 3; i++) {
    html += `<td>${selectedListings[i] ? row[1](selectedListings[i]) : "-"}</td>`;
  }
  tr.innerHTML = html;
  comparisonBody.appendChild(tr);
});

if (selectedListings.length === 0) {
  compareMessage.textContent = "Henüz ilan eklenmedi. İlanlar sayfasından bir ilan seçip detay sayfasındaki 'Karşılaştırmaya Ekle' düğmesine basın.";
} else {
  compareMessage.textContent = selectedListings.length + " ilan karşılaştırılıyor.";
}

document.getElementById("clearCompare").addEventListener("click", function() {
  localStorage.removeItem("compareIds");
  window.location.reload();
});
