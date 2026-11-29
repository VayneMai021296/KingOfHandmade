/**
 * ============================================================================
 * FILE XỬ LÝ LOGIC HIỂN THỊ & TƯƠNG TÁC (Ít khi cần chỉnh sửa)
 * Đọc dữ liệu từ biến CATEGORIES và PRODUCTS đã khai báo trong js/data.js
 * ============================================================================
 */

// Lưu danh mục đang được chọn (mặc định mở trang là "all" = Store)
let activeCategory = "all";

// Icon tích xanh (SVG inline để không phụ thuộc thư viện ngoài)
const VERIFIED_ICON = `
  <svg class="verified-icon" viewBox="0 0 24 24" fill="#0d9488" aria-hidden="true">
    <path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1 3.1 1 3.1-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1-3.1-1-3.1 2.8-1.6.9-3.1 3.2.3L12 2zm-1.2 13.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z"/>
  </svg>
`;

/**
 * Tạo ảnh giả hiển thị tên đường dẫn nếu file ảnh trong ./images/ chưa tồn tại.
 * Giúp phát hiện nhanh ảnh bị sai tên hoặc quên copy vào thư mục images/.
 */
function makePlaceholder(label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="450">
      <rect width="100%" height="100%" fill="#26292e"/>
      <text x="50%" y="50%" fill="#9ca3af" font-family="sans-serif" font-size="18"
            text-anchor="middle" dominant-baseline="middle">${label}</text>
    </svg>
  `;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

/**
 * 1. Vẽ thanh danh mục Category và gắn sự kiện lọc khi click
 */
function renderCategories() {
  const nav = document.getElementById("categoryNav");
  nav.innerHTML = "";

  CATEGORIES.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `category-item ${cat.id === activeCategory ? "active" : ""}`;
    btn.textContent = cat.label;

    btn.addEventListener("click", () => {
      activeCategory = cat.id;
      renderCategories();
      renderProducts();
    });

    nav.appendChild(btn);
  });
}

/**
 * 2. Tạo phần tử DOM cho 1 thẻ sản phẩm (đã lược bỏ thanh tim/sao/lưu)
 */
function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  // Dựng danh sách từng ảnh trong khung cuộn
  const slidesHtml = item.images.map((src, idx) => `
    <div class="carousel-slide">
      <img
        src="${src}"
        alt="${item.title} - ảnh ${idx + 1}"
        loading="lazy"
        onerror="this.onerror=null;this.src='${makePlaceholder(src)}';"
      />
    </div>
  `).join("");

  // Chỉ hiển thị nút mũi tên và hàng chấm nếu sản phẩm có từ 2 ảnh trở lên
  const hasMultipleImages = item.images.length > 1;

  const navButtonsHtml = hasMultipleImages
    ? `<button class="nav-btn nav-prev" type="button" aria-label="Ảnh trước">&#8249;</button>
       <button class="nav-btn nav-next" type="button" aria-label="Ảnh sau">&#8250;</button>`
    : "";

  const dotsHtml = hasMultipleImages
    ? `<div class="dots-overlay">
        ${item.images.map((_, idx) => `
          <button
            class="dot ${idx === 0 ? "active" : ""}"
            type="button"
            data-index="${idx}"
            aria-label="Chuyển tới ảnh ${idx + 1}">
          </button>
        `).join("")}
       </div>`
    : "";

  card.innerHTML = `
    <header class="card-header">
      <div class="avatar-wrap">
        <img
          class="avatar-img"
          src="${item.avatar}"
          alt="${item.author}"
          onerror="this.onerror=null;this.src='${makePlaceholder(item.author.slice(0, 2))}';"
        />
        ${item.level ? `<span class="level-badge">${item.level}</span>` : ""}
      </div>

      <div class="author-info">
        <div class="author-name-row">
          <span class="author-name">${item.author}</span>
          ${item.verified ? VERIFIED_ICON : ""}
        </div>
        <div class="author-handle">${item.handle}</div>
      </div>
    </header>

    <div class="carousel-wrapper">
      <div class="price-stack">
        ${item.price ? `<span class="badge-price">${item.price}</span>` : ""}
        ${item.discount ? `<span class="badge-discount">${item.discount}</span>` : ""}
      </div>

      <div class="carousel-track">${slidesHtml}</div>
      ${navButtonsHtml}
      ${dotsHtml}
    </div>

    <div class="card-body">
      <a class="card-title" href="${item.link}">${item.title}</a>
    </div>
  `;

  initCarousel(card, item.images.length);
  return card;
}

/**
 * 3. Gắn tính năng cuộn ngang, bấm mũi tên, bấm chấm tròn và kéo thả chuột cho ảnh
 */
function initCarousel(card, totalSlides) {
  if (totalSlides <= 1) return;

  const track = card.querySelector(".carousel-track");
  const dots = card.querySelectorAll(".dot");
  const prevBtn = card.querySelector(".nav-prev");
  const nextBtn = card.querySelector(".nav-next");

  let currentIndex = 0;

  const updateDots = (activeIdx) => {
    dots.forEach((dot, i) => dot.classList.toggle("active", i === activeIdx));
  };

  const goToSlide = (index) => {
    currentIndex = (index + totalSlides) % totalSlides;
    track.scrollTo({
      left: currentIndex * track.clientWidth,
      behavior: "smooth"
    });
    updateDots(currentIndex);
  };

  // Đồng bộ chấm tròn khi người dùng vuốt tay hoặc lăn trackpad
  track.addEventListener("scroll", () => {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== currentIndex && index >= 0 && index < totalSlides) {
      currentIndex = index;
      updateDots(currentIndex);
    }
  });

  // Chuyển ảnh bằng nút mũi tên
  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  // Chuyển ảnh bằng cách bấm trực tiếp chấm tròn
  dots.forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(Number(dot.dataset.index)));
  });

  // Hỗ trợ giữ chuột kéo ngang trên máy tính
  let isDown = false;
  let startX = 0;
  let startScrollLeft = 0;

  track.addEventListener("mousedown", (e) => {
    isDown = true;
    track.classList.add("is-dragging");
    startX = e.pageX;
    startScrollLeft = track.scrollLeft;
  });

  const stopDragging = () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
    goToSlide(Math.round(track.scrollLeft / track.clientWidth));
  };

  track.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    track.scrollLeft = startScrollLeft - (e.pageX - startX);
  });

  track.addEventListener("mouseup", stopDragging);
  track.addEventListener("mouseleave", stopDragging);
}

/**
 * 4. Lọc và hiển thị danh sách thẻ theo danh mục đang chọn
 */
function renderProducts() {
  const grid = document.getElementById("cardGrid");
  grid.innerHTML = "";

  const filtered = activeCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">Chưa có sản phẩm nào trong danh mục này.</div>`;
    return;
  }

  filtered.forEach((item) => grid.appendChild(createCard(item)));
}

/* Khởi chạy ngay khi trang tải xong */
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts();
});