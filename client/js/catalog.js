document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year2').textContent = new Date().getFullYear();

  const catalogEl = document.getElementById('catalog');
  const search = document.getElementById('search');
  const type = document.getElementById('type');
  const priceFrom = document.getElementById('priceFrom');
  const priceTo = document.getElementById('priceTo');
  const resetBtn = document.getElementById('resetFilters');

  let allProps = [];

  async function load() {
    try {
      const res = await fetch('/api/properties');
      const data = await res.json();

      if (!data.success) throw new Error('Ошибка API');

      allProps = data.data;
      render(allProps);
    } catch (e) {
      catalogEl.innerHTML = '<p class="text-red-500 text-center">Ошибка загрузки объявлений</p>';
    }
  }

  function render(list) {
    if (!list || !list.length) {
      catalogEl.innerHTML = '<p class="text-gray-500 text-center">Объявлений пока нет</p>';
      return;
    }

    catalogEl.innerHTML = list.map(p => {
      const img = p.image
        ? `/uploads/${p.image}`
        : "https://via.placeholder.com/400x250?text=Нет+фото";

      return `
        <div class="bg-white rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col">
          <img src="${img}" alt="${escape(p.title)}" class="h-48 w-full object-cover rounded mb-4">
          <h3 class="font-bold text-lg mb-1">${escape(p.title)}</h3>
          <p class="text-sm text-gray-600 mb-2">${escape((p.description || '').slice(0,120))}...</p>
          <div class="flex justify-between items-center mt-auto">
            <div class="font-semibold text-blue-600">₽ ${Number(p.price).toLocaleString('ru-RU')}</div>
            <div class="text-sm text-gray-500">${p.bedrooms || '-'} комн • ${p.area || '-'} м²</div>
          </div>
          <a href="/property.html?id=${p.id}" class="mt-3 inline-block bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm text-center">Подробнее</a>
        </div>
      `;
    }).join('');
  }

  function applyFilters() {
    const q = (search.value || '').trim().toLowerCase();
    const t = type.value;
    const from = Number(priceFrom.value) || 0;
    const to = Number(priceTo.value) || Infinity;

    const filtered = allProps.filter(p => {
      const title = (p.title || '').toLowerCase();
      const desc = (p.description || '').toLowerCase();
      const matchesQ = !q || title.includes(q) || desc.includes(q);
      const matchesT = !t || (p.type === t);
      const price = Number(p.price) || 0;
      const matchesP = price >= from && price <= to;
      return matchesQ && matchesT && matchesP;
    });
    render(filtered);
  }

  [search, priceFrom, priceTo].forEach(el => el.addEventListener('input', applyFilters));
  type.addEventListener('change', applyFilters);
  resetBtn.addEventListener('click', () => {
    search.value=''; type.value=''; priceFrom.value=''; priceTo.value='';
    render(allProps);
  });

  load();
});

function escape(s=''){ 
  return String(s).replace(/[&<>"'`]/g, c=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'
  }[c])); 
}
