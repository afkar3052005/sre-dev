document.addEventListener('DOMContentLoaded', () => {
    // Ambil elemen hamburger dan menu
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    // Ambil semua tautan di dalam menu
    const links = document.querySelectorAll('.nav-links li');
    
    // Tambahkan event listener untuk tombol hamburger
    hamburger.addEventListener('click', () => {
        // Toggle class 'active' pada menu dan hamburger untuk menampilkan/menyembunyikan
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Tambahkan event listener untuk setiap tautan
    links.forEach(link => {
        link.addEventListener('click', () => {
            // Tutup menu setelah tautan diklik (khusus untuk mobile)
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
});