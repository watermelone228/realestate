async function loadProperties() {
  const list = document.getElementById("properties-list");
  list.innerHTML = "Загрузка...";

  try {
    const res = await fetch("/api/properties");
    const data = await res.json();

    if (!data || data.length === 0) {
      list.innerHTML = "<p>Объявлений пока нет.</p>";
      return;
    }

    renderProperties(data);

    // Вешаем события для фильтров
    document.getElementById("search").addEventListener("input", () => filterProperties(data));
    document.getElementById("typeFilter").addEventListener("change", () => filterProperties(data));
    document.getElementById("priceMin").addEventListener("input", () => filterProperties(data));
    document.getElementById("priceMax").addEventListener("input", () => filterProperties(data));
    document.getElementById("resetFilters").addEventListener("click", () => {
      document.getElementById("search").value = "";
      document.getElementById("typeFilter").value = "";
      document.getElementById("priceMin").value = "";
      document.getElementById("priceMax").value = "";
      renderProperties(data);
    });

  } catch (e) {
    console.error(e);
    list.innerHTML = "<p class='error'>Ошибка загрузки</p>";
  }
}

function filterProperties(all) {
  const search = document.getElementById("search").value.toLowerCase();
  const type = document.getElementById("typeFilter").value;
  const min = parseInt(document.getElementById("priceMin").value) || 0;
  const max = parseInt(document.getElementById("priceMax").value) || Infinity;

  const filtered = all.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search) || p.description.toLowerCase().includes(search);
    const matchesType = type ? p.type === type : true;
    const matchesPrice = p.price >= min && p.price <= max;
    return matchesSearch && matchesType && matchesPrice;
  });

  renderProperties(filtered);
}

function renderProperties(arr) {
  const list = document.getElementById("properties-list");
  list.innerHTML = "";

  if (arr.length === 0) {
    list.innerHTML = "<p>Ничего не найдено по фильтрам.</p>";
    return;
  }

  arr.forEach(p => {
    const card = document.createElement("div");
    card.className = "property-card";

    card.innerHTML = `
      <img src="${p.images?.[0]?.file_path || '/img/placeholder.jpg'}" alt="${p.title}">
      <h3>${p.title}</h3>
      <p class="desc">${p.description.substring(0, 80)}...</p>
      <p class="price">₽ ${p.price.toLocaleString()}</p>
      <p class="meta">${p.bedrooms} комн • ${p.area} м² • ${p.type}</p>
      <a class="btn" href="/property/${p.id}">Подробнее</a>
    `;

    list.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", loadProperties);
