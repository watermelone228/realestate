document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("propertyForm");
  const list = document.getElementById("propertiesList");

  async function loadProperties() {
    try {
      const res = await fetch("/api/properties");
      const result = await res.json();

      list.innerHTML = "";

      const properties = result.data || [];
      if (!result.success || properties.length === 0) {
        list.innerHTML = '<p class="text-gray-500">Объявлений нет</p>';
        return;
      }

      properties.forEach(p => {
        const img = p.image
          ? `/uploads/${p.image}`
          : "https://via.placeholder.com/400x250?text=Нет+фото";

        const card = document.createElement("div");
        card.className = "bg-white p-4 rounded-lg shadow flex gap-4 items-center";

        card.innerHTML = `
          <img src="${img}" alt="${p.title}" class="w-32 h-24 object-cover rounded border">
          <div class="flex-grow">
            <h3 class="font-semibold">${p.title}</h3>
            <p class="text-sm text-gray-600">${p.type || '-'}, ${p.area || '-'} м², ${p.bedrooms || '-'} комн.</p>
            <p class="font-bold text-blue-600">₽ ${Number(p.price).toLocaleString("ru-RU")}</p>
            <p class="text-xs text-gray-500">Статус: ${p.status}</p>
          </div>
          <button data-id="${p.id}" class="deleteBtn bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Удалить</button>
        `;
        list.appendChild(card);
      });

      document.querySelectorAll(".deleteBtn").forEach(btn =>
        btn.addEventListener("click", async e => {
          const id = e.target.dataset.id;
          if (confirm("Удалить объявление?")) {
            const del = await fetch(`/api/properties/${id}`, { method: "DELETE" });
            const res = await del.json();
            if (res.success) {
              loadProperties();
            } else {
              alert("Ошибка удаления: " + res.error);
            }
          }
        })
      );
    } catch (err) {
      list.innerHTML = '<p class="text-red-500">Ошибка загрузки объявлений</p>';
    }
  }

  if (form) {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const formData = new FormData(form);

      try {
        const res = await fetch("/api/properties", { method: "POST", body: formData });
        const data = await res.json();
        if (data.success) {
          form.reset();
          loadProperties();
        } else {
          alert("Ошибка: " + (data.error || "Не удалось сохранить"));
        }
      } catch {
        alert("Ошибка при отправке данных");
      }
    });
  }

  loadProperties();
});
