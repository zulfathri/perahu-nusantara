// Menunggu hingga seluruh konten halaman (DOM) dimuat
document.addEventListener('DOMContentLoaded', () => {

    // 1. Memilih elemen yang dibutuhkan
    const mainImage = document.getElementById('main-image');
    const thumbnails = document.querySelectorAll('.thumbnail-image');

    // 2. Menambahkan event listener untuk setiap thumbnail
    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            // Sumber (src) dari thumbnail yang diklik
            const newImageSrc = thumbnail.getAttribute('src');

            // Mengganti sumber (src) gambar utama
            mainImage.setAttribute('src', newImageSrc);

            // 3. (Opsional) Memberi tanda 'active' pada thumbnail yang diklik
            
            // Menghapus class 'active' dari semua thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            
            // Menambahkan class 'active' ke thumbnail yang baru saja diklik
            thumbnail.classList.add('active');
        });
    });

    // 4. (Opsional) Mengatur thumbnail pertama sebagai 'active' saat halaman dimuat
    if (thumbnails.length > 0) {
        thumbnails[0].classList.add('active');
    }

});