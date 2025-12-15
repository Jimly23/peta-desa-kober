document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector("nav");
  const navLinks = document.querySelectorAll("nav a");
  const currentUrl = window.location.href;

  // --- Highlight menu aktif ---
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (currentUrl.includes(link.getAttribute("href"))) {
      link.classList.add("active");
    }
  });

  // --- Animasi underline ---
  const underline = document.createElement("span");
  underline.style.position = "absolute";
  underline.style.height = "3px";
  underline.style.background = "#1394f0";
  underline.style.bottom = "0";
  underline.style.left = "0";
  underline.style.transition = "all 0.3s ease";
  underline.style.width = "0";
  nav.style.position = "relative";
  nav.appendChild(underline);

  navLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
      const rect = link.getBoundingClientRect();
      underline.style.width = rect.width + "px";
      underline.style.left = link.offsetLeft + "px";
    });
    link.addEventListener("mouseleave", () => {
      underline.style.width = "0";
    });
  });

  // --- Scroll ke atas saat klik menu ---
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // --- Responsive hamburger menu ---
  const burger = document.createElement("button");
  burger.innerHTML = "☰";
  burger.style.fontSize = "1.5em";
  burger.style.background = "none";
  burger.style.border = "none";
  burger.style.cursor = "pointer";
  burger.style.display = "none";
  burger.style.position = "absolute";
  burger.style.right = "20px";
  burger.style.top = "10px";
  nav.insertBefore(burger, nav.firstChild);

  burger.addEventListener("click", () => {
    nav.classList.toggle("open");
    if (nav.classList.contains("open")) {
      navLinks.forEach(link => link.style.display = "block");
    } else {
      navLinks.forEach(link => link.style.display = "");
    }
  });

  // --- Tampilkan burger di layar kecil ---
  function checkWidth() {
    if (window.innerWidth < 700) {
      burger.style.display = "block";
      navLinks.forEach(link => link.style.display = "none");
    } else {
      burger.style.display = "none";
      navLinks.forEach(link => link.style.display = "");
    }
  }

  window.addEventListener("resize", checkWidth);
  checkWidth();
});
/**
 * app.js
 * JavaScript untuk Halaman "Tentang"
 * Fitur: Toggle Detail Profil & Penyorotan Navigasi
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Logika Penyorotan Navigasi Aktif ---
    const navLinks = document.querySelectorAll('nav a');
    const currentPath = window.location.pathname;
    const currentPage = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html'; 

    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active'); // Membutuhkan gaya .active di CSS Anda
        }
    });
    
    // --- 2. Logika Toggle Detail Profil ---
    const toggleButton = document.getElementById('toggleDetails');
    const toggleableDetails = document.querySelectorAll('.toggleable-detail');

    if (toggleButton && toggleableDetails.length > 0) {
        
        // Sembunyikan semua detail tambahan saat halaman dimuat
        toggleableDetails.forEach(detail => {
            detail.classList.add('hidden-detail');
        });

        // Tambahkan event listener ke tombol
        toggleButton.addEventListener('click', () => {
            
            let isHidden = false; // Asumsi awal status detail

            // Periksa status item pertama untuk menentukan apakah semuanya tersembunyi
            if(toggleableDetails[0].classList.contains('hidden-detail')) {
                isHidden = true;
            }
            
            // Lakukan Toggle (Tampilkan atau Sembunyikan)
            toggleableDetails.forEach(detail => {
                detail.classList.toggle('hidden-detail');
            });

            // Ubah teks tombol berdasarkan status baru
            if (isHidden) {
                toggleButton.textContent = 'Sembunyikan Detail';
            } else {
                toggleButton.textContent = 'Tampilkan Detail Lebih Lanjut';
            }
        });
    }

});