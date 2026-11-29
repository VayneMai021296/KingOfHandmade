/**
 * ============================================================================
 * FILE XỬ LÝ LOGIC HIỂN THỊ, LỌC DANH MỤC, TÌM KIẾM & CUỘN ẢNH
 * ============================================================================
 */

let activeCategory = "all"; // Danh mục đang chọn
let searchQuery = "";       // Từ khóa đang nhập trong ô tìm kiếm

const VERIFIED_ICON = `
  <svg class="verified-icon" viewBox="0 0 24 24" fill="#0d9488" aria-hidden="true">
    <path d="M12 2l2.4 2.1 3.2-.3.9 3.1 2.8 1.6-1 3.1 1 3.1-2.8 1.6-.9 3.1-3.2-.3L12 22l-2.4-2.1-3.2.3-.9-3.1-2.8-1.6 1-3.1-1-3.1 2.8-1.6.9-3.1 3.2.3L12 2zm-1.2 13.4l5.2-5.2-1.4-1.4-3.8 3.8-1.8-1.8-1.4 1.4 3.2 3.2z"/>
  </svg>
`;

/**
 * Chuẩn hóa chuỗi: viết thường + bỏ dấu tiếng Việt để gõ không dấu vẫn tìm ra
 */
function normalizeText(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

/**
 * Tạo ảnh giả khi chưa có file ảnh thật trong ./images/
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
 * 1. Vẽ thanh danh mục Category (hỗ trợ cả nút lọc và link ngoài như Đặt Hàng)
 */
function renderCategories() {
  const nav = document.getElementById("categoryNav");
  if (!nav || typeof CATEGORIES === "undefined") return;

  nav.innerHTML = "";

  CATEGORIES.forEach((cat) => {
    if (cat.url) {
      const link = document.createElement("a");
      link.href = cat.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "category-item category-link";
      link.textContent = cat.label;
      nav.appendChild(link);
      return;
    }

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
 * 2. Dựng 1 thẻ sản phẩm (không có thanh tim/sao/lưu)
 */
function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  const images = Array.isArray(item.images) ? item.images : [];
  const hasMultipleImages = images.length > 1;

  const slidesHtml = images.map((src, idx) => `
    <div class="carousel-slide">
      <img
        src="${src}"
        alt="${item.title} - ảnh ${idx + 1}"
        loading="lazy"
        onerror="this.onerror=null;this.src='${makePlaceholder(src)}';"
      />
    </div>
  `).join("");

  const navButtonsHtml = hasMultipleImages
    ? `<button class="nav-btn nav-prev" type="button" aria-label="Ảnh trước">&#8249;</button>
       <button class="nav-btn nav-next" type="button" aria-label="Ảnh sau">&#8250;</button>`
    : "";

  const dotsHtml = hasMultipleImages
    ? `<div class="dots-overlay">
        ${images.map((_, idx) => `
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
          onerror="this.onerror=null;this.src='${makePlaceholder((item.author || "").slice(0, 2))}';"
        />
        ${item.level ? `<span class="level-badge">${item.level}</span>` : ""}
      </div>

      <div class="author-info">
        <div class="author-name-row">
          <span class="author-name">${item.author}</span>
          ${item.verified ? VERIFIED_ICON : ""}
        </div>
        <div class="author-handle">${item.handle || ""}</div>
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
      <a class="card-title" href="${item.link || "#"}">${item.title}</a>
    </div>
  `;

  initCarousel(card, images.length);
  return card;
}

/**
 * 3. Gắn tính năng cuộn ngang, bấm mũi tên, bấm chấm tròn và kéo thả chuột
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

  track.addEventListener("scroll", () => {
    const index = Math.round(track.scrollLeft / track.clientWidth);
    if (index !== currentIndex && index >= 0 && index < totalSlides) {
      currentIndex = index;
      updateDots(currentIndex);
    }
  });

  prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => goToSlide(Number(dot.dataset.index)));
  });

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
 * 4. Lọc và hiển thị danh sách sản phẩm theo Category + từ khóa Author
 */
function renderProducts() {
  const grid = document.getElementById("cardGrid");
  if (!grid || typeof PRODUCTS === "undefined") return;

  grid.innerHTML = "";

  const keyword = normalizeText(searchQuery);

  const filtered = PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === "all" || p.category === activeCategory;
    // Đang lọc theo trường author; nếu muốn tìm thêm theo title/handle thì nối thêm vào chuỗi bên dưới
    const matchAuthor = !keyword || normalizeText(p.author).includes(keyword);
    return matchCategory && matchAuthor;
  });

  if (filtered.length === 0) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "empty-state";
    emptyEl.textContent = keyword
      ? `Không tìm thấy sản phẩm nào có author khớp với "${searchQuery.trim()}".`
      : "Chưa có sản phẩm nào trong danh mục này.";
    grid.appendChild(emptyEl);
    return;
  }

  filtered.forEach((item) => grid.appendChild(createCard(item)));
}

/**
 * 5. Gắn sự kiện tìm kiếm (lọc ngay khi gõ từng phím + hỗ trợ Enter và nút xóa ×)
 */
function initSearch() {
  const input = document.getElementById("authorSearchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  if (!input) {
    console.error("Không tìm thấy thẻ <input id='authorSearchInput'> trong index.html");
    return;
  }

  const handleSearchUpdate = () => {
    searchQuery = input.value;
    if (clearBtn) {
      clearBtn.classList.toggle("visible", searchQuery.length > 0);
    }
    renderProducts();
  };

  // Lọc ngay mỗi khi gõ hoặc xóa ký tự
  input.addEventListener("input", handleSearchUpdate);
  // Bổ sung cho bộ gõ có dấu
  input.addEventListener("compositionend", handleSearchUpdate);

  // Vẫn cho phép nhấn Enter để lọc lại (không reload trang)
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearchUpdate();
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      handleSearchUpdate();
      input.focus();
    });
  }
}

/* Khởi chạy toàn bộ ứng dụng khi trang tải xong */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof CATEGORIES === "undefined" || typeof PRODUCTS === "undefined") {
    console.error("Chưa nạp được js/data.js. Kiểm tra lại đường dẫn ./js/data.js trong index.html");
    return;
  }
  renderCategories();
  initSearch();
  renderProducts();
});