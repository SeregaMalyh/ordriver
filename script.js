let currentCategory = 'all';
let currentBrand = 'all';

function getUniqueBrands() {
  return [...new Set(cars.map(c => c.brand))].sort();
}

function renderBrandSelect() {
  const select = document.getElementById('brandFilter');
  if (!select) return;
  select.innerHTML = '<option value="all">Все марки</option>' +
    getUniqueBrands().map(b => `<option value="${b}">${b}</option>`).join('');
}

function filterCars() {
  let filtered = [...cars];
  if (currentCategory !== 'all') filtered = filtered.filter(c => c.category === currentCategory);
  if (currentBrand !== 'all') filtered = filtered.filter(c => c.brand === currentBrand);
  return filtered;
}

function renderCars() {
  const arr = filterCars();
  const grid = document.getElementById('carGrid');
  if (!grid) return;
  if (arr.length === 0) {
    grid.innerHTML = `<div class="no-results"><i class="fas fa-car-side" style="font-size:40px; color:#e11b22;"></i><h3>Автомобили не найдены</h3><p>Измените параметры фильтрации</p></div>`;
    return;
  }
  grid.innerHTML = arr.map(car => `
    <div class="car-card">
      <div class="car-img" style="background-image: url('${car.img}'); background-size: cover; background-position: center;">
        ${car.badge ? `<span class="car-badge">${car.badge}</span>` : ''}
      </div>
      <div class="car-info">
        <div class="car-name">${car.name}</div>
        <div class="car-brand">${car.brand} · ${car.category === 'SUV' ? 'Внедорожник' : (car.category === 'Sedan' ? 'Седан' : 'Кроссовер')}</div>
        <div class="car-specs">
          <span><i class="fas fa-gas-pump"></i> ${car.specs.fuel}</span>
          <span><i class="fas fa-cog"></i> ${car.specs.transmission}</span>
          <span><i class="fas fa-calendar"></i> ${car.specs.year}</span>
        </div>
        <div class="car-price">${car.price} ₽ <small>/ сутки</small></div>
        <div class="car-actions">
          <button class="btn" onclick="openModalWithCar('${car.name}')">Забронировать</button>
          <button class="btn-outline btn" onclick="showCarDetails(${car.id})">Подробнее</button>
        </div>
      </div>
    </div>
  `).join('');
}

function updateFilters() {
  renderCars();
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if ((btn.dataset.category === currentCategory) || (btn.dataset.category === 'all' && currentCategory === 'all')) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  const brandSelect = document.getElementById('brandFilter');
  if (brandSelect) brandSelect.value = currentBrand;
}

function resetFilters() {
  currentCategory = 'all';
  currentBrand = 'all';
  updateFilters();
}

window.openModalWithCar = function(carName) {
  const sel = document.getElementById('bookingCarSelect');
  if (sel) {
    for (let i = 0; i < sel.options.length; i++) {
      if (sel.options[i].value === carName) {
        sel.selectedIndex = i;
        break;
      }
    }
  }
  openModal('bookingModal');
};

function updateBookingCarSelect() {
  const sel = document.getElementById('bookingCarSelect');
  if (sel) {
    sel.innerHTML = '<option value="">Выберите автомобиль</option>' +
      cars.map(c => `<option>${c.name}</option>`).join('');
  }
}

window.showCarDetails = function(carId) {
  const car = cars.find(c => c.id === carId);
  const content = document.getElementById('infoModalContent');
  content.innerHTML = `
    <div class="detail-img" style="background-image: url('${car.img}'); background-size: cover; background-position: center;"></div>
    <h3 style="font-size:28px;">${car.name}</h3>
    <div style="color:#e11b22;">${car.brand}</div>
    ${car.badge ? `<span style="background:#e11b22; padding:4px 14px; border-radius:30px; display:inline-block; margin:10px 0;">${car.badge}</span>` : ''}
    <div class="detail-specs">
      <span><i class="fas fa-gas-pump"></i> ${car.specs.fuel}</span>
      <span><i class="fas fa-cog"></i> ${car.specs.transmission}</span>
      <span><i class="fas fa-calendar"></i> ${car.specs.year}</span>
    </div>
    <p>${car.desc}</p>
    <p><i class="fas fa-info-circle" style="color:#e11b22;"></i> ${car.details}</p>
    <div class="detail-price">${car.price} ₽ <small>/ сутки</small></div>
    <button class="btn" style="width:100%;" onclick="openModalWithCar('${car.name}'); closeModal('infoModal');">Забронировать</button>
  `;
  openModal('infoModal');
};

window.showTravelDetails = function(tid) {
  const t = travels.find(x => x.id === tid);
  const content = document.getElementById('infoModalContent');
  content.innerHTML = `
    <div style="font-size:48px; color:#e11b22;"><i class="fas ${t.icon}"></i></div>
    <h3>${t.title}</h3>
    <p>${t.fullDesc}</p>
    <div style="background:#0f0f0f; padding:20px; border-left:4px solid #e11b22; margin:20px 0;">
      <i class="fas fa-lightbulb"></i> <strong>Советы:</strong> ${t.tips}
    </div>
    <button class="btn" style="width:100%;" onclick="openModal('bookingModal'); closeModal('infoModal');">Забронировать авто</button>
  `;
  openModal('infoModal');
};

window.showAllCarsInfo = function() {
  const list = cars.slice(0, 20).map(c => `<li><strong>${c.name}</strong> (${c.brand}) — от ${c.price} ₽/сут</li>`).join('') + (cars.length > 20 ? '<li>... и другие</li>' : '');
  document.getElementById('infoModalContent').innerHTML = `
    <h3>Весь автопарк (${cars.length} авто)</h3>
    <ul style="list-style:none; padding-left:0;">${list}</ul>
    <button class="btn" style="width:100%; margin-top:20px;" onclick="openModal('bookingModal'); closeModal('infoModal');">Забронировать</button>
  `;
  openModal('infoModal');
};

function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}

window.openModal = openModal;
window.closeModal = closeModal;

function submitBooking(e) {
  e.preventDefault();
  alert('Спасибо! Менеджер свяжется с вами.');
  closeModal('bookingModal');
  document.getElementById('bookingForm').reset();
}
window.submitBooking = submitBooking;

function renderTravels() {
  const grid = document.getElementById('travelGrid');
  if (grid) {
    grid.innerHTML = travels.map(t => `
      <div class="travel-card">
        <i class="fas ${t.icon}"></i>
        <h4>${t.title}</h4>
        <p>${t.shortDesc}</p>
        <a class="travel-link" onclick="showTravelDetails('${t.id}')">Подробнее →</a>
      </div>
    `).join('');
  }
}

function initFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category;
      updateFilters();
    });
  });
  const brandFilter = document.getElementById('brandFilter');
  if (brandFilter) {
    brandFilter.addEventListener('change', e => {
      currentBrand = e.target.value;
      updateFilters();
    });
  }
  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);
}

// плавная прокрутка по якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// закрытие модалки по клику на фон
window.onclick = function(e) {
  if (e.target.classList && e.target.classList.contains('modal')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// инициализация после загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
  renderBrandSelect();
  renderCars();
  renderTravels();
  updateBookingCarSelect();
  initFilters();
});