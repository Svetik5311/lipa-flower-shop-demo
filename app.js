const shop = window.flowerShop;
const form = document.querySelector("form");
const bouquetField = form.elements.bouquet;
const status = form.querySelector(".status");
const rubles = new Intl.NumberFormat("ru-RU", { style: "currency", currency: "RUB", maximumFractionDigits: 0 });

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

document.title = shop.brand + " — цветочная студия";
document.querySelectorAll("[data-brand]").forEach(node => { node.textContent = shop.brand; });
document.querySelector("[data-hero-label]").textContent = shop.hero.label;
document.querySelector("[data-hero-title]").textContent = shop.hero.title;
document.querySelector("[data-hero-text]").textContent = shop.hero.text;
Object.assign(document.querySelector("[data-hero-image]"), { src: shop.hero.image, alt: shop.hero.alt });

const catalog = document.querySelector("[data-catalog]");
for (const product of shop.products) {
  const card = element("article", "", "product");
  const image = document.createElement("img");
  Object.assign(image, { src: product.image, alt: product.alt, loading: "lazy", width: 627, height: 627 });
  const details = element("div", "", "product-details");
  const action = element("a", "Выбрать", "pick");
  action.href = "#request";
  action.setAttribute("aria-label", "Выбрать букет «" + product.name + "»");
  action.addEventListener("click", () => {
    bouquetField.value = product.name;
    status.hidden = true;
    requestAnimationFrame(() => form.elements.name.focus({ preventScroll: true }));
  });
  const price = element("div", "", "price");
  price.append(element("strong", rubles.format(product.price)), action);
  details.append(element("h3", product.name), element("p", product.description), price);
  card.append(image, details);
  catalog.append(card);
  bouquetField.add(new Option(product.name, product.name));
}

const benefits = document.querySelector("[data-benefits]");
for (const benefit of shop.benefits) {
  const card = element("article", "", "benefit");
  const icon = element("span", benefit.icon, "benefit-icon");
  icon.setAttribute("aria-hidden", "true");
  card.append(icon, element("h3", benefit.title), element("p", benefit.text));
  benefits.append(card);
}

const reviews = document.querySelector("[data-reviews]");
for (const review of shop.reviews) {
  const card = element("figure", "", "review");
  card.append(element("blockquote", "«" + review.text + "»"), element("figcaption", review.author));
  reviews.append(card);
}

const steps = document.querySelector("[data-steps]");
for (const step of shop.steps) {
  const item = element("li", "");
  item.append(element("h3", step.title), element("p", step.text));
  steps.append(item);
}

form.elements.phone.addEventListener("input", event => event.target.setCustomValidity(""));
form.addEventListener("input", () => { status.hidden = true; });
form.addEventListener("submit", event => {
  event.preventDefault();
  const phone = form.elements.phone;
  if (phone.value.replace(/[^0-9]/g, "").length < 7) {
    phone.setCustomValidity("Введите телефон с кодом города или страны.");
    phone.reportValidity();
    return;
  }
  const channel = form.elements.channel.value;
  status.hidden = false;
  status.textContent = "Демо-заявка оформлена. Канал — " + channel + ". Данные не отправлены.";
});
