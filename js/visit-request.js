const visitSpaces = new Map([
  ["quiet-line", ["Тихая линия", "Петроградский район, м. Горьковская", "390 ₽ / час"]],
  ["window-desk", ["Стол у окна", "Василеостровский район, м. Василеостровская", "320 ₽ / час"]],
  ["room-14", ["Комната 14", "Центральный район, м. Маяковская", "1 200 ₽ / час"]],
  ["liteyny-desk", ["Стол на Литейном", "Центральный район, м. Чернышевская", "450 ₽ / час"]],
  ["fontanka-cabin", ["Кабинет на Фонтанке", "Адмиралтейский район, м. Садовая", "520 ₽ / час"]],
  ["meeting-room", ["Комната для встреч", "Московский район, м. Московская", "950 ₽ / час"]],
]);

const visitParams = new URLSearchParams(location.search);
const visitSpace = visitParams.get("space");
const visitDetails = visitSpaces.get(visitSpace);
if (visitDetails) {
  const [name, area, price] = visitDetails;
  document.querySelector("#visit-space-name").textContent = name;
  document.querySelector("#visit-space-area").textContent = area;
  document.querySelector("#visit-space-price").textContent = price;

  const previousPage = visitParams.get("from") === "home" ? "index.html" : "catalog.html";
  document.querySelector(".visit-back").href = previousPage + "#" + visitSpace;
}

const form = document.querySelector("#visit-form");
const status = document.querySelector("#visit-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  status.textContent = "Данные проверены. В учебном режиме заявка не отправляется.";
});

form.addEventListener("input", () => {
  status.textContent = "";
});

form.querySelector('button[type="submit"]').disabled = false;
