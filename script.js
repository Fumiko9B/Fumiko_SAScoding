// Data Buku (Array of Objects)
const books = [
    // --- DRAMA ---
    {
        id: 1,
        title: "Air Mata di Ujung Senja",
        category: "drama",
        price: 85000,
        rating: 5,
        img: "images/novel 1.png", 
        description: "Sebuah kisah mengharukan tentang perjuangan seorang ibu tunggal di kota metropolitan. Ia harus memilih antara karir impiannya atau kebahagiaan anak semata wayangnya.",
        reviews: [
            { user: "Siti A.", text: "Saya menangis tersedu-sedu baca bab terakhir." },
            { user: "Budi S.", text: "Plotnya sangat realistis." }
        ]
    },
    {
        id: 2,
        title: "Panggung Sandiwara Keluarga",
        category: "drama",
        price: 92000,
        rating: 4,
        img: "images/novel 2.png",
        description: "Rahasia besar keluarga ningrat yang terkubur selama 50 tahun akhirnya terungkap melalui sebuah buku harian tua.",
        reviews: [
            { user: "Dina R.", text: "Konflik batinnya dapet banget." },
            { user: "Raka", text: "Endingnya tidak tertebak." }
        ]
    },
    {
        id: 3,
        title: "Pulang Tanpa Alamat",
        category: "drama",
        price: 78000,
        rating: 5,
        img: "images/novel 3.png",
        description: "Perjalanan seorang anak rantau yang hilang ingatan mencoba menemukan jalan pulang ke desanya, bermodalkan selembar foto usang.",
        reviews: [
            { user: "Lina", text: "Sangat inspiratif." },
            { user: "Tio", text: "Buku yang wajib dibaca tahun ini." }
        ]
    },

    // --- ROMANTIS ---
    {
        id: 4,
        title: "Secangkir Kopi dan Kamu",
        category: "romantis",
        price: 88000,
        rating: 5,
        img: "images/novel 4.png",
        description: "Kisah cinta manis antara barista pendiam dan pelanggan setia yang selalu memesan menu yang sama setiap hari.",
        reviews: [
            { user: "Fika", text: "Manis banget! Bikin senyum." },
            { user: "Andi", text: "Ringan tapi berkesan." }
        ]
    },
    {
        id: 5,
        title: "Janji di Bawah Hujan",
        category: "romantis",
        price: 95000,
        rating: 4,
        img: "images/novel 5.png",
        description: "Dua sahabat masa kecil yang terpisah benua akhirnya bertemu kembali di sebuah halte bus saat hujan deras.",
        reviews: [
            { user: "Maya", text: "Chemistry antar tokohnya dapet." },
            { user: "Rino", text: "Klise tapi eksekusinya bagus." }
        ]
    },
    {
        id: 6,
        title: "Surat Cinta untuk Adinda",
        category: "romantis",
        price: 82000,
        rating: 5,
        img: "images/novel 6.png",
        description: "Kumpulan surat-surat puitis yang tak pernah terkirim akhirnya sampai ke tangan penerimanya setelah 20 tahun berlalu.",
        reviews: [
            { user: "Sari", text: "Bahasa puitisnya indah sekali." },
            { user: "Dodi", text: "Nostalgia jaman surat-suratan." }
        ]
    },

    // --- ACTION ---
    {
        id: 7,
        title: "Kode Merah: Jakarta",
        category: "action",
        price: 105000,
        rating: 5,
        img: "images/novel 7.jpg",
        description: "Seorang agen rahasia harus menghentikan sindikat perdagangan senjata ilegal di pelabuhan Jakarta dalam waktu 24 jam.",
        reviews: [
            { user: "Kevin", text: "Adegannya intens, serasa nonton film!" },
            { user: "Bima", text: "Penuh adrenalin." }
        ]
    },
    {
        id: 8,
        title: "Jejak Berdarah",
        category: "action",
        price: 98000,
        rating: 4,
        img: "images/novel 8.png",
        description: "Mantan pembunuh bayaran yang sudah tobat terpaksa kembali ke dunia gelap demi menyelamatkan putrinya yang diculik.",
        reviews: [
            { user: "Erik", text: "Koreografi tarungnya terbayang jelas." },
            { user: "Nisa", text: "Tokoh utamanya keren." }
        ]
    },
    {
        id: 9,
        title: "Misi Protokol Langit",
        category: "action",
        price: 110000,
        rating: 5,
        img: "images/novel 9.png",
        description: "Pertarungan teknologi canggih dan kejar-kejaran mobil sport mewarnai misi pencurian data rahasia negara.",
        reviews: [
            { user: "Yudi", text: "Futuristik dan menegangkan." },
            { user: "Clara", text: "Plot twist di bagian hacking keren." }
        ]
    },

    // --- THRILLER ---
    {
        id: 10,
        title: "Bisikan dari Lantai 4",
        category: "thriller",
        price: 99000,
        rating: 5,
        img: "images/novel 10.png",
        description: "Penghuni apartemen tua diteror oleh suara bisikan yang menyuruh mereka melakukan hal mengerikan.",
        reviews: [
            { user: "Rara", text: "Seram! Saya bacanya sambil nyalain lampu." },
            { user: "Opik", text: "Psikologisnya kena banget." }
        ]
    },
    {
        id: 11,
        title: "Tamu Tak Diundang",
        category: "thriller",
        price: 94000,
        rating: 4,
        img: "https://via.placeholder.com/300x450/8B0000/FFFFFF?text=Thriller+2",
        description: "Sebuah villa terpencil kedatangan tamu misterius saat badai salju. Satu per satu penghuni villa ditemukan tewas.",
        reviews: [
            { user: "Vina", text: "Nuansa mencekamnya terasa real." },
            { user: "Gilang", text: "Teka-tekinya susah ditebak." }
        ]
    },
    {
        id: 12,
        title: "Bayangan Pengintai",
        category: "thriller",
        price: 89000,
        rating: 5,
        img: "https://via.placeholder.com/300x450/000000/FFFFFF?text=Thriller+3",
        description: "Seseorang menyadari bahwa setiap foto yang ia ambil selalu ada sosok bayangan yang semakin lama semakin mendekat ke arahnya.",
        reviews: [
            { user: "Sarah", text: "Merinding disko bacanya." },
            { user: "Deny", text: "Endingnya bikin susah tidur." }
        ]
    }
];

// Elemen DOM
const bookGrid = document.getElementById('book-grid');
const genreSelect = document.getElementById('genre-select');
const modal = document.getElementById('book-modal');
const closeBtn = document.querySelector('.close-btn');
const cartCount = document.getElementById('cart-count');

let cartItemCount = 0;

// Format Rupiah
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(number);
}

// Render Bintang
const renderStars = (rating) => {
    let starsHtml = '';
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            starsHtml += '<i class="fas fa-star"></i>';
        } else {
            starsHtml += '<i class="far fa-star"></i>';
        }
    }
    return starsHtml;
}

// Tampilkan Buku
function displayBooks(filterCategory) {
    bookGrid.innerHTML = ''; 

    const filteredBooks = filterCategory === 'all' 
        ? books 
        : books.filter(book => book.category === filterCategory);

    filteredBooks.forEach(book => {
        const card = document.createElement('div');
        card.classList.add('book-card');
        card.onclick = () => openModal(book); 

        card.innerHTML = `
            <img src="${book.img}" alt="${book.title}" class="book-cover">
            <div class="book-info">
                <div class="book-rating">${renderStars(book.rating)}</div>
                <h3 class="book-title">${book.title}</h3>
                <p class="price">${formatRupiah(book.price)}</p>
            </div>
        `;
        bookGrid.appendChild(card);
    });
}

// Buka Modal
function openModal(book) {
    document.getElementById('modal-img').src = book.img;
    document.getElementById('modal-title').innerText = book.title;
    document.getElementById('modal-genre').innerText = book.category.toUpperCase();
    document.getElementById('modal-desc').innerText = book.description;
    document.getElementById('modal-price').innerText = formatRupiah(book.price);
    
    // Render Review
    const reviewContainer = document.getElementById('modal-reviews');
    reviewContainer.innerHTML = '';
    book.reviews.forEach(review => {
        reviewContainer.innerHTML += `
            <div class="review-item">
                <strong>${review.user}:</strong> "${review.text}"
            </div>
        `;
    });

    modal.style.display = "block";
}

// Tutup Modal
closeBtn.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Filter Genre
genreSelect.addEventListener('change', (e) => {
    displayBooks(e.target.value);
});

// Tambah ke Keranjang
function addToCart() {
    cartItemCount++;
    cartCount.innerText = cartItemCount;
    alert("Buku berhasil ditambahkan ke keranjang!");
    modal.style.display = "none";
}

// Inisialisasi
displayBooks('all');