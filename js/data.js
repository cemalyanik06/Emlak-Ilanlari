// Sitede kullanılan örnek emlak ilanları
const defaultListings = [
  { id: 1, title: "Geniş ve Ferah 3+1 Daire", type: "Satılık", price: 3250000, city: "Adana", district: "Çukurova", rooms: "3+1", area: 145, age: 4, image: "images/house-1.svg", description: "Aydınlık odalara sahip, aile yaşamına uygun dairemiz merkezi konumdadır. Alışveriş noktalarına ve toplu taşımaya yakındır." },
  { id: 2, title: "Merkezi Konumda 2+1 Daire", type: "Kiralık", price: 18500, city: "Ankara", district: "Çankaya", rooms: "2+1", area: 105, age: 8, image: "images/house-2.svg", description: "Ulaşım imkanlarına yakın, bakımlı ve kullanışlı daire. Mutfak ve salonu geniştir." },
  { id: 3, title: "Deniz Manzaralı 4+1 Daire", type: "Satılık", price: 5900000, city: "İzmir", district: "Karşıyaka", rooms: "4+1", area: 180, age: 2, image: "images/house-3.svg", description: "Deniz manzaralı, yeni binada bulunan geniş daire. Balkonundan güzel bir manzara sunar." },
  { id: 4, title: "Ulaşımı Kolay 1+1 Daire", type: "Kiralık", price: 14500, city: "İstanbul", district: "Kadıköy", rooms: "1+1", area: 70, age: 6, image: "images/house-4.svg", description: "Tek yaşayanlar ve öğrenciler için uygun, toplu taşımaya yakın daire." },
  { id: 5, title: "Bahçeli Müstakil Ev", type: "Satılık", price: 4750000, city: "Adana", district: "Sarıçam", rooms: "4+1", area: 210, age: 10, image: "images/house-1.svg", description: "Bahçeli ve sakin bir bölgede yer alan müstakil ev. Geniş aileler için uygundur." },
  { id: 6, title: "Yeni Binada 2+1 Daire", type: "Kiralık", price: 22000, city: "Ankara", district: "Yenimahalle", rooms: "2+1", area: 115, age: 1, image: "images/house-2.svg", description: "Yeni binada, temiz ve aydınlık daire. Günlük ihtiyaç noktalarına yakındır." }
];

function getListings() {
  const saved = JSON.parse(localStorage.getItem("myListings") || "[]")
    .map(function(item) { return { ...item, isUserListing: true }; });
  return defaultListings.concat(saved);
}

function formatPrice(price) {
  return Number(price).toLocaleString("tr-TR") + " TL";
}
