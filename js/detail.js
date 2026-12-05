const params = new URLSearchParams(window.location.search);
const listingId = Number(params.get("id"));
const listing = getListings().find(function(item) { return item.id === listingId; });
const detailContainer = document.getElementById("detailContainer");

if (!listing) {
  detailContainer.innerHTML = "<p class='empty-message'>Aradığınız ilan bulunamadı. <a href='index.html'>İlanlara dönün.</a></p>";
} else {
  detailContainer.innerHTML = `
    <div class="detail-layout">
      <div><img class="detail-image" src="${listing.image || 'images/house-1.svg'}" alt="${listing.title}"></div>
      <section class="detail-info">
        <span class="tag">${listing.type}</span>
        <h1>${listing.title}</h1>
        <p class="location">📍 ${listing.district}, ${listing.city}</p>
        <p class="price">${formatPrice(listing.price)}</p>
        <div class="detail-specs">
          <div>Oda sayısı<strong>${listing.rooms}</strong></div>
          <div>Alan<strong>${listing.area} m²</strong></div>
          <div>Bina yaşı<strong>${listing.age ?? '-'} yıl</strong></div>
          <div>İlan türü<strong>${listing.type}</strong></div>
        </div>
        <p class="detail-description">${listing.description}</p>
        <div class="detail-buttons">
          <button class="button" id="addCompare" type="button">Karşılaştırmaya Ekle</button>
          <a class="button button-light" href="add-listing.html">İlan Verme Formu</a>
        </div>
        <p id="detailMessage" class="form-message" aria-live="polite"></p>
      </section>
    </div>`;

  document.getElementById("addCompare").addEventListener("click", function() {
    let selected = JSON.parse(localStorage.getItem("compareIds") || "[]");
    if (selected.includes(listing.id)) {
      document.getElementById("detailMessage").textContent = "Bu ilan zaten karşılaştırmada.";
    } else if (selected.length >= 3) {
      document.getElementById("detailMessage").textContent = "En fazla 3 ilan karşılaştırabilirsiniz.";
    } else {
      selected.push(listing.id);
      localStorage.setItem("compareIds", JSON.stringify(selected));
      document.getElementById("detailMessage").textContent = "İlan karşılaştırmaya eklendi.";
    }
  });
}
