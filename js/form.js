const form = document.getElementById("listingForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const newListing = {
    id: Date.now(),
    title: document.getElementById("title").value.trim(),
    type: document.getElementById("type").value,
    price: Number(document.getElementById("price").value),
    city: document.getElementById("city").value,
    district: document.getElementById("district").value.trim(),
    rooms: document.getElementById("rooms").value,
    area: Number(document.getElementById("area").value),
    age: Number(document.getElementById("age").value || 0),
    image: "images/house-4.svg",
    description: document.getElementById("description").value.trim(),
    email: document.getElementById("email").value.trim()
  };

  if (newListing.title.length < 5 || newListing.description.length < 15 ||
      newListing.price <= 0 || newListing.area <= 0) {
    message.textContent = "Lütfen alanları doğru şekilde doldurun.";
    return;
  }

  const savedListings = JSON.parse(localStorage.getItem("myListings") || "[]");
  savedListings.push(newListing);
  localStorage.setItem("myListings", JSON.stringify(savedListings));

  message.textContent = "İlanınız başarıyla kaydedildi. İlanlar sayfasında görüntüleyebilirsiniz.";
  form.reset();
});
