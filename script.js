<<<<<<< HEAD

// ======================================
// 1. DARK MODE TOGGLE
// ======================================

const tombolTema = document.querySelector("#btn-tema");

if (tombolTema) {
    tombolTema.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            tombolTema.textContent = "Light Mode";
        } else {
            tombolTema.textContent = "Dark Mode";
        }

    });
}


// ======================================
// 2. FORM HANDLING
// ======================================

const form = document.querySelector("#form-kontak");
const konfirmasi = document.querySelector("#konfirmasi");

if (form && konfirmasi) {
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const nama = document.querySelector("#nama").value;

        konfirmasi.textContent =
            "Halo " + nama + ", pesan Anda berhasil terkirim!";

        form.reset();

    });
}


// ======================================
// 3. SMOOTH SCROLL
// ======================================

const semuaLink = document.querySelectorAll('nav a[href^="#"]');

let animasiScroll;

semuaLink.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const idTujuan = link.getAttribute("href");
        const tujuan = document.querySelector(idTujuan);

        if (!tujuan) return;

        event.preventDefault();

        // Hentikan animasi sebelumnya jika masih berjalan
        if (animasiScroll) {
            cancelAnimationFrame(animasiScroll);
        }

        const posisiAwal = window.scrollY;

        const posisiAkhir =
            tujuan.getBoundingClientRect().top + window.scrollY;

        const jarak = posisiAkhir - posisiAwal;

        const durasi = 800;

        let waktuMulai = null;

        function animasiScrollHalus(waktuSekarang) {

            if (waktuMulai === null) {
                waktuMulai = waktuSekarang;
            }

            const waktuBerjalan = waktuSekarang - waktuMulai;

            const progress = Math.min(waktuBerjalan / durasi, 1);

            // Efek ease in-out
            const easing =
                progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            window.scrollTo(
                0,
                posisiAwal + jarak * easing
            );

            if (progress < 1) {

                animasiScroll =
                    requestAnimationFrame(animasiScrollHalus);

            } else {

                animasiScroll = null;

            }

        }

        animasiScroll =
            requestAnimationFrame(animasiScrollHalus);

    });

});
=======

// ======================================
// 1. DARK MODE TOGGLE
// ======================================

const tombolTema = document.querySelector("#btn-tema");

if (tombolTema) {
    tombolTema.addEventListener("click", function () {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            tombolTema.textContent = "Light Mode";
        } else {
            tombolTema.textContent = "Dark Mode";
        }

    });
}


// ======================================
// 2. FORM HANDLING
// ======================================

const form = document.querySelector("#form-kontak");
const konfirmasi = document.querySelector("#konfirmasi");

if (form && konfirmasi) {
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const nama = document.querySelector("#nama").value;

        konfirmasi.textContent =
            "Halo " + nama + ", pesan Anda berhasil terkirim!";

        form.reset();

    });
}


// ======================================
// 3. SMOOTH SCROLL
// ======================================

const semuaLink = document.querySelectorAll('nav a[href^="#"]');

let animasiScroll;

semuaLink.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const idTujuan = link.getAttribute("href");
        const tujuan = document.querySelector(idTujuan);

        if (!tujuan) return;

        event.preventDefault();

        // Hentikan animasi sebelumnya jika masih berjalan
        if (animasiScroll) {
            cancelAnimationFrame(animasiScroll);
        }

        const posisiAwal = window.scrollY;

        const posisiAkhir =
            tujuan.getBoundingClientRect().top + window.scrollY;

        const jarak = posisiAkhir - posisiAwal;

        const durasi = 800;

        let waktuMulai = null;

        function animasiScrollHalus(waktuSekarang) {

            if (waktuMulai === null) {
                waktuMulai = waktuSekarang;
            }

            const waktuBerjalan = waktuSekarang - waktuMulai;

            const progress = Math.min(waktuBerjalan / durasi, 1);

            // Efek ease in-out
            const easing =
                progress < 0.5
                    ? 4 * progress * progress * progress
                    : 1 - Math.pow(-2 * progress + 2, 3) / 2;

            window.scrollTo(
                0,
                posisiAwal + jarak * easing
            );

            if (progress < 1) {

                animasiScroll =
                    requestAnimationFrame(animasiScrollHalus);

            } else {

                animasiScroll = null;

            }

        }

        animasiScroll =
            requestAnimationFrame(animasiScrollHalus);

    });

});
>>>>>>> 273b154 (Update portofolio website)
