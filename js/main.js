const listingContainer = document.getElementById("listingContainer");
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");
const cityFilter = document.getElementById("cityFilter");
const emptyMessage = document.getElementById("emptyMessage");

function showListings() {
  const searchText = searchInput.value.toLocaleLowerCase("tr-TR");
  const selectedType = typeFilter.value;
  const selectedCity = cityFilter.value;

  const filtered = getListings().filter(function(item) {
    const text = (item.title + " " + item.city + " " + item.district).toLocaleLowerCase("tr-TR");
    return text.includes(searchText) &&
      (selectedType === "" || item.type === selectedType) &&
      (selectedCity === "" || item.city === selectedCity);
  });

  listingContainer.innerHTML = "";
  filtered.forEach(function(item) {
    const card = document.createElement("article");
    card.className = "listing-card";
    card.innerHTML = `
      <img src="${item.image || 'images/house-1.svg'}" alt="${item.title}">
      <div class="card-content">
        <span class="tag">${item.type}</span>
        <h3>${item.title}</h3>
        <p class="location">📍 ${item.district}, ${item.city}</p>
        <p class="price">${formatPrice(item.price)}</p>
        <div class="card-meta"><span>${item.rooms}</span><span>${item.area} m²</span><span>${item.age ?? '-'} yaş</span></div>
        <a class="card-button" href="detail.html?id=${item.id}">İlan Detayını Gör</a>
        ${item.isUserListing ? `<button class="delete-button" data-id="${item.id}" type="button">İlanı Sil</button>` : ""}
      </div>`;
    listingContainer.appendChild(card);
  });

  // Sadece kullanıcının eklediği ilanlar silinebilir.
  listingContainer.querySelectorAll(".delete-button").forEach(function(button) {
    button.addEventListener("click", function() {
      const id = Number(button.dataset.id);
      if (confirm("Bu ilanı silmek istediğinize emin misiniz?")) {
        const saved = JSON.parse(localStorage.getItem("myListings") || "[]");
        localStorage.setItem("myListings", JSON.stringify(
          saved.filter(function(item) { return item.id !== id; })
        ));
        const compareIds = JSON.parse(localStorage.getItem("compareIds") || "[]");
        localStorage.setItem("compareIds", JSON.stringify(
          compareIds.filter(function(itemId) { return itemId !== id; })
        ));
        showListings();
      }
    });
  });

  emptyMessage.classList.toggle("hidden", filtered.length !== 0);
}

searchInput.addEventListener("input", showListings);
typeFilter.addEventListener("change", showListings);
cityFilter.addEventListener("change", showListings);
showListings();
