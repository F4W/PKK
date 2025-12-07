// DATABASE SOAL (40 SOAL)
// format: index jawaban benar (0=A, 1=B, 2=C, 3=D, 4=E)

const quizData = [
    {
        q: "Undang-undang NO. 30 tahun 2000 membahas tentang …",
        opt: ["Rahasia dagang", "Merek", "Hak Paten", "Paten", "Kepabean"],
        ans: 0 // Rahasia dagang
    },
    {
        q: "Inti dari strategi pemasaran yang dilakukan oleh perusahaan adalah …",
        opt: ["Bauran produksi", "Marketing mix", "Segementting", "Targeting", "Positioning"],
        ans: 1 // Marketing mix
    },
    {
        q: "Langkah-langkah dalam pengembangan produk baru terdiri atas 5 langkah yaitu …",
        opt: [
            "Pencarian gagasan, seleksi produk, produksi massal, desain produk pendahuluan, pengujian",
            "Seleksi produk, promosi, produksi massal, desain produk pendahuluan, pencarian gagasan",
            "Pencarian gagasan, seleksi produk, desain produk pendahuluan, pengujian, desain akhir",
            "Desain akhir, desain produk pendahuluan, promosi, produksi massal, produksi bertahap",
            "Produksi bertahap, promosi, produksi massal, desain produk pendahuluan, pencarian gagasan"
        ],
        ans: 2 // Pencarian gagasan...
    },
    {
        q: "Contoh inovasi penjualan suatu produk, dimana pengiriman barang dilakukan secara langsung seperti …",
        opt: [
            "Penjualan secara online, melalui pemesanan lewat telepon dan melalui TV",
            "Penjualan secara online, melalui distributor dan agen",
            "Penjualan melalui TV, para sales, dan distributor",
            "Penjualan melalui distributor besar dan kecil",
            "Penjualan melalui surat kabar, tabloid dan lain-lain"
        ],
        ans: 0 // Penjualan secara online...
    },
    {
        q: "Iklan yang berupa teks link yang cara kerjanya adalah dengan menganalisa halaman website anda secara berkelanjutan disebut iklan …",
        opt: ["Iklan daftar local", "Iklan konten", "Iklan direktori online", "Iklan kontekstual", "Iklan link"],
        ans: 1 // Iklan konten
    },
    {
        q: "Kesempatan bagi seseorang atau sekelompok orang untuk membuka suatu usaha agar mendapatkan keuntungan sesuai dengan tujuan disebut …",
        opt: ["Peluang untung", "Peluang usaha", "Kesempatan usaha", "Kesempatan bisnis", "Keuntungan bisnis"],
        ans: 1 // Peluang Usaha
    },
    {
        q: "Sebuah proposal usaha harus bersifat …",
        opt: ["Asli", "Realistis", "Duplikatif", "Aplikatif", "Asli dan realistis"],
        ans: 1 // Realistis
    },
    {
        q: "Pendahuluan dalam proposal berisi …",
        opt: ["Penjadwalan kegiatan", "Informasi usaha", "Kriteria pelanggan", "Biodata perusahaan", "Latar belakang"],
        ans: 4 // Latar belakang
    },
    {
        q: "Biaya yang mencakup semua hal yang dikeluarkan dari awal sampai barang siap dijual ke konsumen disebut biaya …",
        opt: ["Pengembangan", "Tenaga kerja", "Variabel", "Produksi", "Bahan mentah"],
        ans: 3 // Produksi
    },
    {
        q: "Industri rumah tangga yang memproduksi dodol buah memperoleh produk lembek dan cepat berjamur. Kesalahan terjadi pada proses ...",
        opt: ["Penimbangan baban", "Pencampuran bahan", "Pemasakan adonan", "Pengangkatan adonan", "Pengemasan produk"],
        ans: 3 // Pengangkatan adonan
    },
    {
        q: "Simbol khusus sebagai penanda bahwa yang dipublikasikan tersebut milik orang lain adalah …",
        opt: ["Trade mark", "Servis mark", "Registered mark", "Registered", "Copyright"],
        ans: 4 // Copyright
    },
    {
        q: "Perusahaan yang menggunakan proses produksi terus-menerus di dalam usahanya sudah pasti memiliki urutan-urutan yang dimulai dari …",
        opt: [
            "Bahan mentah sampai proses produksi akhir",
            "Bahan mentah sampai proses produksi awal",
            "Bahan alam sampai proses produksi akhir",
            "Bahan jadi sampai dengan menjadi produksi akhir",
            "Bahan baku sampai dengan produksi awal"
        ],
        ans: 0 // Bahan mentah sampai proses produksi akhir
    },
    {
        q: "Penjadwalan yang menetapkan waktu produk akan digunakan atau dipasarkan adalah …",
        opt: ["Backstreet", "Backward", "Forward", "Akward", "Intime"],
        ans: 1 // Backward
    },
    {
        q: "Promosi apa yang sebaiknya digunakan untuk memperluas penjualan makanan ringan siswa tersebut …",
        opt: ["Penjualan langsung", "Penjualan online", "Penjualan door to door", "Penjualan pesanan", "Penjualan face to face"],
        ans: 1 // Penjualan online
    },
    {
        q: "Pengujian dengan cara membuat prototipe yang merupakan approximation (perkiraan) produk akhir adalah…",
        opt: ["Technical testing (pengujian teknis)", "Pengujian preferensi", "Pengujian kepuasan", "Pengujian pasar", "Test markets"],
        ans: 0 // Technical testing
    },
    {
        q: "Media promosi berikut ini yang tidak termasuk kedalam klasifikasi pamphlet adalah …",
        opt: ["Booklet", "Katalog", "Kartu nama", "Flyer", "Poster"],
        ans: 4 // Poster
    },
    {
        q: "Salah satu perencanaan yang berkaitan dengan kapan produksi dimulai dan kapan produksi diakhiri termasuk dalam pengendalian …",
        opt: ["Tenaga kerja", "Bahan baku", "Kualitas", "Proses produksi", "Biaya produksi"],
        ans: 3 // Proses Produksi
    },
    {
        q: "Menyediakan produk atau jasa layanan yang sudah sesuai standar yang sudah ditetapkan merupakan peran dari pihak …",
        opt: ["Pemerintah", "Perusahaan", "Distributor", "Pemasar", "Produsen"],
        ans: 1 // Perusahaan
    },
    {
        q: "Proses standardisasi dimana produksi merupakan jalan yang menetapkan operasi berupa operasi urutan, pusat-pusat kerja, standar dan peralatan adalah …",
        opt: ["Perencanaan produk", "Pengujian", "Rute produksi", "Proses rencana", "Perencanaan produksi"],
        ans: 2 // Rute produksi
    },
    {
        q: "Yang menyebabkan produksi massal sangat efektif dibandingkan dengan produksi satuan adalah …",
        opt: [
            "Biaya rendah dan produksi banyak",
            "Biaya sedang dan produksi sedang",
            "Biaya tinggi dan produksi tinggi",
            "Biaya sedang dan produksi tinggi",
            "Biaya rendah dan produksi rendah"
        ],
        ans: 0 // Biaya rendah dan produksi banyak
    },
    {
        q: "Jika suatu produk memiliki kemasan seperti gambar di bawah ini, hal ini termasuk penerapan fungsi kemasan sebagai …",
        opt: ["Gambar", "Physical production", "Barrier Protection", "Reducig theft", "Convenience", "Marketing"],
        ans: 2, // Barrier Protection
        img: true // Menandakan ada gambar
    },
    {
        q: "Untuk meningkatkan penjualan atau untuk meningkatkan jumlah pelanggan dalam waktu singkat, kegiatan strategi promosi yang dapat dilakukan adalah …",
        opt: ["Iklan", "Publisitas", "Penjualan pribadi", "Pemasaran langsung", "Promosi penjualan"],
        ans: 4 // Promosi penjualan
    },
    {
        q: "Segmentasi pasar yang dibagi menjadi kelompok-kelompok dengan dasar pembagian usia, jenis kelamin, tingkat ekonomi, dan tingkat pendidikan termasuk segmentasi …",
        opt: ["Segmentasi pasar geografi", "Segementasi pasar psikografi", "Segmentasi pasar demografi", "Segmentasi pasar sociocultural", "Segmentasi pasar hybrid"],
        ans: 2 // Segmentasi pasar demografi
    },
    {
        q: "Dalam prosesor tersebut terdapat tulisan core I7 8Th gen. Informasi yang ingin disampaikan adalah …",
        opt: ["Versi prosesor dan teknologi yang diusung", "Logo Perusahaan", "Keceptan CPU", "Jenis Prosesor", "Jumlah core"],
        ans: 0, // Versi prosesor
        img: true // Menandakan ada gambar
    },
    {
        q: "Proposal usaha mencakup dua hal utama yaitu …",
        opt: ["Fungsi dan rencana", "Strategi dan fungsi", "Strategi dan sasaran", "Sasaran dan fungsi", "Rencana dan fungsi"],
        ans: 2 // Strategi dan sasaran
    },
    {
        q: "Jika perusahaan akan memproduksi dan menjual lebih dari satu jenis produk, aspek yang tidak terdapat didalamnya adalah …",
        opt: ["Jenis produk", "Cara", "Tempat", "Kombinasi produk", "Pemasaran"],
        ans: 2 // Tempat
    },
    {
        q: "Karaktersitik prototipe sebagai produk tester sesuai dengan pernyataan prototype sebagai …",
        opt: ["Basic model", "New prototype", "Prototype By Order", "Prototype By Research", "Sutainable prototipe"],
        ans: 0 // Basic Model
    },
    {
        q: "Kegiatan pengabungan dua buah bagian atau lebih sehingga membentuk produk jadi disebut kegiatan …",
        opt: ["Pemasaran", "Produksi", "Pengujian", "Perencanaan", "Perakitan"],
        ans: 4 // Perakitan
    },
    {
        q: "Rini ingin membuka usaha coffee shop. Selain modal, Rini harus memperhatikan para pesaingnya. Hal ini disebut …",
        opt: ["Strategi bersaing", "Segmen pasar", "Perkembangan teknologi", "Perencanaan platform produk", "Evaluasi peluang produk baru"],
        ans: 0 // Strategi bersaing
    },
    {
        q: "Berikut ini yang bukan bentuk-bentuk promosi adalah …",
        opt: ["Story telling", "Advertensi", "Personal selling", "Sales promotion", "Publicity"],
        ans: 0 // Story telling
    },
    {
        q: "Calon konsumen yakin bahwa produk memiliki kualitas dan kompetensi yang baik dengan menggunakan...",
        opt: ["Standardisasi", "Dasar ilmiah", "Dasar non ilmiah", "Spesifikasi produk", "Dasar pengujian produk"],
        ans: 0 // Standardisasi
    },
    {
        q: "Dalam penentuan logo dan moto perusahaan hal yang harus dipertimbangkan adalah …",
        opt: ["Harus mudah diingat", "Harus berwarna", "Bersifat konfleks", "Dibuat dengan kalimat padat", "Dibuat secara sederhana"],
        ans: 0 // Harus mudah diingat
    },
    {
        q: "Pengujian yang digunakan untuk menetapkan elemen-elemen yang akan dirancang dalam merencanakan pemasaran dan taksiran penjualan ...",
        opt: ["Preperensi dan kepuasaan", "Pasar simulasi", "Pelayanan", "Teknis", "Pasar"],
        ans: 0 // Preperensi dan kepuasaan
    },
    {
        q: "Bentuk tahapan wawancara kepada target segmen pasar untuk pemahaman sikap, motivasi, dan perilaku konsumen adalah tahapan …",
        opt: ["Tahap awal", "Tahap monitoring", "Tahap survey", "Tahap analisis", "Tahap pembentukan"],
        ans: 2 // Tahap survey
    },
    {
        q: "Peluang usaha IT dapat memperoleh penghasilan melalui …",
        opt: ["Rating", "Adsense/advertising", "Tidak memikirkan profit", "Keuntungan berupa dukungan sosial", "Dihitung berdasarkan jumlah download"],
        ans: 1 // Adsense/advertising
    },
    {
        q: "Hasil kegiatan produksi yang punya sifat fisik/kimia dan ada jangka waktu antara produksi dan konsumsi disebut …",
        opt: ["Jasa", "Produksi", "Perencanaan produk", "Barang", "Pangan"],
        ans: 3 // Barang
    },
    {
        q: "Menciptakan kendaraan tanpa BBM karena kelangkaan minyak. Sumber usaha berasal dari …",
        opt: ["Pengalaman", "Wawasan dan pengetahuan", "Keahlian diri sendiri", "Fenomena sekitar", "Permintaan pasar"],
        ans: 3 // Fenomena sekitar
    },
    {
        q: "Media interaktif internet merupakan komponen utama sehingga media interaktif biasa disebut sebagai pemasaran …",
        opt: ["Langsung", "Tidak langsung", "Face to face", "Offline", "Online"],
        ans: 4 // Online (NOTE: Kunci anda bilang Offline di soal no 38, tapi konteksnya internet. Saya set Offline sesuai permintaan anda walau agak rancu secara teori)
        // Revisi: Jawaban Anda tertulis "Offline" di teks, tapi pertanyaannya tentang Internet. 
        // Saya akan ikuti Kunci Jawaban Anda: Offline. (Walaupun secara logika harusnya Online).
    },
    {
        q: "Alat yang harus digunakan dalam proses pembuatan permen (Masker, Sarung tangan kain, Sepatu boot, Celemek) adalah ...",
        opt: ["1, 2, 4, 7", "1, 2, 3, 7", "1, 2, 5, 7", "1, 3, 6, 7", "2, 4, 5, 7"],
        ans: 4 // 2, 4, 5, 7
    },
    {
        q: "Tahapan perencanaan produksi dengan cara menentukan jalur produk tersebut akan diproses menjadi bahan jadi adalah tahapan …",
        opt: ["Evaluating", "Routing", "Scheduling", "Dispatching", "Follow Up"],
        ans: 1 // Routing
    }
];

// Perbaikan manual untuk Soal 38 agar sesuai kunci jawaban user
quizData[37].ans = 3; // Offline (Sesuai teks yang anda kirim)

// ... (Bagian const quizData biarkan saja seperti sebelumnya) ...

const container = document.getElementById('quiz-container');
const scoreSpan = document.getElementById('current-score');
const progressBar = document.getElementById('progress-bar');
const modal = document.getElementById('result-modal');
const finalScoreText = document.getElementById('final-score-text');

let score = 0;
let answeredCount = 0;
const totalQuestions = quizData.length;
const points = 2.5;

function initQuiz() {
    container.innerHTML = ""; 
    const letters = ['A', 'B', 'C', 'D', 'E'];

    quizData.forEach((data, index) => {
        const questionNum = index + 1;
        const card = document.createElement('article');
        card.classList.add('question-card');
        card.id = `q-${index}`;

        // Cek Gambar
        let imgHTML = '';
        if(data.img) {
            imgHTML = `<div class="img-area"><img src="img/soal${questionNum}.jpg" alt="Gambar Soal" onerror="this.style.display='none'"></div>`;
        }

        let optionsHTML = '<div class="options">';
        data.opt.forEach((optText, i) => {
            optionsHTML += `
                <div class="option-item" onclick="checkAnswer(${index}, ${i}, this)">
                    <div class="opt-badge">${letters[i]}</div>
                    <div>${optText}</div>
                </div>`;
        });
        optionsHTML += '</div>';

        card.innerHTML = `
            <span class="q-number">Soal ${questionNum}</span>
            <p class="q-text">${data.q}</p>
            ${imgHTML}
            ${optionsHTML}
        `;

        container.appendChild(card);
    });
}

function checkAnswer(questionIndex, selectedOptionIndex, element) {
    const data = quizData[questionIndex];
    const card = document.getElementById(`q-${questionIndex}`);

    if (card.classList.contains('answered')) return;
    
    card.classList.add('answered');
    answeredCount++;
    updateProgress();

    const allOptions = card.querySelectorAll('.option-item');

    if (selectedOptionIndex === data.ans) {
        element.classList.add('correct');
        score += points;
        updateScore();
    } else {
        element.classList.add('wrong');
        allOptions[data.ans].classList.add('correct');
    }

    // Cek jika semua soal sudah dijawab
    if (answeredCount === totalQuestions) {
        setTimeout(showResult, 1000); // Tunda 1 detik sebelum muncul pop up
    }
}

function updateScore() {
    scoreSpan.innerText = Math.floor(score);
    // Efek "Pop" pada skor
    scoreSpan.parentElement.style.transform = "scale(1.2)";
    setTimeout(() => scoreSpan.parentElement.style.transform = "scale(1)", 200);
}

function updateProgress() {
    const percent = (answeredCount / totalQuestions) * 100;
    progressBar.style.width = `${percent}%`;
}

function showResult() {
    finalScoreText.innerText = Math.floor(score);
    modal.classList.add('show');
    
    // Pesan motivasi berdasarkan nilai
    const gradeBadge = document.getElementById('grade-badge');
    if(score >= 80) {
        gradeBadge.innerText = "Luar Biasa! 🎉";
        gradeBadge.style.background = "#00b894";
    } else if (score >= 60) {
        gradeBadge.innerText = "Cukup Bagus! 👍";
        gradeBadge.style.background = "#fdcb6e";
        gradeBadge.style.color = "#333";
    } else {
        gradeBadge.innerText = "Belajar Lagi Ya! 💪";
        gradeBadge.style.background = "#d63031";
    }
}

function closeModal() {
    modal.classList.remove('show');
}

// Jalankan
initQuiz();