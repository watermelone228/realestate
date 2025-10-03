document.addEventListener("DOMContentLoaded", async () => {
  const id = new URLSearchParams(window.location.search).get("id");
  const container = document.getElementById("propertyDetails");

  try {
    const res = await fetch(`/api/properties/${id}`);
    const result = await res.json();
    if (!result.success || !result.data) throw new Error("Нет данных");

    const p = result.data;
    const img = p.image ? `/uploads/${p.image}` : "https://via.placeholder.com/500x300?text=Нет+фото";

    container.innerHTML = `
      <div class="bg-white p-6 rounded-lg shadow">
        <img src="${img}" alt="${p.title}" class="w-full h-64 object-cover rounded mb-4">
        <h2 class="text-2xl font-bold mb-2">${p.title}</h2>
        <p class="mb-4">${p.description}</p>
        <ul class="space-y-1 text-gray-700">
          <li><strong>Цена:</strong> ₽ ${Number(p.price).toLocaleString("ru-RU")}</li>
          <li><strong>Комнат:</strong> ${p.bedrooms || "-"}</li>
          <li><strong>Площадь:</strong> ${p.area || "-"} м²</li>
          <li><strong>Тип жилья:</strong> ${p.type}</li>
          <li><strong>Статус:</strong> ${p.status}</li>
          <li><strong>Дата добавления:</strong> ${new Date(p.created_at).toLocaleDateString("ru-RU")}</li>
        </ul>
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<p class="text-red-500">Ошибка загрузки</p>`;
  }
});
