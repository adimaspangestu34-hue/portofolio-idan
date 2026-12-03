// ============================================================
// DATA GALERI PROYEK (Ganti link 'image' dengan foto milikmu)
// category: 'modding' | 'gm' | 'editing'
// status  : 'done' (Selesai) | 'progress' (On Progress) | 'pending' (Pending)
// ============================================================
const projectsData = [
    // --- KATEGORI: 1. MODDING SCRIPT ---
    {
        title: "Auto Binder & Notes MoonLoader (.lua)",
        category: "modding",
        categoryName: "1. Modding Script",
        status: "done",
        image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        description: "Script MoonLoader dengan antarmuka mimgui untuk menyimpan catatan dan mengirim teks binder otomatis di dalam game."
    },
    {
        title: "Vehicle Helper & Speedometer HUD",
        category: "modding",
        categoryName: "1. Modding Script",
        status: "progress",
        image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80",
        description: "Pengembangan HUD digital minimalis serta kontrol kendaraan otomatis berbasis Lua."
    },
    {
        title: "Auto Job Tracker Script",
        category: "modding",
        categoryName: "1. Modding Script",
        status: "pending",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
        description: "Rencana pembuatan script penghitung pendapatan job otomatis dengan tampilan statistik harian."
    },

    // --- KATEGORI: 2. DEVELOPER GTA SA-MP ---
    {
        title: "Sistem Faction & Academy Menu",
        category: "gm",
        categoryName: "2. Developer GTA SA-MP",
        status: "done",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
        description: "Fitur manajemen anggota faction, absensi, dan modul pelatihan langsung di dalam server SA-MP."
    },
    {
        title: "Custom Inventory & Crafting System",
        category: "gm",
        categoryName: "2. Developer GTA SA-MP",
        status: "progress",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
        description: "Sedang mengerjakan sistem penyimpanan item berbasis slot serta mekanik crafting item."
    },
    {
        title: "Dynamic Dealership & Custom Plate",
        category: "gm",
        categoryName: "2. Developer GTA SA-MP",
        status: "pending",
        image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
        description: "Konsep fitur showroom kendaraan dinamis yang dapat dikelola langsung oleh pemain."
    },

    // --- KATEGORI: 3. EDITING FOTO & VIDEO ---
    {
        title: "Poster & Banner Komunitas Gaming",
        category: "editing",
        categoryName: "3. Editing Foto & Video",
        status: "done",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
        description: "Desain poster promosi event dan banner sosial media yang dirancang menggunakan Canva."
    },
    {
        title: "Video Cinematic & Jedag-Jedug (CapCut)",
        category: "editing",
        categoryName: "3. Editing Foto & Video",
        status: "progress",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80",
        description: "Penyuntingan video highlight gameplay dengan sinkronisasi beat dan efek transisi halus di CapCut."
    },
    {
        title: "Template Thumbnail YouTube & TikTok",
        category: "editing",
        categoryName: "3. Editing Foto & Video",
        status: "pending",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
        description: "Paket desain thumbnail siap pakai untuk konten tutorial scripting dan showcase mod."
    }
];

// Set tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Tutup menu mobile saat link diklik
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = menuToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// Scroll Reveal Animation menggunakan IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(el => revealObserver.observe(el));

// ============================================================
// LOGIKA GALERI TERPADU DI DALAM index.html
// ============================================================
const mainPortfolioView = document.getElementById('mainPortfolioView');
const gallerySection = document.getElementById('galeri-proyek');
const galleryGrid = document.getElementById('galleryGrid');
const backToPortfolioBtn = document.getElementById('backToPortfolioBtn');

let currentCategory = 'all';
let currentStatus = 'all';

const categoryMeta = {
    all: {
        tag: "// SEMUA DOKUMENTASI",
        title: "Semua Karya & Proyek",
        desc: "Kumpulan lengkap dokumentasi proyek yang sudah jadi, sedang dalam tahap pengerjaan (on progress), maupun yang masih pending."
    },
    modding: {
        tag: "// KATEGORI 01",
        title: "1. Modding Script",
        desc: "Dokumentasi pengembangan script MoonLoader menggunakan Lua, Sanny Builder, dan JavaScript beserta status pengerjaannya."
    },
    gm: {
        tag: "// KATEGORI 02",
        title: "2. Developer GTA SA-MP",
        desc: "Showcase fitur-fitur server GTA SA-MP (JavaScript, Pawn, C++) yang telah selesai dibuat, sedang dikembangkan, dan rencana berikutnya."
    },
    editing: {
        tag: "// KATEGORI 03",
        title: "3. Editing Foto & Video",
        desc: "Hasil karya desain grafis, 3D modeling, dan penyuntingan video kreatif (CapCut, Canva, Blender)."
    }
};

const statusLabels = {
    done: { text: "Selesai (Jadi)", class: "status-done" },
    progress: { text: "On Progress", class: "status-progress" },
    pending: { text: "Pending", class: "status-pending" }
};

function updateHeader() {
    const meta = categoryMeta[currentCategory] || categoryMeta.all;
    document.getElementById('categoryTag').textContent = meta.tag;
    document.getElementById('categoryTitle').textContent = meta.title;
    document.getElementById('categoryDesc').textContent = meta.desc;

    document.querySelectorAll('#categoryFilters .filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === currentCategory);
    });
}

function renderGallery() {
    const filtered = projectsData.filter(item => {
        const matchCat = currentCategory === 'all' || item.category === currentCategory;
        const matchStatus = currentStatus === 'all' || item.status === currentStatus;
        return matchCat && matchStatus;
    });

    if (filtered.length === 0) {
        galleryGrid.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-folder-open" style="font-size: 2rem; margin-bottom: 12px; color: var(--blue-bright);"></i>
                <p>Belum ada proyek pada filter kategori & status ini.</p>
            </div>
        `;
        return;
    }

    galleryGrid.innerHTML = filtered.map(item => {
        const st = statusLabels[item.status];
        const originalIndex = projectsData.indexOf(item);
        return `
            <article class="gallery-card">
                <div class="gallery-thumb" onclick="openLightbox(${originalIndex})">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <span class="status-badge ${st.class}">${st.text}</span>
                </div>
                <div class="gallery-body">
                    <div>
                        <span class="gallery-cat-label">${item.categoryName}</span>
                        <h3>${item.title}</h3>
                        <p>${item.description}</p>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function showGalleryView(category = 'all') {
    currentCategory = category;
    currentStatus = 'all';

    document.querySelectorAll('#statusFilters .filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.status === 'all');
    });

    mainPortfolioView.style.display = 'none';
    gallerySection.style.display = 'block';

    updateHeader();
    renderGallery();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMainPortfolioView(targetSelector = '#karya') {
    gallerySection.style.display = 'none';
    mainPortfolioView.style.display = 'block';

    // Pastikan elemen reveal terlihat saat kembali ke halaman utama
    document.querySelectorAll('#mainPortfolioView .reveal').forEach(el => {
        el.classList.add('active');
    });

    const targetEl = document.querySelector(targetSelector);
    if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
    } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Klik 3 kartu proyek di index.html
document.querySelectorAll('[data-open-category]').forEach(card => {
    card.addEventListener('click', (e) => {
        e.preventDefault();
        const cat = card.getAttribute('data-open-category');
        showGalleryView(cat);
    });
});

// Tombol Kembali ke Beranda
if (backToPortfolioBtn) {
    backToPortfolioBtn.addEventListener('click', () => {
        showMainPortfolioView('#karya');
    });
}

// Klik logo di navbar
document.querySelectorAll('.nav-home-trigger').forEach(logoLink => {
    logoLink.addEventListener('click', (e) => {
        e.preventDefault();
        showMainPortfolioView('#beranda');
    });
});

// Klik link navbar (Tentang, Karya & Proyek, Kontak) saat sedang di tampilan galeri
document.querySelectorAll('.nav-main-link').forEach(navLink => {
    navLink.addEventListener('click', (e) => {
        if (gallerySection.style.display !== 'none') {
            e.preventDefault();
            showMainPortfolioView(navLink.getAttribute('href'));
        }
    });
});

// Event Listener Tombol Filter Kategori
document.querySelectorAll('#categoryFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentCategory = btn.dataset.cat;
        updateHeader();
        renderGallery();
    });
});

// Event Listener Tombol Filter Status
document.querySelectorAll('#statusFilters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        currentStatus = btn.dataset.status;
        document.querySelectorAll('#statusFilters .filter-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.status === currentStatus);
        });
        renderGallery();
    });
});

// Lightbox Preview Foto
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');

window.openLightbox = function(index) {
    const item = projectsData[index];
    const st = statusLabels[item.status];
    document.getElementById('lightboxImg').src = item.image;
    document.getElementById('lightboxTitle').textContent = item.title;
    document.getElementById('lightboxDesc').textContent = item.description;

    const statusEl = document.getElementById('lightboxStatus');
    statusEl.textContent = st.text;
    statusEl.className = `status-badge ${st.class}`;

    lightbox.classList.add('open');
};

lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
});
