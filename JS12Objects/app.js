const data = {
  p01: {
    name: "უსადენო ყურსასმენი",
    category: "აუდიო",
    description: "დახურული ყურსასმენი ხმაურის ჩახშობით. ერთი დატენვა — 30 საათი მუსიკა.",
    price: 249,
    rating: 4.7,
    stock: 8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=450&fit=crop"
  },
  p02: {
    name: "უსადენო ყურის ღილაკები",
    category: "აუდიო",
    description: "კომპაქტური ყუთი-დამტენით. წყალგამძლეა — ვარჯიშისთვისაც გამოდგება.",
    price: 129,
    rating: 4.4,
    stock: 15,
    image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&h=450&fit=crop"
  },
  p03: {
    name: "ჭკვიანი საათი",
    category: "გაჯეტები",
    description: "პულსი, ნაბიჯები და შეტყობინებები მაჯაზე. ორი დღე მუშაობს ერთი დატენვით.",
    price: 699,
    rating: 4.8,
    stock: 5,
    image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&h=450&fit=crop"
  },
  p04: {
    name: "მსუბუქი ლეპტოპი",
    category: "კომპიუტერები",
    description: "14 დიუმიანი ეკრანი, 16 GB მეხსიერება და მხოლოდ 1,3 კგ — სასწავლად და სამუშაოდ.",
    price: 2899,
    rating: 4.6,
    stock: 3,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=450&fit=crop"
  },
  p05: {
    name: "პლანშეტი სტილუსით",
    category: "კომპიუტერები",
    description: "11 დიუმიანი ეკრანი და სტილუსი — ჩანაწერებისთვის, ხატვისა და ფილმებისთვის.",
    price: 1499,
    rating: 4.5,
    stock: 0,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=450&fit=crop"
  },
  p06: {
    name: "სმარტფონი",
    category: "ტელეფონები",
    description: "6,1 დიუმიანი ეკრანი, ორმაგი კამერა და 128 GB მეხსიერება.",
    price: 1899,
    rating: 4.6,
    stock: 12,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=450&fit=crop"
  },
  p07: {
    name: "უსადენო კლავიატურა",
    category: "კომპიუტერები",
    description: "თხელი და მშვიდი. ერთდროულად სამ მოწყობილობას უკავშირდება.",
    price: 189,
    rating: 4.3,
    stock: 20,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&h=450&fit=crop"
  },
  p08: {
    name: "უსადენო მაუსი",
    category: "კომპიუტერები",
    description: "ერგონომიული ფორმა და ჩუმი ღილაკები. ერთ ბატარეაზე 6 თვე მუშაობს.",
    price: 79,
    rating: 4.2,
    stock: 0,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&h=450&fit=crop"
  },
  p09: {
    name: "სათამაშო ჯოისტიკი",
    category: "თამაშები",
    description: "ვიბრაციით და დამტენი კაბელით — კომპიუტერისა და კონსოლისთვის.",
    price: 219,
    rating: 4.7,
    stock: 9,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=600&h=450&fit=crop"
  },
  p10: {
    name: "მყისიერი ფოტოაპარატი",
    category: "ფოტო",
    description: "სურათი გადაღებისთანავე იბეჭდება — წვეულებისა და მოგზაურობისთვის.",
    price: 349,
    rating: 4.5,
    stock: 6,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&h=450&fit=crop"
  },
  p11: {
    name: "დრონი კამერით",
    category: "ფოტო",
    description: "4K ვიდეო ჰაერიდან, 25 წუთი ფრენა და ავტომატური დაბრუნება.",
    price: 1299,
    rating: 4.4,
    stock: 2,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=450&fit=crop"
  },
  p12: {
    name: "ქალაქის ზურგჩანთა",
    category: "აქსესუარები",
    description: "წყალგამძლე ქსოვილი და ცალკე განყოფილება 15 დიუმიანი ლეპტოპისთვის.",
    price: 159,
    rating: 4.6,
    stock: 14,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=450&fit=crop"
  }
};

// მისია 1

console.log("----------------------------");
console.log("მისია 1");
console.log("----------------------------");

console.log("1");
console.log(data.p03.name + ",", data.p03.price);


console.log("2");
for (const id in data) {
    console.log(data[id].name, data[id].price)
};


console.log("3");

let total = 0;
let count = 0;
let maxprice = 0;
let maxname = "";

for (const id in data) {
  total += data[id].price;
  count++;

  if (data[id].price > maxprice) {
    maxprice = data[id].price;
    maxname = data[id].name;
  }
};

console.log("საშუალო ფასი", total / count);
console.log("ყველაზე ძვირი", maxname, maxprice);

// მისია 2

const emptycard = document.querySelector(".card");
const cardContent = emptycard.innerHTML;

for (const id in data) {
  const product = data[id];

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = cardContent;
  emptycard.remove();

  card.querySelector(".card-image").src = product.image;
  card.querySelector(".card-image").alt = product.name;
  card.querySelector(".card-category").textContent = product.category;
  card.querySelector(".card-name").textContent = product.name;
  card.querySelector(".card-description").textContent = product.description;
  card.querySelector(".card-price").textContent = product.price + " ₾";
  card.querySelector(".card-rating").textContent = "★ " + product.rating;

  if (product.stock === 0) {
  card.querySelector(".card-stock").textContent = "არ არის მარაგში";
  card.querySelector(".card-stock").style.color = "red";
  card.classList.add("out-of-stock");
  }
  document.body.appendChild(card);
};

