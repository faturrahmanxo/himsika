// Data artikel & berita HIMSIKA UNSIKA.
// Artikel terbaru dikonversi dari situs resmi himsika.unsika.ac.id (foto tersimpan lokal).
import ImageUtama from "../assets/images/artikel&berita/MC-1.webp";
import ImageFGD from "../assets/images/artikel&berita/MC-2.webp";
import ImageFotbar from "../assets/images/artikel&berita/MC-3.webp";

// Foto artikel hasil migrasi dari website (folder wp-*)
const wpImages = import.meta.glob(
  "../assets/images/artikel&berita/wp-*/*.webp",
  {
    eager: true,
    import: "default",
  },
);
const img = (path) => wpImages[`../assets/images/artikel&berita/${path}`] ?? "";

const artikelData = [
    {
    id: 37,
    title:
      "Ketika Imajinasi Melampaui Batas dan Semangat Bersatu Menjadi Kekuatan, Himsika Merayakan Perjalanan melalui Revoist 6.0 “Beyond the Illusion: Unite to Spark, Bloom to Lead”",
    category: "Berita",
    date: "28 November 2026",
    datetime: "2026-11-28",
    image: img("wp-22568/cover.webp"),
    excerpt:
      "Pada hari Minggu, 8 November 2026, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang menyelenggarakan Revoist 6.0 sebagai bentuk…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-22568/01.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/02.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/03.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/04.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/05.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/06.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/07.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/08.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/09.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/10.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/11.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/12.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/13.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/14.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/15.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/16.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/17.webp"), alt: "Dokumentasi" },
          { src: img("wp-22568/18.webp"), alt: "Dokumentasi" },
        ],
      },
      {
        type: "paragraph",
        text: "Pada hari Minggu, 8 November 2026, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang menyelenggarakan Revoist 6.0 sebagai bentuk perayaan Dies Natalis Himsika yang ke-6. Mengusung tema “Beyond the Illusion: Unite to Spark, Bloom to Lead”, Revoist 6.0 mengajak seluruh mahasiswa Sistem Informasi untuk melampaui batasan diri, mengubah potensi yang sebelumnya dianggap sulit dicapai menjadi sesuatu yang nyata melalui tindakan, kreativitas, dan karya.",
      },
      {
        type: "paragraph",
        text: "Tema tersebut juga merepresentasikan pentingnya kebersamaan dalam perjalanan sebuah organisasi. Semangat untuk terus berkembang tidak hanya dibangun melalui pencapaian individu, tetapi juga melalui kolaborasi dan dukungan antarsesama. Melalui Revoist 6.0, Himsika berupaya menghadirkan ruang bagi mahasiswa untuk merayakan perjalanan organisasi sekaligus mengembangkan potensi, khususnya dalam bidang nonakademik.",
      },
      { type: "heading", text: "Tujuan dan Bentuk Kegiatan" },
      {
        type: "paragraph",
        text: "Revoist 6.0 bertujuan untuk memperingati hari jadi Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang yang ke-6, mempererat hubungan persaudaraan antarmahasiswa Sistem Informasi, serta membangun hubungan yang harmonis di lingkungan keluarga besar Himsika.",
      },
      {
        type: "paragraph",
        text: "Dalam pelaksanaannya, Revoist 6.0 menghadirkan berbagai kegiatan yang memadukan unsur perayaan, hiburan, kreativitas, dan apresiasi. Rangkaian kegiatan tersebut meliputi pembukaan simbolis dan pemotongan tumpeng sebagai penanda bertambahnya usia Himsika, penampilan angkatan, penampilan UKF seni, konser musik, serta Revoist Awards sebagai bentuk penghargaan terhadap individu yang memberikan warna dan kontribusi dalam lingkungan Himsika.",
      },
      {
        type: "paragraph",
        text: "Tidak hanya menjadi ruang untuk menikmati hiburan, Revoist 6.0 juga memberikan kesempatan kepada mahasiswa untuk menunjukkan bakat dan kreativitas melalui berbagai kompetisi yang menjadi salah satu bagian penting dalam rangkaian perayaan tahun ini.",
      },
      {
        type: "paragraph",
        text: "Kompetisi Revoist 6.0: Merayakan Kreativitas dan Potensi Mahasiswa",
      },
      {
        type: "paragraph",
        text: "Salah satu daya tarik Revoist 6.0 adalah penyelenggaraan kompetisi yang memberikan ruang bagi mahasiswa untuk menyalurkan minat, bakat, serta kreativitasnya. Melalui kompetisi, mahasiswa tidak hanya diajak untuk berpartisipasi dalam perayaan Dies Natalis, tetapi juga didorong untuk berani menunjukkan kemampuan dan menghasilkan karya.",
      },
      {
        type: "paragraph",
        text: "Pada tahun ini, terdapat dua kompetisi yang menjadi bagian dari rangkaian Revoist 6.0, yaitu Lomba Band dan Video Singkat Promosi Revoist 6.0 bertema Magic.",
      },
      {
        type: "paragraph",
        text: "Lomba Band menjadi wadah bagi mahasiswa untuk menunjukkan kemampuan bermusik, kreativitas, serta kekompakan dalam sebuah penampilan. Melalui kompetisi ini, setiap peserta memiliki kesempatan untuk memperlihatkan karakter musikal dan kemampuan berkolaborasi dalam menghadirkan pertunjukan yang menarik.",
      },
      {
        type: "paragraph",
        text: "Sementara itu, Video Singkat Promosi Revoist 6.0 bertema Magic menjadi ruang bagi mahasiswa untuk menuangkan ide kreatif melalui media audiovisual. Dengan mengangkat konsep magic yang selaras dengan tema besar Revoist 6.0, kompetisi ini mendorong peserta untuk mengemas pesan promosi secara menarik, inovatif, dan memiliki ciri khas tersendiri.",
      },
      {
        type: "paragraph",
        text: "Kedua kompetisi tersebut menunjukkan bahwa perayaan Dies Natalis Himsika tidak hanya berfokus pada hiburan, tetapi juga menjadi kesempatan bagi mahasiswa untuk mengeksplorasi potensi di luar kegiatan akademik. Setiap karya dan penampilan yang dihadirkan menjadi bagian dari semangat untuk terus bertumbuh, berani mencoba, dan melampaui batasan diri.",
      },
      { type: "heading", text: "Penampilan Seni dan Konser Musik" },
      {
        type: "image",
        image: img("wp-22568/16.webp"),
        alt: "Salinan Lav00126",
      },
      {
        type: "paragraph",
        text: "Suasana Revoist 6.0 turut dimeriahkan melalui berbagai penampilan yang melibatkan mahasiswa Sistem Informasi dan unit kegiatan seni. Penampilan angkatan serta UKF seni menjadi ruang bagi mahasiswa untuk memperlihatkan kreativitas dan bakat yang dimiliki, sekaligus menghadirkan hiburan bagi seluruh pengunjung.",
      },
      {
        type: "paragraph",
        text: "Kemeriahan perayaan semakin lengkap dengan kehadiran Anesthecy & Goodbye Mars sebagai Guest Star yang turut mengisi rangkaian konser musik Revoist 6.0. Kehadiran Guest Star menjadi salah satu bagian dari upaya menghadirkan pengalaman perayaan yang lebih meriah dan memberikan hiburan bagi keluarga besar Himsika maupun pengunjung yang hadir.",
      },
      {
        type: "paragraph",
        text: "Melalui perpaduan penampilan seni, kompetisi, dan konser musik, Revoist 6.0 menjadi momentum untuk mempertemukan berbagai potensi dan kreativitas mahasiswa dalam satu ruang perayaan.",
      },
      { type: "heading", text: "Revoist Awards: Apresiasi untuk Keluarga Besar Himsika" },
      {
        type: "image",
        image: img("wp-22568/01.webp"),
        alt: "Salinan Dscf9406",
      },
      {
        type: "paragraph",
        text: "Selain kompetisi, Revoist 6.0 juga menghadirkan Revoist Awards sebagai bentuk apresiasi terhadap individu-individu yang memiliki karakter, kontribusi, maupun keunikan tersendiri di lingkungan Himsika.",
      },
      {
        type: "paragraph",
        text: "Penghargaan ini menjadi salah satu cara untuk memberikan pengakuan atas keberagaman karakter dan peran yang turut mewarnai perjalanan organisasi. Melalui Revoist Awards, setiap individu diharapkan dapat merasa dihargai dan semakin termotivasi untuk terus memberikan kontribusi positif bagi Himsika.",
      },
      { type: "heading", text: "Congratulations to the Winners of Revoist 6.0!" },
      {
        type: "image",
        image: img("wp-22568/06.webp"),
        alt: "Salinan Img 1130",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "List pemenang Iconic Lecture Bapak Ahmad Khusaeri.",
          "List Pemenang Top Achiever Akademik: Balqis Kusuma Putri dan Non Akademik: Zhilan",
          "pemenang Spotlight Student akt 2026: Salma Ayu Ningtias",
          "pemenang Spotlight Student akt 25: Imelvi Karnia Zalukhu",
          "pemenang Spotlight Student akt 24: Ahmad Fahmi Hidayat",
          "pemenang Spotlight Student akt 23: Mochamad Ridwan Al Anshori",
          "Pengumuman pemenang RGT video kreatif: Tim saya, me and i.",
          "pengumuman pemenang lomba Solo Singer 1: Salsabila",
          "pengumuman pemenang lomba Solo Singer 2: genbi Falah",
          "pemenang lomba band 1: Eaze Band",
          "pemenang lomba band 2: Band Tar",
          "Pemenang lomba band 3: The bentol",
          "Best Performance Pensi: Akt 25",
          "pemenang magic stamp quest: Lacinta, disha, vika",
          "pengumuman best outfit of the night: Akbar, ratu agara",
        ],
      },
      {
        type: "paragraph",
        text: "Selamat kepada seluruh penerima penghargaan! Semoga apresiasi yang diberikan dapat menjadi motivasi untuk terus berkarya, berkembang, dan memberikan dampak positif bagi lingkungan sekitar.",
      },
      { type: "heading", text: "Penutup" },
      {
        type: "paragraph",
        text: "Secara keseluruhan, Revoist 6.0 menjadi momentum untuk merayakan perjalanan Himsika yang telah mencapai usia keenam. Melalui berbagai rangkaian kegiatan, mulai dari pembukaan simbolis, kompetisi, penampilan seni, konser musik, hingga pemberian penghargaan, perayaan ini menghadirkan ruang bagi mahasiswa Sistem Informasi untuk saling terhubung, mengekspresikan kreativitas, dan memperkuat rasa memiliki terhadap himpunan.",
      },
      {
        type: "paragraph",
        text: "Dengan mengusung tema “Beyond the Illusion: Unite to Spark, Bloom to Lead”, Revoist 6.0 membawa pesan bahwa setiap individu memiliki potensi untuk berkembang melampaui batasan yang dimilikinya. Namun, proses tersebut akan menjadi lebih bermakna ketika dijalani bersama melalui semangat persatuan, kolaborasi, dan saling mendukung.",
      },
      {
        type: "paragraph",
        text: "Enam tahun perjalanan Himsika bukan sekadar penanda bertambahnya usia organisasi, melainkan juga pengingat akan berbagai proses, perjuangan, dan kontribusi yang telah membentuknya hingga saat ini. Semoga semangat Revoist 6.0 dapat terus menyala, mendorong seluruh keluarga besar Himsika untuk bertumbuh, bertransformasi, dan bersama-sama membawa Himsika menuju masa depan yang lebih baik.",
      },
    ],
  },
  {
    id: 38,
    title:
      "Ketika Langkah Kecil dalam Teknologi Menghasilkan Karya, Mahasiswa Sistem Informasi Menguji Kemampuannya melalui Study Club 2026 “Small Steps in Technology Toward Greater Impact”",
    category: "Berita",
    date: "27 November 2026",
    datetime: "2026-11-27",
    image: img("wp-22561/cover.webp"),
    excerpt:
      "Study Club 2026 merupakan salah satu program kerja Himpunan Mahasiswa Sistem Informasi (Himsika) yang hadir sebagai wadah bagi mahasiswa untuk memperluas wawasan, mengembangkan…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-22561/01.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/02.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/03.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/04.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/05.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/06.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/07.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/08.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/09.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/10.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/11.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/12.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/13.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/14.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/15.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/16.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/17.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/18.webp"), alt: "Dokumentasi" },
          { src: img("wp-22561/19.webp"), alt: "Dokumentasi" },
        ],
      },
      {
        type: "paragraph",
        text: "Study Club 2026 merupakan salah satu program kerja Himpunan Mahasiswa Sistem Informasi (Himsika) yang hadir sebagai wadah bagi mahasiswa untuk memperluas wawasan, mengembangkan minat dan bakat, serta meningkatkan keterampilan di bidang teknologi informasi. Mengusung tema “Small Steps in Technology Toward Greater Impact”, kegiatan ini membawa semangat bahwa perkembangan dan inovasi teknologi tidak selalu dimulai dari langkah besar, melainkan melalui proses belajar, latihan, dan eksplorasi yang dilakukan secara konsisten.",
      },
      {
        type: "paragraph",
        text: "Pada pelaksanaannya, Study Club 2026 berfokus pada dua bidang pembelajaran, yaitu Data Analyst dan Web Development. Kedua bidang ini dipilih sebagai ruang bagi mahasiswa Sistem Informasi untuk mengenal lebih dalam keterampilan yang relevan dengan perkembangan teknologi, sekaligus membangun kemampuan praktis melalui rangkaian pembelajaran yang terarah.",
      },
      { type: "heading", text: "Tujuan dan Bentuk Kegiatan" },
      {
        type: "paragraph",
        text: "Study Club 2026 bertujuan untuk memberikan kesempatan kepada mahasiswa Sistem Informasi dalam mengembangkan kompetensi akademik dan keterampilan teknologi sesuai bidang yang diminati. Melalui program ini, peserta tidak hanya memperoleh pemahaman materi, tetapi juga didorong untuk menerapkan pengetahuan yang telah dipelajari ke dalam sebuah karya atau proyek.",
      },
      {
        type: "paragraph",
        text: "Kegiatan ini terbagi menjadi dua rangkaian utama, yaitu Study Club Batch dan Study Club Competition. Rangkaian Batch menjadi tahap pembelajaran dan pendampingan peserta, sedangkan Competition menjadi tahap implementasi sekaligus ajang untuk menguji hasil pembelajaran melalui proyek yang dikerjakan oleh peserta.",
      },
      { type: "heading", text: "Rangkaian Kegiatan" },
      {
        type: "paragraph",
        text: "Study Club Batch: Membangun Kompetensi melalui Pembelajaran Intensif",
      },
      {
        type: "paragraph",
        text: "Rangkaian Study Club 2026 diawali dengan pelaksanaan Study Club Batch pada 1 September hingga 22 Oktober 2026. Dalam rangkaian ini, peserta mengikuti total 12 pertemuan yang terbagi menjadi enam pertemuan untuk bidang Data Analyst dan enam pertemuan untuk bidang Web Development.",
      },
      {
        type: "image",
        image: img("wp-22561/01.webp"),
        alt: "Img 9719",
      },
      {
        type: "paragraph",
        text: "Pelaksanaan pembelajaran tahun ini turut menghadirkan kolaborasi bersama Haltev melalui format intensive bootcamp, dengan pemateri Kak Vannya. Melalui pendekatan pembelajaran yang terstruktur, peserta mendapatkan kesempatan untuk mempelajari materi secara bertahap sekaligus mengembangkan keterampilan praktis sesuai bidang yang dipilih.",
      },
      {
        type: "image",
        image: img("wp-22561/12.webp"),
        alt: "Pertemuan 2",
      },
      {
        type: "paragraph",
        text: "Pada bidang Data Analyst, peserta diperkenalkan dengan alur kerja seorang analis data, mulai dari dasar pemrograman Python, pengolahan data menggunakan NumPy dan Pandas, data cleaning, Exploratory Data Analysis (EDA), visualisasi data, hingga penyusunan dashboard menggunakan Streamlit. Rangkaian pembelajaran ini diarahkan agar peserta mampu mengolah data, menemukan pola, serta menyampaikan insight melalui visualisasi dan rekomendasi berbasis data.",
      },
      {
        type: "paragraph",
        text: "Sementara itu, pada bidang Web Development, peserta mempelajari tahapan pengembangan aplikasi web dari dasar. Materi mencakup HTML, CSS, JavaScript, pengembangan interaktivitas melalui DOM, pengelolaan database menggunakan Supabase, hingga proses publikasi proyek melalui Git dan GitHub Pages. Melalui rangkaian tersebut, peserta diarahkan untuk membangun aplikasi web yang dapat berjalan secara dinamis dan dipublikasikan secara daring.",
      },
      {
        type: "paragraph",
        text: "Antusiasme mahasiswa terhadap program ini terlihat dari keterlibatan 95 peserta yang berasal dari dua angkatan, dengan rincian 65 peserta pada bidang Data Analyst dan 30 peserta pada bidang Web Development. Jumlah tersebut menjadi bagian dari semangat bersama untuk terus belajar dan mengembangkan kemampuan di bidang teknologi informasi.",
      },
      {
        type: "image",
        image: img("wp-22561/09.webp"),
        alt: "Img 9799 1",
      },
      { type: "heading", text: "Study Club Competition: Menguji Kemampuan melalui Karya" },
      {
        type: "paragraph",
        text: "Setelah menyelesaikan rangkaian pembelajaran, Study Club 2026 berlanjut pada tahap puncak, yaitu Study Club Competition yang dilaksanakan pada 30 Oktober 2026 bertempat di Lantai 4 Fakultas Ilmu Komputer, Universitas Singaperbangsa Karawang.",
      },
      {
        type: "paragraph",
        text: "Competition menjadi ruang bagi peserta untuk mengimplementasikan materi yang telah diperoleh selama rangkaian Batch ke dalam proyek yang dikerjakan secara berkelompok. Pada bidang Data Analyst, peserta ditantang untuk mengembangkan dashboard berbasis dataset publik dengan menyajikan visualisasi, metrik, filter, serta insight dan rekomendasi yang relevan. Sementara itu, pada bidang Web Development, peserta mengembangkan proyek aplikasi web dengan menerapkan teknologi HTML, CSS, JavaScript, Supabase, serta melakukan proses deployment melalui GitHub Pages.",
      },
      {
        type: "paragraph",
        text: "Lebih dari sekadar menghasilkan proyek, kompetisi ini menjadi kesempatan bagi peserta untuk menunjukkan kemampuan berpikir kritis, pemecahan masalah, kreativitas, dan kolaborasi. Peserta juga dituntut untuk memahami serta mampu menjelaskan proses dan hasil pekerjaan yang telah dikembangkan.",
      },
      {
        type: "paragraph",
        text: "Rangkaian kompetisi ini diikuti oleh 70 peserta, yang terdiri dari 52 peserta bidang Data Analyst dan 18 peserta bidang Web Development. Melalui kompetisi tersebut, hasil dari proses pembelajaran tidak hanya berhenti pada pemahaman materi, tetapi diwujudkan menjadi karya yang dapat ditampilkan dan diapresiasi.",
      },
      {
        type: "image",
        image: img("wp-22561/19.webp"),
        alt: "Img 9782",
      },
      { type: "heading", text: "Apresiasi dan Penghargaan" },
      {
        type: "paragraph",
        text: "Sebagai bentuk penghargaan atas usaha, kreativitas, dan kontribusi peserta selama rangkaian Study Club 2026, Himsika memberikan apresiasi kepada peserta yang berhasil meraih pencapaian dalam Study Club Competition maupun kategori penghargaan lainnya.",
      },
      {
        type: "paragraph",
        text: "Congratulations to the Winners of Study Club Competition and Award!",
      },
      { type: "heading", text: "Study Club Competition" },
      { type: "heading", text: "Data analyst" },
      {
        type: "list",
        ordered: false,
        items: [
          "Juara 1 Pattern",
          "Juara 2 Machine Learning",
        ],
      },
      { type: "heading", text: "Web Development" },
      {
        type: "list",
        ordered: false,
        items: [
          "Juara 1 Flask",
          "Juara 2 React",
        ],
      },
      { type: "heading", text: "Data analyst" },
      {
        type: "list",
        ordered: false,
        items: [
          "The Active Spirit ( Bilqis luthfiazra danies)",
          "The Curious Learner ( Fitria Septi Ramadhani)",
        ],
      },
      { type: "heading", text: "Web Development" },
      {
        type: "list",
        ordered: false,
        items: [
          "The Active Spirit (Ramzi Aprilla Ruslan)",
          "The Curious Learner (Muhammad Aji Nur Majid)",
        ],
      },
      {
        type: "paragraph",
        text: "Selamat kepada seluruh pemenang atas pencapaian yang telah diraih! Semoga penghargaan ini menjadi motivasi untuk terus mengembangkan kemampuan, menghasilkan karya yang lebih baik, dan berani mengambil kesempatan baru di bidang teknologi informasi.",
      },
      { type: "heading", text: "Penutup" },
      {
        type: "paragraph",
        text: "Melalui Study Club 2026, Himsika berharap kegiatan ini dapat menjadi salah satu langkah awal bagi mahasiswa Sistem Informasi untuk terus mengeksplorasi potensi dan mengembangkan kompetensi di bidang teknologi. Perjalanan yang dimulai dari pembelajaran dasar, dilanjutkan dengan praktik, hingga diwujudkan melalui kompetisi menjadi pengingat bahwa setiap kemampuan besar tumbuh dari proses yang konsisten.",
      },
      {
        type: "paragraph",
        text: "Sebab, setiap langkah kecil dalam belajar dan berkarya memiliki peluang untuk menghadirkan dampak yang lebih besar. Teruslah belajar, berkolaborasi, dan berkembang bersama Study Club!",
      },
    ],
  },
  {
    id: 39,
    title:
      "Ketika Perjalanan sebagai Mahasiswa Sistem Informasi Dimulai, Kebersamaan dan Kolaborasi Tumbuh melalui Information System Gathering 2026  “Bersatu dalam Kebersamaan, Membangun Karakter Kuat dengan Menumbuhkan Semangat Kolaborasi.”",
    category: "Berita",
    date: "27 November 2026",
    datetime: "2026-11-27",
    image: img("wp-22522/cover.webp"),
    excerpt:
      "Karawang — Pada Sabtu dan Minggu, 10–11 Oktober 2026, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang (UNSIKA) menyelenggarakan…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-22522/01.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/02.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/03.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/04.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/05.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/06.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/07.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/08.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/09.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/10.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/11.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/12.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/13.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/14.webp"), alt: "Dokumentasi" },
          { src: img("wp-22522/15.webp"), alt: "Dokumentasi" },
        ],
      },
      {
        type: "paragraph",
        text: "<b>Karawang</b> — Pada Sabtu dan Minggu, 10–11 Oktober 2026, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang (UNSIKA) menyelenggarakan kegiatan <i>Information System Gathering</i> (ISGATH) 2026 di Agro Kartika Karawang. Mengusung tema <i>“Bersatu dalam Kebersamaan, Membangun Karakter Kuat dengan Menumbuhkan Semangat Kolaborasi”</i>, acara ini menjadi tahap kaderisasi terakhir bagi mahasiswa baru Sistem Informasi angkatan 2026. Kegiatan ini menggabungkan pengakraban, pembentukan karakter, dan pembekalan awal mengenai dunia keilmuan Sistem Informasi serta lingkungan organisasi kemahasiswaan.",
      },
      {
        type: "image",
        image: img("wp-22522/cover.webp"),
        alt: "Lav08694",
      },
      { type: "heading", text: "Tujuan Kegiatan" },
      {
        type: "paragraph",
        text: "ISGATH 2026 dirancang sebagai wadah untuk mempererat hubungan antarmahasiswa sekaligus mempersiapkan mereka menghadapi perkuliahan. Secara rinci, kegiatan ini bertujuan untuk:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Mempererat tali persaudaraan, rasa kekeluargaan, solidaritas, serta kemampuan kerja sama dan adaptasi mahasiswa baru.",
          "Memberikan pembekalan keilmuan mengenai pola pikir mahasiswa Sistem Informasi, ruang lingkup dunia industri, peluang karier, hingga logika berpikir sistematis.",
          "Memperkenalkan struktur dan peran organisasi kemahasiswaan (Himsika) serta membentuk identitas angkatan secara demokratis.",
        ],
      },
      {
        type: "image",
        image: img("wp-22522/x01.webp"),
        alt: "Lav07417 1",
      },
      { type: "heading", text: "Acara dan Bentuk Kegiatan" },
      {
        type: "paragraph",
        text: "Acara ini memadukan sesi akademis, diskusi, praktik langsung, hingga aktivitas kebersamaan di alam terbuka dengan alur sebagai berikut:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "<b>Opening Ceremony:</b> Pembukaan acara yang diwarnai prosesi simbolis bunga matahari sebagai lambang harapan, kebebasan, dan diterimanya mahasiswa baru ke dalam keluarga besar Sistem Informasi.",
          "<b>Pembekalan Keilmuan & Praktik Proyek:</b> Terdiri dari Pemaparan Materi 1 (<i>Pembentukan Mindset Mahasiswa Sistem Informasi</i>), <i>Talkshow</i> (<i>Dunia Sistem Informasi dan Peluang Kariernya</i>), serta Materi 2 (<i>Think in Systems: Membangun Logika dengan Flowchart</i>). Pemahaman tersebut langsung diterapkan melalui praktikum berkelompok <b>Flow Puzzle Challenge</b> menggunakan Figma (termasuk logika keputusan dan <i>error handling</i>), yang hasilnya kemudian dipresentasikan dalam sesi <b>Mini Pameran</b>.",
          "<b>Pengenalan Organisasi & Demokrasi Angkatan:</b> Diisi dengan <i>Sharing Session</i> dan FGD singkat bersama pengurus Himsika mengenai divisi dan program kerja, serta <b>Pemilihan Ketua Angkatan Sistem Informasi 2026</b> melalui pemaparan visi-misi dan pemungutan suara.",
          "<b>Aktivitas Pengakraban:</b> Meliputi <i>outbound</i> untuk membangun strategi dan kekompakan, pentas seni dan bakat untuk menyalurkan kreativitas, serta jelajah malam untuk melatih keberanian dan saling dukung antarpeserta.",
          "<b>Prosesi Pengukuhan:</b> Momen puncak kaderisasi yang ditandai dengan penyalaan api unggun, pembacaan sumpah oleh Ketua Himpunan, dan pengibaran bendera Panji Himsika sebagai simbol resminya angkatan 2026 menjadi bagian dari keluarga besar Himsika.",
          "<b>Hiburan & Penutupan:</b> Rangkaian acara diakhiri dengan senam pagi, <i>Colour Party</i>, <i>games</i>, putar hadiah, penyampaian kesan-pesan, serta <i>Closing Ceremony</i> sebagai refleksi akhir kegiatan.",
        ],
      },
      {
        type: "image",
        image: img("wp-22522/x02.webp"),
        alt: "Lav07800",
      },
      { type: "heading", text: "Penutupan" },
      {
        type: "image",
        image: img("wp-22522/x03.webp"),
        alt: "Lav07872",
      },
    ],
  },
  {
    id: 40,
    title:
      "Ketika Gerbang Masuk menuju Prodi mulai terbuka, Mahasiswa belajar Keterampilan Manajemen melalui Latihan Keterampilan Manajemen Mahasiswa Pra-Dasar 2026 “Ignite Within: Bentuk Dirimu, Pimpin Jalanmu”",
    category: "Berita",
    date: "27 November 2026",
    datetime: "2026-11-27",
    image: img("wp-22493/cover.webp"),
    excerpt:
      "JAKARTA — Pada Kamis, 27 Agustus 2026, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer UNSIKA menyelenggarakan LKMM Pra-Dasar 2026 di Aula Syekh Quro UNSIKA.…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-22493/01.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/02.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/03.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/04.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/05.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/06.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/07.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/08.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/09.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/10.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/11.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/12.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/13.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/14.webp"), alt: "Dokumentasi" },
          { src: img("wp-22493/15.webp"), alt: "Dokumentasi" },
        ],
      },
      {
        type: "paragraph",
        text: "<b>JAKARTA</b> — Pada Kamis, 27 Agustus 2026, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer UNSIKA menyelenggarakan <b>LKMM Pra-Dasar 2026</b> di Aula Syekh Quro UNSIKA. Kegiatan kaderisasi tingkat program studi ini ditujukan bagi mahasiswa baru Sistem Informasi angkatan 2026 dengan mengusung tema <i>“Ignite Within: Bentuk Dirimu, Pimpin Jalanmu”</i>.",
      },
      {
        type: "image",
        image: img("wp-22493/x01.webp"),
        alt: "Img 8784 1",
      },
      { type: "heading", text: "Tujuan Kegiatan" },
      {
        type: "paragraph",
        text: "Sebagai program kerja Himpunan Mahasiswa Sistem Informasi, LKMM Pra-Dasar 2026 berfungsi sebagai bekal awal bagi mahasiswa baru selama menempuh pendidikan di perguruan tinggi. Secara spesifik, kegiatan ini bertujuan untuk:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Membantu mahasiswa baru mengenali potensi serta karakteristik dirinya.",
          "Mengembangkan keterampilan dasar manajemen diri dan pemahaman mengenai pentingnya komunikasi, kerja sama, serta tanggung jawab.",
          "Memperkenalkan lingkungan organisasi kemahasiswaan sebagai wadah untuk berkembang dan berkontribusi.",
          "Menanamkan nilai bahwa kepemimpinan berawal dari kemampuan mengenali, membentuk, dan mengarahkan diri sendiri sebelum memimpin orang lain.",
        ],
      },
      { type: "heading", text: "Acara dan Bentuk Kegiatan" },
      {
        type: "paragraph",
        text: "Acara ini tidak sekadar menyajikan materi satu arah, melainkan menggabungkan pembelajaran interaktif dan praktik langsung melalui susunan kegiatan berikut:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "<b>Opening Ceremony:</b> Pembukaan acara yang diisi dengan laporan ketua pelaksana dan sambutan sebagai penanda dimulainya proses pengenalan lingkungan prodi dan kaderisasi awal.",
          "<b>Pemaparan Materi:</b> Sesi pembekalan wawasan dasar seputar pengembangan potensi diri, pengelolaan tanggung jawab, keterampilan manajemen mahasiswa, serta pembentukan karakter untuk menghadapi tantangan perkuliahan.",
          "<b>Critical Student Discussion (CSD):</b> Forum diskusi kelompok terarah yang melatih mahasiswa mengidentifikasi masalah, berpikir kritis, bertukar pikiran, serta membangun keberanian dalam menyampaikan gagasan.",
          "<b>Debat:</b> Sesi untuk melatih kemampuan berbicara di depan umum, menyusun argumen berbasis alasan logis, serta menumbuhkan sikap terbuka dan objektif dalam menghargai perbedaan pandangan.",
          "<b>Kegiatan Interaktif dan Istirahat:</b> Sesi selingan untuk menjaga antusiasme, meningkatkan keterlibatan peserta, serta mempererat komunikasi dan kerja sama antarmahasiswa.",
          "<b>Closing Ceremony:</b> Sesi penutup yang menandai berakhirnya seluruh rangkaian pelaksanaan LKMM Pra-Dasar 2026.",
        ],
      },
      { type: "heading", text: "Penutupan" },
      {
        type: "paragraph",
        text: "Mahasiswa baru diharapkan mampu beradaptasi dengan dinamika kampus, terus mengembangkan potensi, serta bertanggung jawab atas langkah yang diambil selama masa studi.",
      },
      {
        type: "image",
        image: img("wp-22493/x04.webp"),
        alt: "Salinan Lav06450",
      },
    ],
  },
{
    id: 5,
    is_hot: true,
    title:
      "Mengenal Dunia Kerja Digital Banking, Himsika Gelar Information System Company Tour 2026 ke Menara blu",
    category: "Berita",
    date: "26 September 2026",
    datetime: "2026-09-26",
    image: img("wp-21974/cover.webp"),
    excerpt:
      "JAKARTA — Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang (Himsika) kembali menyelenggarakan salah satu program kerja strategisnya, yaitu Information System Company Tour (ISCT) 2026, pada Rabu,…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-21974/01.webp"), alt: "Salinan IMG_9701" },
          { src: img("wp-21974/02.webp"), alt: "Salinan IMG_9442" },
          { src: img("wp-21974/03.webp"), alt: "Salinan IMG_9556" },
          { src: img("wp-21974/04.webp"), alt: "Salinan IMG_9534" },
          { src: img("wp-21974/05.webp"), alt: "Salinan IMG_9705" },
          { src: img("wp-21974/06.webp"), alt: "IMG_9664" },
          { src: img("wp-21974/07.webp"), alt: "IMG_9513" },
          { src: img("wp-21974/08.webp"), alt: "IMG_9663" },
          { src: img("wp-21974/09.webp"), alt: "IMG_9394" },
          { src: img("wp-21974/10.webp"), alt: "IMG_9670" },
          { src: img("wp-21974/11.webp"), alt: "IMG_9694" },
          { src: img("wp-21974/12.webp"), alt: "IMG_9714" },
          { src: img("wp-21974/13.webp"), alt: "IMG_9448" },
          { src: img("wp-21974/14.webp"), alt: "IMG_9672" },
        ],
      },
      {
        type: "paragraph",
        text: "<b>JAKARTA</b> — Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang (Himsika) kembali menyelenggarakan salah satu program kerja strategisnya, yaitu <b>Information System Company Tour (ISCT) 2026</b>, pada Rabu, 24 Juni 2026. Kegiatan kunjungan industri ini bertujuan untuk memberikan gambaran secara langsung mengenai iklim kerja profesional, tata kelola teknologi, serta penerapan ilmu sistem informasi di dunia industri nyata.",
      },
      {
        type: "paragraph",
        text: "Pada edisi tahun ini, Himsika berkesempatan mengunjungi kantor pusat <b>blu by BCA Digital</b> yang berlokasi di Menara blu, Jakarta Pusat. Sebanyak 36 mahasiswa aktif Sistem Informasi angkatan 2023 hingga 2025 berpartisipasi penuh antusias hingga seluruh kuota yang disediakan terisi penuh.",
      },
      { type: "heading", text: "Eksplorasi Profil Bisnis dan Keamanan Siber" },
      {
        type: "paragraph",
        text: "Rangkaian acara diawali dengan sambutan hangat dan pembukaan resmi dari pihak manajerial BCA Digital serta perwakilan pengurus Himsika. Acara kemudian dilanjutkan dengan pemutaran video <i>company profile</i> untuk mengenalkan rekam jejak, budaya kerja, serta inovasi perbankan digital yang dikembangkan oleh blu. Suasana semakin interaktif saat memasuki sesi kuis, di mana para mahasiswa berkesempatan menjawab pertanyaan seputar materi yang ditayangkan dan mendapatkan apresiasi menarik langsung dari pihak blu.",
      },
      {
        type: "paragraph",
        text: "Memasuki agenda inti, para peserta dibekali paparan materi mendalam yang terbagi ke dalam dua sesi:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Profil Bisnis & Operasional blu (<i>Inside & Outside BCA Digital</i>): Membedah arsitektur bisnis perbankan digital, integrasi layanan finansial berbasis aplikasi, serta peran penting sistem informasi dalam mendukung ekosistem digital.",
          "Keamanan Siber (<i>Enterprise Security</i>): Membahas strategi perlindungan data, mitigasi risiko siber, dan standar keamanan infrastruktur teknologi perbankan modern.",
        ],
      },
      { type: "heading", text: "Office Tour dan Penyerahan Cendera Mata" },
      {
        type: "paragraph",
        text: "Usai sesi materi dan tanya jawab yang dinamis, para peserta diajak berkeliling (<i>office tour</i>) untuk melihat secara langsung lingkungan kerja modern di Menara blu serta mengeksplorasi fasilitas area perkantoran. Rangkaian acara diisi pula dengan sesi ramah tamah (<i>free time</i>) yang memberikan ruang bagi mahasiswa untuk berdiskusi dan memperluas jaringan.",
      },
      {
        type: "paragraph",
        text: "<i>[Gambar 1. Penyerahan sertifikat Ketua Pelaksana ISCT kepada pihak Blu]</i>",
      },
      {
        type: "paragraph",
        text: "Kegiatan formal di Menara blu ditutup dengan penyerahan sertifikat dan plakat kenang-kenangan oleh Ketua Pelaksana ISCT 2026 kepada perwakilan pimpinan BCA Digital sebagai simbol apresiasi dan kerja sama. Sebelum bertolak kembali ke Karawang, seluruh rangkaian acara diakhiri dengan agenda <i>free time</i> bagi para peserta di kawasan Thamrin City, Jakarta Pusat.",
      },
      {
        type: "paragraph",
        text: "[Gambar 2. Dokumentasi bersama perwakilan pihak Blu]",
      },
      {
        type: "paragraph",
        text: "Melalui penyelenggaraan ISCT 2026 ini, Himsika berharap para mahasiswa dapat memperoleh wawasan praktis, memotivasi kesiapan karir di bidang perbankan digital dan teknologi informasi, serta memperkuat hubungan sinergis antara akademisi dan dunia industri.",
      },
    ],
  },
  {
    id: 6,
    title:
      "Sajikan Seminar, Pameran, dan Kompetisi Nasional: Himsika Sukses Gelar Rangkaian Megah Education Fair 2026",
    category: "Berita",
    date: "26 September 2026",
    datetime: "2026-09-26",
    image: img("wp-21949/cover.webp"),
    excerpt:
      "KARAWANG — Himpunan Mahasiswa Sistem Informasi (Himsika) sukses menyelenggarakan seluruh rangkaian kegiatan Education Fair (Edufair) 2026. Mengusung tema besar “Transforming Digital Business with Generative AI: From…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-21949/01.webp"), alt: "IMG_20260525_140806" },
          { src: img("wp-21949/02.webp"), alt: "DSCF6284" },
          { src: img("wp-21949/03.webp"), alt: "DSCF6346" },
          { src: img("wp-21949/04.webp"), alt: "DSCF5870" },
          { src: img("wp-21949/05.webp"), alt: "IMG_20260525_140444" },
          { src: img("wp-21949/06.webp"), alt: "DSCF6057" },
          { src: img("wp-21949/07.webp"), alt: "IMG_20260525_185810" },
          { src: img("wp-21949/08.webp"), alt: "DSCF6284" },
          { src: img("wp-21949/09.webp"), alt: "DSCF6346" },
          { src: img("wp-21949/10.webp"), alt: "DSCF5964" },
          { src: img("wp-21949/11.webp"), alt: "DSCF6310" },
          { src: img("wp-21949/12.webp"), alt: "DSCF6090" },
          { src: img("wp-21949/13.webp"), alt: "DSCF6004" },
          { src: img("wp-21949/14.webp"), alt: "DSCF5999" },
          { src: img("wp-21949/15.webp"), alt: "IMG_1473" },
        ],
      },
      {
        type: "paragraph",
        text: "<b>KARAWANG</b> — Himpunan Mahasiswa Sistem Informasi (Himsika) sukses menyelenggarakan seluruh rangkaian kegiatan <b>Education Fair (Edufair) 2026</b>. Mengusung tema besar <i>“Transforming Digital Business with Generative AI: From Strategy to Hands-On Solution”</i> serta <i>“Creative Digital Entrepreneurship Through User-Centered Innovation”</i>, Edufair 2026 hadir sebagai wadah strategis untuk memperluas wawasan akademis, mengasah keterampilan praktis, hingga menguji inovasi digital mahasiswa dan pelajar di tingkat nasional.",
      },
      {
        type: "paragraph",
        text: "Rangkaian kegiatan Edufair 2026 terbagi ke dalam dua pilar utama, yaitu <b>Silogy Nexpo</b> sebagai pembuka acara secara luring dan <b>Silogy National Competition</b> sebagai pilar kompetisi nasional berbasis daring.",
      },
      {
        type: "heading",
        text: "1. Silogy Nexpo 2026: Edukasi dan Pameran Inovasi Digital",
      },
      {
        type: "paragraph",
        text: "Rangkaian Edufair 2026 resmi dimulai melalui gelaran <b>Silogy Nexpo 2026</b> yang berlangsung meriah secara luring di Aula Husni Hamid, Komplek Pemda Karawang, pada Sabtu, 23 Mei 2026. Acara dibuka secara resmi melalui <i>Opening Ceremony</i> oleh Kepala Jurusan Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang, Bapak Carudin M.Kom., usai penyampaian laporan oleh Ketua Pelaksana.",
      },
      {
        type: "paragraph",
        text: "<i>[Gambar 1. Pembukaan Edufair oleh Kepala Jurusan]</i>",
      },
      {
        type: "paragraph",
        text: "Silogy Nexpo menyajikan dua pilar kegiatan utama:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Seminar & Workshop Nasional: Menghadirkan sesi Seminar Nasional (<i>Strategic Transformation of Digital Business with Generative AI</i>) bersama Miftah Muhammad Farhan (<i>Senior Software Engineer & Frontend Developer</i> di Dibimbing) dan Fariz Rizky Rizaldy (<i>Software Developer</i> di SALT). Rangkaian dilanjutkan dengan Workshop Nasional (<i>Hands-On Generative AI for Digital Business Solutions</i>) bersama Emirsyah Rafsanjani (<i>Generative AI Mentor Trainee</i> di BlockDev) di mana peserta melakukan praktik langsung solusi bisnis berbasis AI.",
          "Pameran Karya Digital (<i>Silogy Nexpo Exhibition</i>): Area pameran menampilkan puluhan karya digital inovatif mahasiswa, mulai dari proyek pengembangan <i>Website</i>, <i>Mobile Apps</i>, desain <i>UI/UX</i>, <i>Desain Grafis</i>, <i>Business Paper</i>, hingga solusi berbasis <i>Internet of Things (IoT)</i>.",
        ],
      },
      {
        type: "heading",
        text: "2. Silogy National Competition 2026: Unjuk Gigi Talenta Digital Nasional",
      },
      {
        type: "paragraph",
        text: "Sebagai puncak sekaligus penutup rangkaian Edufair 2026, Himsika menggelar Silogy National Competition 2026. Bertujuan menjaring talenta muda berbakat, kompetisi nasional ini diikuti oleh 65 tim pendaftar dari kategori pelajar SMA/SMK/MA hingga mahasiswa dari berbagai perguruan tinggi di Indonesia (47 pendaftar UI/UX Design dan 18 pendaftar Business Plan). Setelah melalui tahap seleksi karya yang ketat, 10 tim finalis terbaik berhak melaju ke babak puncak.",
      },
      {
        type: "paragraph",
        text: "<i>[Gambar 2. Penutupan Rangkaian Education Fair 2026]</i>",
      },
      {
        type: "paragraph",
        text: "Babak Puncak/Final dilaksanakan secara <i>full online</i> melalui Zoom Meeting pada Selasa, 7 Juli 2026. Dimulai pukul 08.00 WIB dengan pembukaan dan pengondisian peserta, agenda berlanjut ke sesi presentasi karya di hadapan dewan juri dosen Fakultas Ilmu Komputer UNSIKA, yaitu Ade Andri Hendriadi, S.Si., M.Kom. dan Hannie, S.Kom., M.M.S.I. (Juri Business Plan), serta Garno, M.Kom. dan Aji Primajaya, S.Si., M.Kom. (Juri UI/UX Design).",
      },
      {
        type: "paragraph",
        text: "Tepat pada pukul 11.45 WIB, diumumkan jajaran pemenang Silogy National Competition 2026:",
      },
      { type: "paragraph", text: "<b>Kategori Business Plan:</b>" },
      {
        type: "list",
        ordered: true,
        items: [
          "🥇 Juara 1: Tim Info Magang — Universitas Singaperbangsa Karawang",
          "🥈 Juara 2: Tim Ngaduin AI — Sekolah Vokasi IPB University",
          "🥉 Juara 3: Tim Trishara — Universitas Tidar",
        ],
      },
      { type: "paragraph", text: "<b>Kategori UI/UX Design:</b>" },
      {
        type: "list",
        ordered: true,
        items: [
          "🥇 Juara 1: Tim Khalifah — Universitas Pendidikan Indonesia",
          "🥈 Juara 2: Tim Karolina — Telkom University",
          "🥉 Juara 3: Tim Ga Seriussss Jujur — Universitas Diponegoro",
        ],
      },
      { type: "heading", text: "Penutupan Resmi Rangkaian Edufair 2026" },
      {
        type: "paragraph",
        text: "Seluruh rangkaian megah Education Fair 2026 secara resmi ditutup melalui <i>Closing Ceremony</i> oleh Koordinator Program Studi Sistem Informasi, Azhari Ali Ridha, S.Si., M.Kom.",
      },
      {
        type: "paragraph",
        text: "Pihak program studi mengapresiasi tinggi komitmen dan konsistensi Himsika dalam menyelenggarakan perhelatan akademis dan kompetisi yang inklusif serta berdampak luas. Melalui Edufair 2026, Himsika membuktikan perannya dalam mendorong lahirnya generasi muda yang adaptif, inovatif, serta siap memimpin transformasi bisnis dan teknologi digital di Indonesia.",
      },
    ],
  },
  {
    id: 1,
    title:
      'Pererat Hubungan dan Berbagi Inovasi, HIMSIKA UNSIKA Gelar Studi Banding "Make Connection × Standing" Bersama HIMATIF UNPAD',
    category: "Kegiatan",
    date: "09 Mei 2026",
    datetime: "2026-05-09",
    image: ImageUtama,
    excerpt:
      'HIMSIKA UNSIKA sukses menyelenggarakan kolaborasi "Make Connection × Standing" bersama HIMATIF UNPAD sebagai upaya mempererat relasi dan berbagi inspirasi.',
    content: [
      {
        type: "paragraph",
        // PENTING: Gunakan string biasa, HTML tag dimasukkan ke dalam kutip
        text: '<strong>JATINANGOR</strong>  — Dalam upaya memperluas cakrawala organisasi dan membangun jejaring akademis yang kuat, Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang sukses menyelenggarakan salah satu program kerja unggulannya, "Make Connection × Standing". Pada kesempatan kali ini, kegiatan tersebut dilaksanakan melalui kolaborasi sinergis dengan program kerja milik Himpunan Mahasiswa Teknik Informatika (Himatif Unpad) yang bernama "Standing". Kolaborasi dua program kerja ini mengusung tajuk resmi "Make Connection × Standing" dengan tema kegiatan “Menjalin Relasi, Berbagi Inspirasi untuk Organisasi yang Berkualitas” dan berlangsung pada Sabtu, 9 Mei 2026.',
      },
      {
        type: "paragraph",
        text: "Bertempat di Gedung Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA) Unpad, Jatinangor, pertemuan antara dua himpunan berbasis teknologi informasi ini berlangsung dengan hangat, interaktif, dan penuh semangat kolaboratif.",
      },
      {
        type: "heading",
        text: "Sinergi Profil Organisasi dan Pertukaran Ide",
      },
      {
        type: "paragraph",
        text: `Rangkaian acara "Make Connection x Standing" diawali dengan sesi pembukaan formal yang kemudian dilanjutkan dengan pemaparan profil masing-masing himpunan. Melalui sesi ini, baik Himsika maupun Himatif berkesempatan untuk mengenalkan visi, misi, struktur kepengurusan, serta program kerja unggulan yang menjadi fokus utama dalam periode kepengurusan masing-masing. Pemaparan ini membuka ruang diskusi awal mengenai perbedaan dan persamaan tantangan struktural yang dihadapi oleh kedua himpunan tersebut.`,
      },
      {
        type: "image",
        image: ImageUtama,
        alt: "Foto bersama Ketua Pelaksana",
        caption:
          "[Gambar 1. Foto bersama Ketua Pelaksana Make Connection & Ketua Himatif]",
      },
      {
        type: "paragraph",
        text: "Setelah pengenalan struktural secara makro, agenda berlanjut ke inti kolaborasi, yaitu Focus Group Discussion (FGD). Dalam sesi FGD ini, para pengurus dari kedua himpunan dibagi ke dalam beberapa kelompok berdasarkan bidang kerja atau divisi yang setara (seperti divisi internal, eksternal, pengembangan sumber daya mahasiswa, hingga riset dan teknologi).",
      },
      {
        type: "paragraph",
        text: "<br />Sesi diskusi kelompok ini berlangsung interaktif, di mana masing-masing himpunan saling bertukar pikiran mengenai efektivitas program kerja, pengelolaan konflik internal, hingga strategi adaptasi organisasi mahasiswa di tengah perkembangan teknologi yang dinamis.",
      },
      {
        type: "image",
        image: ImageFGD,
        alt: "Suasana Diskusi FGD",
        caption:
          "Gambar 2. Sesi Focus Group Discussion (FGD) yang berlangsung interaktif",
      },
      {
        type: "heading",
        text: "Mempererat Keakraban di Kampus Jatinangor",
      },
      {
        type: "paragraph",
        text: "Setelah diskusi yang cukup mendalam dan produktif, rangkaian kegiatan ditutup dengan agenda yang lebih santai dan rekreatif, yaitu Campus Tour dimana kami mengelilingi kampus Unpad dipandu oleh teman-teman Himatif. Sembari menikmati suasana asri Jatinangor, momen ini dimanfaatkan oleh para peserta untuk saling berbincang secara informal, mempererat kedekatan personal, dan memperluas jaringan pertemanan antar-mahasiswa.",
      },
      {
        type: "paragraph",
        text: "<br />Kegiatan studi banding kolaboratif ini diakhiri dengan penyerahan plakat kenang-kenangan sebagai simbol dimulainya hubungan baik antara kedua belah pihak, diikuti dengan sesi foto bersama seluruh fungsionaris yang hadir.",
      },
      {
        type: "image",
        image: ImageFotbar,
        alt: "Sesi foto bersama",
        caption: "Gambar 3. Sesi foto bersama HIMSIKA UNSIKA × HIMATIF UNPAD",
      },
      {
        type: "paragraph",
        text: 'Melalui kolaborasi "Make Connection × Standing" ini, Himsika Unsika tidak hanya membawa pulang perspektif baru dalam pengelolaan organisasi, tetapi juga berhasil meletakkan batu pertama bagi potensi kolaborasi akademis maupun non-akademis dengan Himatif Unpad di masa yang akan datang.',
      },
    ],
  },
  {
    id: 7,
    title:
      "Revoist 5.0  “Symphony in Celebration of Light, Laughs, and Legacy”",
    category: "Berita",
    date: "18 November 2025",
    datetime: "2025-11-18",
    image: img("wp-20685/cover.webp"),
    excerpt: "“Symphony in Celebration of Light, Laughs, and Legacy”",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-20685/01.webp"), alt: "2013_0101_22054500" },
          { src: img("wp-20685/02.webp"), alt: "2013_0101_22104900" },
          { src: img("wp-20685/03.webp"), alt: "2013_0101_23080800" },
          { src: img("wp-20685/04.webp"), alt: "2013_0102_03442500" },
          { src: img("wp-20685/05.webp"), alt: "2013_0102_00354800" },
          { src: img("wp-20685/06.webp"), alt: "IMG_0268" },
          { src: img("wp-20685/07.webp"), alt: "IMG_0051" },
          { src: img("wp-20685/08.webp"), alt: "IMG_0060" },
          { src: img("wp-20685/09.webp"), alt: "IMG_0560" },
        ],
      },
      {
        type: "paragraph",
        text: "<i>“Symphony in Celebration of Light, Laughs, and Legacy”</i>",
      },
      {
        type: "paragraph",
        text: "Pada hari Minggu, 09 November 2025, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang sukses menyelenggarakan Revoist 5.0. Kegiatan ini mengusung tema <i>“Symphony in Celebration of Light, Laughs, and Legacy” </i>yang bermakna dapat mencerminkan semangat dan energi yang membara dalam setiap individu yang menjadi bagian dari organisasi Himpunan Mahasiswa Sistem Informasi Unsika. Api melambangkan kekuatan, keberanian, dan tekad yang tidak pernah padam, bahkan ketika menghadapi tantangan dan rintangan yang berat.",
      },
      { type: "heading", text: "Tujuan dan Bentuk Kegiatan" },
      {
        type: "paragraph",
        text: "Revoist 5.0 ini bertujuan untuk memperingati hari lahirnya Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang tahun 2025, mempererat hubungan kekerabatan keluarga besar Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang dan memperkuat rasa cinta terhadap himpunannya sendiri.",
      },
      {
        type: "paragraph",
        text: "Acara ini mempunyai berbagai kegiatan seperti acara simbolis bertambahnya usia Himsika dengan pemotongan tumpeng, serta diisi dengan kegiatan hiburan lainnya seperti penampilan UKF seni tari, penampilan kelas, photobooth, Revoist awards, dan konser musik lainnya. Dalam upaya membangun tali persaudaraan antar sesama mahasiswa Sistem Informasi, sekaligus menjadi momentum dalam bertambahnya usia yang ke – 5 tahun ini.",
      },
      { type: "heading", text: "Penampilan Guest Star" },
      {
        type: "paragraph",
        text: "Revoist 5.0 semakin meriah dengan kehadiran dua guest star, yaitu Anesthecy dan Minionska, yang membawa energi baru ke dalam perayaan Dies Natalis Himsika ke-5. Anesthecy, yang dijuluki <i>“The Rising Star of Alternative Rock in Karawang”</i>, tampil kuat dengan karakter musik alternatif rock dan panggung yang energik. Performa mereka yang penuh emosi sukses membangkitkan antusiasme penonton dan menjadikan malam puncak Revoist 5.0 semakin hidup serta berkesan.",
      },
      {
        type: "paragraph",
        text: "Sementara itu Minionska merupakan band yang berdiri sejak 2014 dan memiliki akar komunitas yang solid, turut menghadirkan hiburan yang enerjik dan ritmis. Lewat musik penuh semangat yang mengajak penonton untuk “skank and groove”, mereka berhasil menciptakan suasana ceria dan meningkatkan kebersamaan seluruh peserta.",
      },
      {
        type: "paragraph",
        text: "Kehadiran kedua guest star menjadi salah satu sorotan utama Revoist 5.0, memberikan pengalaman hiburan yang meriah dan meninggalkan kesan positif bagi seluruh mahasiswa.",
      },
      {
        type: "paragraph",
        text: "Secara keseluruhan, rangkaian acara Revoist 5.0 menunjukkan bahwa perayaan Dies Natalis Himsika bukan sekadar penanda bertambahnya usia, tetapi juga cerminan semangat, kreativitas, dan kebersamaan keluarga besar Sistem Informasi.",
      },
      {
        type: "paragraph",
        text: "Dengan mengusung tema <i>“Symphony in Celebration of Light, Laughs, and Legacy”</i>, kegiatan ini berhasil menghadirkan atmosfer penuh energi dan kebanggaan atas perjalanan Himsika hingga usia kelima. Seluruh aktivitas yang terselenggara memperlihatkan rasa memiliki terhadap himpunan serta memperkuat solidaritas antar anggota untuk terus berkontribusi membangun HIMSIKA ke arah yang lebih baik.",
      },
      { type: "heading", text: "Penutup" },
      {
        type: "paragraph",
        text: "Dengan terselenggaranya Revoist 5.0 dengan sukses, diharapkan semangat kebersamaan, rasa kekeluargaan, serta kebanggaan terhadap Himpunan Mahasiswa Sistem Informasi dapat terus tumbuh dan terpelihara di hati setiap anggotanya.<br />Kegiatan ini tidak hanya menjadi ajang perayaan bertambahnya usia HIMSIKA, tetapi juga menjadi momen reflektif untuk meneguhkan komitmen dalam menjaga solidaritas, mengasah kreativitas, serta meneruskan semangat perjuangan demi mengharumkan nama organisasi.",
      },
      {
        type: "paragraph",
        text: "Semoga makna “api” yang menggambarkan kekuatan, keberanian, dan tekad yang tak pernah padam dapat senantiasa menginspirasi seluruh mahasiswa Sistem Informasi dalam perjalanan akademik maupun organisasinya. Dengan demikian, Revoist 5.0 bukan sekadar perayaan tahunan, melainkan simbol dari semangat untuk menjadi generasi yang tangguh, inovatif, berkarakter, dan berintegritas tinggi dalam memperkuat Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang.",
      },
    ],
  },
  {
    id: 8,
    title:
      "“Navigasi Karir Lulusan Sistem Informasi: Dua Mahasiswa, Dua Perspektif”",
    category: "Berita",
    date: "6 November 2025",
    datetime: "2025-11-06",
    image: img("wp-20147/cover.webp"),
    excerpt:
      "Mahasiswa Sistem Informasi angkatan 2022, Ariel Syahwal dan Muhammad Rizky Saputra, kini telah mendahului rekan-rekan seangkatan mereka dalam menapaki dunia profesional, memanfaatkan ilmu yang didapat di bangku kuliah…",
    content: [
      {
        type: "gallery",
        images: [
          {
            src: img("wp-20147/01.webp"),
            alt: "1737448588140-Jenjang-Karir-Programmer-Tips-Sukses-di-Industri-IT",
          },
          {
            src: img("wp-20147/02.webp"),
            alt: "e190fcc7-ef2c-48e2-8742-c71cffc154ee",
          },
          { src: img("wp-20147/03.webp"), alt: "1724123012048-HNL1307" },
          { src: img("wp-20147/04.webp"), alt: "1723718413580-HNL108" },
        ],
      },
      {
        type: "heading",
        text: "Judul Artikel\n \n \n :root {\n --title-font-serif: 'Merriweather', serif;\n }\n\n h2 {\n font-family: var(--title-font-serif);\n font-size: 1,rem;\n color: #1e293b;\n margin-top: 0px;\n line-height: 1.3;\n }\n \n\n\n\n \n Navigasi Karir Lulusan Sistem Informasi: Dua Mahasiswa, Dua Perspektif",
      },
      {
        type: "paragraph",
        text: "Mahasiswa Sistem Informasi angkatan 2022, Ariel Syahwal dan Muhammad Rizky Saputra, kini telah mendahului rekan-rekan seangkatan mereka dalam menapaki dunia profesional, memanfaatkan ilmu yang didapat di bangku kuliah untuk bertransformasi cepat menjadi praktisi di berbagai bidang teknologi informasi. Bagaimana keduanya berhasil menyeimbangkan kuliah dan karier, mengapa mereka menekankan pentingnya pengalaman di luar kampus, dan apa saja kiat sukses yang mereka bagikan, menjadi sorotan utama dalam persiapan menghadapi ketatnya persaingan industri.",
      },
      {
        type: "paragraph",
        text: "Jalur yang ditempuh Ariel dan Rizky untuk mendapatkan kesempatan kerja menunjukkan pentingnya jaringan profesional. Ariel, yang saat ini berperan sebagai Analyst di Kementerian Koperasi dan Duta di Bursa Efek Indonesia, mendapat kepercayaan karena performa magang yang baik sejak semester lima dan relasi yang kuat. Pengalaman dan kinerja apiknya membuahkan panggilan langsung untuk menyukseskan program digitalisasi pemerintah. Sementara itu, Rizky, yang sedang magang di departemen Management Information System (MIS) perusahaan otomotif, justru mendapatkan posisi dari limpahan peluang seorang teman. Dari pengalaman ini, Rizky menyadari kekeliruan umum mahasiswa yang terlalu fokus pada satu posisi (seperti Web Developer) dan menyarankan agar calon pelamar lebih fleksibel dengan menyiapkan CV yang general agar dapat menjangkau lebih banyak posisi IT yang relevan.",
      },
      {
        type: "paragraph",
        text: "Keduanya sepakat bahwa ilmu dari jurusan Sistem Informasi sangat relevan dengan kebutuhan industri, namun dengan fokus berbeda. Ariel menilai relevansi kuliah mencapai 80%, terutama karena membantu membentuk etika profesional dan pengetahuan dasar sebelum melangkah ke level yang lebih serius. Sejalan dengan perannya di MIS, Rizky berpendapat bahwa yang paling esensial adalah kemampuan analisis data dan pengelolaan basis data, yang menjadi fondasi utama di bidangnya. Tantangan terbesar, menurut Ariel, bukanlah dari luar, melainkan bagaimana memanfaatkan setiap peluang yang ada untuk terus berkembang.",
      },
      {
        type: "paragraph",
        text: "Baik Ariel maupun Rizky menekankan bahwa soft skill tidak kalah penting dari kemampuan teknis. Rizky menyoroti pentingnya kemampuan berbicara di depan umum, berpikir kritis, dan kepemimpinan sebagai keterampilan dasar yang harus diasah untuk wawancara dan interaksi kerja. Selain itu, kemampuan berkomunikasi dan etika profesi yang ditekankan Ariel, bersama dengan perluasan relasi yang luas, menjadi modal esensial di lingkungan kerja.",
      },
      {
        type: "paragraph",
        text: "Melihat prospek karier, Ariel cenderung melihat posisi dengan permintaan pasar yang tinggi dan realistis, seperti Digital Marketing, Data Scientist, dan berbagai peran Programmer atau Analyst. Sebaliknya, Rizky melihat potensi besar pada bidang yang baru dan minim pesaing, seperti Web 3.0 Developer, sebuah peran yang sangat menjanjikan seiring berkembangnya teknologi blockchain dan smart contract. Ia juga merekomendasikan peran non-coding seperti System Analyst atau Project Manager bagi lulusan yang memiliki kemampuan nalar dan analisis yang kuat.",
      },
      {
        type: "paragraph",
        text: "Sebagai penutup, kedua profesional muda ini mendorong mahasiswa untuk segera aktif dan berani mengambil resiko. Rizky memberikan pesan tegas agar mahasiswa tidak menyia-nyiakan empat tahun kuliah hanya untuk masuk kelas, melainkan harus dipakai untuk magang, membangun portofolio, dan mencari sertifikasi tambahan sebagai bukti nyata kemampuan. Senada dengan hal tersebut, Ariel meyakini bahwa masa kuliah adalah waktu terbaik untuk berani salah dan gagal, karena kesalahan di dunia profesional akan menghasilkan pembelajaran, bukan kegagalan yang fatal. Keduanya menyimpulkan bahwa kunci kesiapan adalah memperbanyak relasi, aktif sejak semester awal, dan terus meningkatkan nilai diri agar siap bersaing di dunia profesional.",
      },
      {
        type: "paragraph",
        text: "narasumber: Muhammad Rizky Saputra, Ariel Syahwal",
      },
    ],
  },
  {
    id: 9,
    title:
      "Information System Gathering  “Building Sense of Solidarity and Warmth While Embracing Responsibility”",
    category: "Berita",
    date: "28 Oktober 2025",
    datetime: "2025-10-28",
    image: img("wp-20039/cover.webp"),
    excerpt: "Information System Gathering",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-20039/01.webp"), alt: "Salinan DSCF9146" },
          { src: img("wp-20039/02.webp"), alt: "Salinan DSCF8993" },
          { src: img("wp-20039/03.webp"), alt: "Salinan DSCF8964" },
          { src: img("wp-20039/04.webp"), alt: "Salinan DSCF8843" },
          { src: img("wp-20039/05.webp"), alt: "Salinan DSCF8655" },
          { src: img("wp-20039/06.webp"), alt: "Salinan DSCF8594" },
          { src: img("wp-20039/07.webp"), alt: "Salinan IMG_0381" },
          { src: img("wp-20039/08.webp"), alt: "Salinan IMG_0156" },
          { src: img("wp-20039/09.webp"), alt: "Salinan DSCF8315" },
          { src: img("wp-20039/10.webp"), alt: "Salinan DSCF8166" },
          { src: img("wp-20039/11.webp"), alt: "Salinan DSCF7985" },
          { src: img("wp-20039/12.webp"), alt: "Salinan DSCF7587" },
        ],
      },
      { type: "paragraph", text: "Information System Gathering" },
      {
        type: "paragraph",
        text: "“Building Sense of Solidarity and Warmth While Embracing Responsibility”",
      },
      {
        type: "paragraph",
        text: "Pada hari Sabtu dan Minggu, 11-12 Oktober 2025, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang sukses menyelenggarakan Information System Gathering 2025. Kegiatan ini mengusung tema “Building Sense of Solidarity and Warmth While Embracing Responsibility” yang dapat diartikan membangun rasa solidaritas dan kehangatan dengan tetap memikul rasa tanggung jawab, ini merupakan salah satu rangkaian kaderisasi yang memiliki peran penting sebagai proses pembinaan untuk mengembangkan potensi para mahasiswa melalui penanaman nilai-nilai tertentu, sehingga mampu mencetak mahasiswa-mahasiswa yang tangguh dan berkualitas.",
      },
      { type: "paragraph", text: "Tujuan dan Bentuk Kegiatan" },
      {
        type: "paragraph",
        text: "Information System Gathering 2025 bertujuan untuk mempererat tali persaudaraan antar mahasiswa Program Studi Sistem Informasi, khususnya bagi mahasiswa angkatan 2025, agar terjalin hubungan yang solid dan harmonis. Selain itu, sebagai wadah untuk berbagi ilmu, pengalaman, serta wawasan yang bermanfaat, yang dapat menjadi bekal bagi mahasiswa dalam menghadapi perjalanan akademik maupun mempersiapkan diri memasuki dunia kerja.",
      },
      {
        type: "paragraph",
        text: "Acara ini bersifat pemaparan materi pokok yang berkaitan dengan Sistem Informasi, dan juga pelatihan keilmuan seperti project analisis SWOT yang di tuangkan hasilnya ke dalam Business Process Modeling and Notation (BPMN). Lalu dilanjut Pemilihan Ketua Angkatan Sistem Informasi 2025 dan pengukuhan mahasiswa Sistem Informasi angkatan 2025, serta beberapa rangkaian acara yang berorientasi sebagai pengakraban dan sarana untuk mempererat tali persaudaraan seperti pentas seni dan games.",
      },
      {
        type: "paragraph",
        text: "Kegiatan Information System Gathering terdiri dari;",
      },
      {
        type: "list",
        ordered: true,
        items: [
          '<p dir="ltr" role="presentation">Pemaparan Materi “From Campus To Career: Your Journey As Anak SI” dengan pemateri Fadia Lutfiyah Ananda.</p>',
          '<p dir="ltr" role="presentation">Talkshow “From Campus To Career: Navigating The SI Industry” dengan pembicara Ismail Adhiya Adha, S.Kom. dan Mayland Trifena, S.Kom.</p>',
          '<p dir="ltr" role="presentation">Pemaparan Materi (Praktik) “Your First Step As Anak SI: Belajar Problem Solving dengan SWOT dan Flowchart” dengan pemateri Muhammad Fajar Nadillah.</p>',
          '<p dir="ltr" role="presentation">Outbound yang bertujuan untuk membangun kerja sama tim.</p>',
          '<p dir="ltr" role="presentation">Sharing Session bersama pengurus Himsika yang bertujuan untuk memberikan wawasan serta motivasi kepada mahasiswa baru mengenai dunia perkuliahan dan organisasi.</p>',
          '<p dir="ltr" role="presentation">Pemilihan Ketua Angkatan yang bertujuan untuk memilih sosok pemimpin yang akan mewakili dan mengkoordinasikan mahasiswa Sistem Informasi angkatan 2025.</p>',
          '<p dir="ltr" role="presentation">Pentas Seni untuk mempererat hubungan dan menumbuhkan rasa apresiasi terhadap keberagaman.</p>',
          '<p dir="ltr" role="presentation">Pengukuhan yang menjadi puncak kegiatan, di mana seluruh Mahasiswa Baru Sistem Informasi Universitas Singaperbangsa Karawang angkatan 2025 secara resmi dikukuhkan sebagai bagian dari keluarga besar Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang.</p>',
          '<p dir="ltr" role="presentation">Games, Color Party, dan Putar Hadiah dilaksanakan untuk menambah keseruan dan mempererat kebersamaan antar peserta melalui berbagai permainan interaktif dan momen penuh warna.</p>',
        ],
      },
      {
        type: "paragraph",
        text: "Berdasarkan serangkaian kegiatan yang telah dilaksanakan, dapat disimpulkan bahwa Information System Gathering 2025 merupakan kegiatan yang tidak hanya berfokus pada pengembangan wawasan akademik, tetapi juga pada pembentukan karakter, solidaritas, dan rasa kebersamaan antar mahasiswa. Melalui rangkaian kegiatan seperti pemaparan materi, talkshow, dan praktik pembelajaran, peserta dibekali pengetahuan serta motivasi untuk menghadapi dunia perkuliahan dan karier di bidang Sistem Informasi. Sementara itu, kegiatan outbond, sharing session, pentas seni, hingga color party menjadi sarana untuk mempererat hubungan, menumbuhkan semangat kerja sama, dan menciptakan suasana kekeluargaan yang hangat. Puncaknya, melalui prosesi pengukuhan, mahasiswa baru Sistem Informasi angkatan 2025 resmi menjadi bagian dari keluarga besar Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang, dengan harapan mampu menjadi generasi yang solid, berkompeten, dan berintegritas tinggi.",
      },
      { type: "paragraph", text: "Penutup" },
      {
        type: "paragraph",
        text: "Melalui rangkaian kegiatan yang terencana dengan baik, Information System Gathering 2025 berhasil mewujudkan tujuannya dalam mempererat rasa persaudaraan dan menumbuhkan semangat kebersamaan di kalangan mahasiswa baru Sistem Informasi. Setiap agenda, mulai dari penyampaian materi, talkshow inspiratif, hingga kegiatan interaktif seperti outbond dan color party, disusun untuk menanamkan nilai tanggung jawab, kekompakan, serta kesadaran akan pentingnya peran mahasiswa sebagai bagian dari keluarga besar Himpunan Mahasiswa Sistem Informasi.",
      },
      {
        type: "paragraph",
        text: "Dengan berakhirnya seluruh kegiatan, diharapkan para peserta mampu mengimplementasikan nilai-nilai positif yang diperoleh selama acara berlangsung. Semangat kebersamaan, tanggung jawab, dan solidaritas yang tumbuh dalam kegiatan ini menjadi modal berharga bagi mahasiswa baru untuk terus berkembang, berkontribusi aktif di lingkungan kampus, dan menjadi generasi Sistem Informasi yang kompeten, berkarakter, serta berintegritas tinggi.",
      },
    ],
  },
  {
    id: 10,
    title:
      "LKMM-PD “Membangun Pemimpin Berkarakter: Cerdas, Tanggap, Bertanggung Jawab”",
    category: "Berita",
    date: "25 September 2025",
    datetime: "2025-09-25",
    image: img("wp-19766/cover.webp"),
    excerpt:
      "Latihan Keterampilan Manajemen Mahasiswa Pra-Dasar 2025“Membangun Pemimpin Berkarakter: Cerdas, Tanggap, Bertanggung Jawab”",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-19766/01.webp"), alt: "DSCF3966" },
          { src: img("wp-19766/02.webp"), alt: "DSCF3970" },
          { src: img("wp-19766/03.webp"), alt: "DSCF4135" },
          { src: img("wp-19766/04.webp"), alt: "DSCF4148" },
          { src: img("wp-19766/05.webp"), alt: "DSCF4165" },
          { src: img("wp-19766/06.webp"), alt: "DSCF4232" },
          { src: img("wp-19766/07.webp"), alt: "DSCF4352" },
          { src: img("wp-19766/08.webp"), alt: "DSCF4374" },
          { src: img("wp-19766/09.webp"), alt: "DSCF4402" },
          { src: img("wp-19766/10.webp"), alt: "DSCF4466" },
          { src: img("wp-19766/11.webp"), alt: "DSCF4517" },
          { src: img("wp-19766/12.webp"), alt: "DSCF5039" },
          { src: img("wp-19766/13.webp"), alt: "DSCF5051" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>Latihan Keterampilan Manajemen Mahasiswa Pra-Dasar 2025<br />“Membangun Pemimpin Berkarakter: Cerdas, Tanggap, Bertanggung Jawab”<br /></strong>",
      },
      {
        type: "paragraph",
        text: "Pada hari Selasa 26 Agustus 2025, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang sukses menyelenggarakan program kerja yang bernama LKMM Pra-Dasar 2025. Kegiatan ini mengusung tema “Membangun Pemimpin Berkarakter: Cerdas, Tanggap, Bertanggung Jawab” yang berlangsung di Aula Syekh Quro UNSIKA yang dihadiri oleh Mahasiswa Baru Program Studi Sistem Informasi Angkatan 2025.",
      },
      {
        type: "paragraph",
        text: "<strong>Tujuan dan Bentuk Kegiatan </strong>",
      },
      {
        type: "paragraph",
        text: "Latihan Keterampilan Manajemen Mahasiswa Pra-Dasar 2025 yang diselenggarakan oleh Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang merupakan program kerja berupa bagian dari tahapan kaderisasi tingkat prodi yang bertujuan untuk menguasai karakteristik dan potensi masing-masing mahasiswa baru, membekali mahasiswa baru dengan keterampilan dasar dalam berkepemimpinan dan menjadi pribadi yang berkarakter, tanggap dan tanggung jawab.",
      },
      { type: "paragraph", text: "Kegiatan LKMM Pra-Dasar 2025 terdiri dari;" },
      {
        type: "list",
        ordered: true,
        items: [
          "Talkshow dengan tema “Pengenalan Jurusan Sistem Informasi” yang bertujuan untuk memberikan wawasan yang lebih mendalam mengenai jurusan Sistem Informasi.",
          "Pemaparan materi “Karakter 3D: Mengasah Diri, Memahami Dunia, Memberi Dampak” sesi ini membahas cara mengembangkan karakter diri, memahami dinamika global, dan memberikan kontribusi positif bagi lingkungan sekitar.",
          "Pemaparan materi “From Zero to Leader: Membentuk dan Mengembangkan Karakter Pemimpin Sejak Dini” yang akan membekali mahasiswa dengan pengetahuan dan keterampilan dasar untuk membentuk serta mengasah jiwa kepemimpinan sejak awal.",
          "Wawasan tentang keorganisasian melalui materi dari “Himsika” dan “Permikomnas” untuk mendapatkan pemahaman tentang dunia organisasi.",
        ],
      },
      {
        type: "paragraph",
        text: "Berdasarkan serangkaian kegiatan yang telah dijelaskan, dapat disimpulkan bahwa LKMM Pra-Dasar 2025 merupakan program komprehensif yang dirancang untuk membentuk mahasiswa baru menjadi individu yang tidak hanya cerdas secara akademis, tetapi juga memiliki karakter, kepemimpinan, dan pemahaman organisasi yang kuat. Melalui berbagai sesi, mahasiswa akan dipandu untuk mengenali lebih dalam profesi dan ruang lingkup jurusan Sistem Informasi. Selain itu, mereka akan dibekali dengan keterampilan dasar untuk mengembangkan potensi diri dan mengasah jiwa kepemimpinan sejak dini. Tak hanya itu, pemaparan dari Himsika dan Permikomnas akan memberikan wawasan praktis mengenai dinamika dunia organisasi, yang menjadi bekal penting untuk beradaptasi dan berkontribusi secara aktif di lingkungan kampus. Dengan demikian, LKMM Pra-Dasar 2025 tidak hanya berfungsi sebagai pengenalan dunia perkuliahan, melainkan juga sebagai fondasi untuk mempersiapkan mahasiswa menghadapi tantangan dunia kerja yang semakin kompetitif di masa depan.",
      },
      { type: "paragraph", text: "<strong>Rangkaian Acara </strong>" },
      {
        type: "paragraph",
        text: "Acara dimulai dengan Opening Ceremony yang mencakup laporan ketua pelaksana dan sambutan-sambutan. Lalu dilanjut ke inti kegiatan yaitu Talkshow “Pengenalan Prodi Sistem Informasi”, para dosen akan memperkenalkan jurusan dan berinteraksi langsung dengan mahasiswa melalui sesi tanya jawab. Selanjutnya, ada dua sesi materi penting. Sesi pertama, “Karakter 3D: Mengasah Diri, Memahami Dunia, Memberi Dampak” yang akan membahas cara mengembangkan diri, memahami dunia, dan memberikan dampak positif. Sesi kedua, <b>“</b>From Zero to Leader: Membentuk dan Mengembangkan Karakter Pemimpin Sejak Dini”, akan membekali mahasiswa dengan dasar-dasar kepemimpinan. Kedua sesi ini diselingi dengan istirahat makan dan sholat, serta dilengkapi kuis dan dokumentasi.",
      },
      {
        type: "paragraph",
        text: "Menjelang sore, fokus acara beralih ke wawasan organisasi melalui “Sharing Session Himsika dan Permikomnas”. Mahasiswa berkesempatan mengenal lebih dekat dunia organisasi kemahasiswaan. Acara dilanjutkan dengan Focus Group Discussion (FGD) dan sesi debat, yang memungkinkan peserta mempraktikkan keterampilan berpikir kritis dan berargumen. Seluruh rangkaian kegiatan diakhiri dengan Closing Ceremony yang diisi dengan prakata dari ketua pelaksana dan ketua Himsika, serta sambutan penutup dari Koordinator Prodi, sebelum acara resmi ditutup dan dilanjutkan dengan sesi dokumentasi.",
      },
      { type: "paragraph", text: "<strong>Penutup</strong>" },
      {
        type: "paragraph",
        text: "Melalui serangkaian kegiatan yang terstruktur, LKMM Pra-Dasar 2025 berhasil mencapai tujuannya untuk membekali mahasiswa baru dengan fondasi yang kuat. Setiap sesi, mulai dari pengenalan jurusan hingga materi pembentukan karakter, dirancang untuk memastikan para peserta memiliki pemahaman yang komprehensif. Mereka tidak hanya diperkenalkan pada dunia akademik, tetapi juga diajak untuk mengembangkan diri menjadi individu yang cerdas, tanggap, dan bertanggung jawab. Acara ini menjadi bukti nyata komitmen Himpunan Mahasiswa Sistem Informasi dalam menghasilkan generasi penerus yang unggul.",
      },
      {
        type: "paragraph",
        text: "Secara keseluruhan, LKMM Pra-Dasar 2025 menjadi lebih dari sekadar kegiatan orientasi. Acara ini merupakan sebuah investasi jangka panjang bagi masa depan mahasiswa. Paparan materi tentang kepemimpinan dan wawasan organisasi membuka cakrawala baru bagi para peserta. Mereka jadi lebih siap untuk beradaptasi dengan dinamika perkuliahan dan berkontribusi aktif dalam berbagai kegiatan kemahasiswaan. Kemampuan yang diasah, seperti berpikir kritis dan berinteraksi dalam diskusi, akan menjadi bekal berharga yang relevan hingga mereka terjun ke dunia kerja.",
      },
      {
        type: "paragraph",
        text: "Dengan berakhirnya seluruh rangkaian acara, diharapkan para peserta dapat mengaplikasikan semua ilmu dan keterampilan yang telah mereka peroleh. Semangat kepemimpinan, karakter yang kuat, dan pemahaman tentang organisasi adalah modal utama untuk meraih kesuksesan, baik di kampus maupun di luar kampus. LKMM Pra-Dasar 2025 telah meletakkan dasar yang kokoh, kini giliran mahasiswa baru untuk terus berkembang dan menjadi pemimpin masa depan yang mampu memberikan dampak positif bagi masyarakat.",
      },
    ],
  },
  {
    id: 11,
    title:
      "Silogy Expo “Innovating Business and Finance: The Role of Data and Cryptocurrency in The Era of Digital Business”",
    category: "Berita",
    date: "25 September 2025",
    datetime: "2025-09-25",
    image: img("wp-19762/cover.webp"),
    excerpt:
      "Silogy Expo “Innovating Business and Finance: The Role of Data and Cryptocurrency in The Era of Digital Business”",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-19762/01.webp"), alt: "Salinan DSCF2874" },
          { src: img("wp-19762/02.webp"), alt: "Salinan IMG_0750" },
          { src: img("wp-19762/03.webp"), alt: "Salinan IMG_0793" },
          { src: img("wp-19762/04.webp"), alt: "Salinan IMG_0846" },
          { src: img("wp-19762/05.webp"), alt: "Salinan IMG_0862" },
          { src: img("wp-19762/06.webp"), alt: "Salinan IMG_0912" },
          { src: img("wp-19762/07.webp"), alt: "Salinan IMG_0951" },
          { src: img("wp-19762/08.webp"), alt: "Salinan IMG_1105" },
          { src: img("wp-19762/09.webp"), alt: "Salinan IMG_1155" },
          { src: img("wp-19762/10.webp"), alt: "Salinan IMG_1282" },
          { src: img("wp-19762/11.webp"), alt: "Salinan IMG_1347" },
          { src: img("wp-19762/12.webp"), alt: "Salinan IMG_1352" },
          { src: img("wp-19762/13.webp"), alt: "Salinan IMG_1375" },
          { src: img("wp-19762/14.webp"), alt: "Salinan DSCF2900" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong><b><i>Silogy Expo </i></b><br /><i>“Innovating Business and Finance: The Role of Data and Cryptocurrency in The Era of Digital Business”</i></strong>",
      },
      {
        type: "paragraph",
        text: "Pada hari Minggu, 10 Agustus 2025, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang sukses menyelenggarakan Silogy Expo 2025. Acara ini merupakan rangkaian terakhir dari Education Fair 2025 yang mengusung semangat kolaborasi, kreativitas, dan edukasi. Kegiatan berlangsung di Ground Floor Mall Technomart Karawang dengan menghadirkan mahasiswa, akademisi, serta masyarakat umum.",
      },
      {
        type: "paragraph",
        text: "<strong>Tujuan dan Bentuk Kegiatan </strong>",
      },
      {
        type: "paragraph",
        text: "Silogy Expo 2025 hadir sebagai wadah pengembangan diri, inovasi, serta perluasan wawasan mahasiswa dan masyarakat dalam menghadapi era digital. Program kerja ini terdiri dari tiga rangkaian utama, yaitu:",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Perlombaan Tingkat Nasional<br />Perlombaan ini menjadi ajang kompetisi kreatif yang melibatkan siswa SMA/SMK, dan mahasiswa dari berbagai Universitas di Indonesia. Tujuannya untuk mengasah keterampilan, memperkuat semangat kompetitif, serta membuka ruang kolaborasi antar siswa SMA/SMK dan mahasiswa di tingkat nasional.<br /><br />",
          "Talkshow <br />Talkshow Silogy Expo 2025 mengangkat tema “Menabung vs Investasi Crypto: Strategi Cerdas di Era Keuangan Digital”. Acara ini menghadirkan dua narasumber dosen Fakultas Ilmu Komputer Unsika, yaitu Apriade Voutama, M.Kom. dan Ade Andri Hendriadi, S.Si., M.Kom.. Melalui sesi ini, peserta mendapatkan pemahaman mendalam mengenai strategi finansial modern, perbandingan antara menabung dan investasi, serta peluang dan risiko yang ada di era keuangan digital. Talkshow dipandu oleh Nabila Latifa Tullaili dan Muhammad Luthfi Ramadhan sebagai Master of Ceremony.<br /><br />",
          "Pameran Mahasiswa Sistem Informasi <br />Pameran menjadi ruang apresiasi karya-karya inovatif mahasiswa. Berbagai produk seperti ide, dan karya kreatif ditampilkan untuk menunjukkan potensi generasi muda dalam menjawab tantangan teknologi, bisnis digital, dan seni.",
        ],
      },
      { type: "paragraph", text: "<strong>Penutup</strong>" },
      {
        type: "paragraph",
        text: "Berdasarkan rangkaian kegiatan yang telah diselenggarakan, Silogy Expo 2025 menjadi program komprehensif yang tidak hanya menghadirkan hiburan, tetapi juga sarana edukasi dan pengembangan diri. Acara ini membuktikan bahwa mahasiswa mampu menghadirkan kegiatan bermanfaat yang menjembatani akademisi, praktisi, dan masyarakat.",
      },
      {
        type: "paragraph",
        text: "Melalui kompetisi, peserta belajar untuk berkreasi dan berinovasi. Lewat talkshow, peserta mendapat pengetahuan baru tentang strategi keuangan di era digital. Dan lewat pameran, karya mahasiswa mendapat ruang apresiasi yang lebih luas.",
      },
      {
        type: "paragraph",
        text: "Dengan berakhirnya Silogy Expo 2025, diharapkan semangat inovasi, kolaborasi, dan pembelajaran terus berlanjut. Acara ini menjadi bukti nyata komitmen Himpunan Mahasiswa Sistem Informasi dalam menciptakan wadah bagi mahasiswa untuk berkembang dan memberikan kontribusi positif bagi masyarakat.",
      },
    ],
  },
  {
    id: 12,
    title:
      "Information System Company Tour 2025 “Tech Insight Tour: Menjelajahi Transformasi Digital dalam Bisnis”",
    category: "Berita",
    date: "29 Juli 2025",
    datetime: "2025-07-29",
    image: img("wp-19669/cover.webp"),
    excerpt:
      "Information System Company Tour 2025 “Tech Insight Tour: Menjelajahi Transformasi Digital dalam Bisnis”",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-19669/01.webp"), alt: "IMG_9278" },
          { src: img("wp-19669/02.webp"), alt: "IMG_9112" },
          { src: img("wp-19669/03.webp"), alt: "IMG_9077" },
          { src: img("wp-19669/04.webp"), alt: "IMG_9064" },
          { src: img("wp-19669/05.webp"), alt: "IMG_9061" },
          { src: img("wp-19669/06.webp"), alt: "IMG_8920" },
          { src: img("wp-19669/07.webp"), alt: "IMG_8847" },
          { src: img("wp-19669/08.webp"), alt: "IMG_8786" },
          { src: img("wp-19669/09.webp"), alt: "IMG_1107" },
          { src: img("wp-19669/10.webp"), alt: "IMG_1062" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>Information System Company Tour 2025 <br /></strong><strong>“<em>Tech Insight Tour</em>: Menjelajahi Transformasi Digital dalam Bisnis”</strong>",
      },
      {
        type: "paragraph",
        text: "Pada hari Kamis 19 Juni 2025, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang sukses menyelenggarakan program kerja yang bernama “Information System Company Tour 2025”. Kegiatan ini mengusung tema “Tech Insight Tour: Menjelajahi Transformasi Digital dalam Bisnis” yang berlangsung di PT Industri Telekomunikasi Indonesia (INTI) dan dihadiri oleh sebagian Mahasiswa Aktif Sistem Informasi Unsika.",
      },
      {
        type: "paragraph",
        text: "<strong>Tujuan dan Bentuk Kegiatan </strong>",
      },
      {
        type: "paragraph",
        text: "Information System Company Tour 2025 yang diselenggarakan oleh Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang merupakan program kerja berupa kunjungan ke perusahaan-perusahaan yang bergerak di bidang sistem informasi yang bertujuan untuk memberikan kesempatan kepada mahasiswa aktif dan pengurus untuk memberikan pengetahuan dan wawasan tentang industri sistem informasi dan mempersiapkan mahasiswa untuk berkarir di bidang ini.",
      },
      {
        type: "paragraph",
        text: "Kegiatan Information System Company Tour 2025 terdiri dari;",
      },
      {
        type: "list",
        ordered: true,
        items: [
          "Seminar Perusahaan tentang Sistem Informasi: Profil, visi, misi, dan proyek sistem informasi. Selanjutnya tren dan inovasi teknologi baru, perubahan regulasi, strategi bisnis, dan tren pasar.",
          "Sesi Tanya Jawab: Peserta dapat bertanya langsung kepada pembicara.",
          "Tur Fasilitas: Melihat implementasi sistem informasi di perusahaan.",
          "Diskusi Panel: Membahas tren, keterampilan, dan saran karir di bidang sistem informasi.",
        ],
      },
      {
        type: "paragraph",
        text: "Kegiatan ini juga memberikan pengetahuan dan wawasan tentang teknologi informasi, mempersiapkan peserta untuk berkarir di bidang ini dengan pengenalan perusahaan, inovasi terkini, diskusi interaktif, dan kunjungan fasilitas.",
      },
      { type: "paragraph", text: "<strong>Rangkaian Acara </strong>" },
      {
        type: "paragraph",
        text: "Acara dimulai dengan sambutan dari perwakilan PT Industri Telekomunikasi Indonesia (INTI) yang menjelaskan tugas dan tanggung jawab fungsi IT dalam perusahaan serta memaparkan katalog produk unggulan dari PT Industri Telekomunikasi Indonesia (INTI). Setelah sesi sambutan, para peserta diajak mengunjungi showroom yang menampilkan berbagai produk teknologi milik PT Industri Telekomunikasi Indonesia (INTI), sehingga peserta dapat melihat langsung inovasi yang telah dikembangkan.",
      },
      {
        type: "paragraph",
        text: "Salah satu bagian menarik dari kegiatan ini adalah diskusi interaktif bersama para profesional di bidang teknologi. Dalam sesi ini, peserta tampak antusias bertanya seputar fungsi, cara kerja, dan peran dari masing-masing produk yang dipamerkan. Interaksi ini memberikan pemahaman yang lebih mendalam mengenai implementasi teknologi di dunia industri telekomunikasi.",
      },
      { type: "paragraph", text: "<strong>Penutup</strong>" },
      {
        type: "paragraph",
        text: "Information System Company Tour 2025 berhasil mencapai tujuan utamanya, yaitu membuka wawasan mahasiswa aktif Sistem Informasi Unsika mengenai dunia kerja di bidang Sistem Informasi. Melalui rangkaian kegiatan yang informatif dan interaktif, para peserta mendapatkan pemahaman yang lebih mendalam tentang bagaimana teknologi informasi diimplementasikan dalam industri, mulai dari proses kerja, peran strategis IT, hingga inovasi produk yang dihasilkan perusahaan.",
      },
      {
        type: "paragraph",
        text: "Tak hanya menambah pengetahuan, kegiatan ini juga membuka peluang untuk menjalin koneksi baru dengan para profesional di bidang teknologi. Interaksi langsung yang terbangun selama kunjungan menjadi bekal berharga bagi mahasiswa dalam mempersiapkan diri menghadapi dunia profesional. Pengalaman ini memberikan gambaran nyata tentang tantangan dan peluang yang ada di industri Sistem Informasi.",
      },
      {
        type: "paragraph",
        text: "Program ini diharapkan dapat menjadi inspirasi bagi terselenggaranya kegiatan serupa di masa mendatang. Dengan bekal ilmu dan wawasan yang diperoleh, mahasiswa aktif Sistem Informasi Unsika semakin percaya diri dan optimis untuk mengambil peran aktif dalam menghadapi tantangan era digital. Information System Company Tour 2025 bukan hanya sekadar kunjungan, melainkan sebuah perjalanan menuju masa depan yang penuh potensi.",
      },
    ],
  },
  {
    id: 13,
    title:
      "Make Connection 2025 “Kolaborasi Antar Himpunan Mahasiswa untuk Meningkatkan Value Organisasi dan Mempererat Kekeluargaan dengan Cara Membangun Koneksi”",
    category: "Berita",
    date: "29 Juli 2025",
    datetime: "2025-07-29",
    image: img("wp-19664/cover.webp"),
    excerpt:
      "Make Connection 2025“Kolaborasi Antar Himpunan Mahasiswa untuk Meningkatkan Value Organisasi dan Mempererat Kekeluargaan dengan Cara Membangun Koneksi”",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-19664/01.webp"), alt: "Salinan _MG_9635" },
          { src: img("wp-19664/02.webp"), alt: "Salinan _MG_9638" },
          { src: img("wp-19664/03.webp"), alt: "Salinan _MG_9639" },
          { src: img("wp-19664/04.webp"), alt: "Salinan _MG_9677" },
          { src: img("wp-19664/05.webp"), alt: "Salinan _MG_9729" },
          { src: img("wp-19664/06.webp"), alt: "Salinan IMG_0107" },
          { src: img("wp-19664/07.webp"), alt: "Salinan IMG_0118" },
          { src: img("wp-19664/08.webp"), alt: "Salinan IMG_0179" },
          { src: img("wp-19664/09.webp"), alt: "Salinan IMG_0389" },
          { src: img("wp-19664/10.webp"), alt: "Salinan IMG_0433" },
          { src: img("wp-19664/11.webp"), alt: "Salinan IMG_0434" },
          { src: img("wp-19664/12.webp"), alt: "Salinan IMG_0478" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>Make Connection 2025<br /></strong><strong>“Kolaborasi Antar Himpunan Mahasiswa untuk Meningkatkan Value Organisasi dan Mempererat Kekeluargaan dengan Cara Membangun Koneksi”</strong>",
      },
      {
        type: "paragraph",
        text: "Pada hari Sabtu, 5 Juli 2025, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang sukses menyelenggarakan program kerja yang bernama “Make Connection 2025”. Kegiatan ini mengusung tema “Kolaborasi Antar Himpunan Mahasiswa untuk Meningkatkan Value Organisasi dan Mempererat Kekeluargaan dengan Cara Membangun Koneksi” yang berlangsung di Fakultas Sains dan Teknologi Universitas Islam Negeri Sunan Gunung Djati Bandung yang dihadiri oleh pengurus Himsika dan pengurus Himpunan Mahasiswa Teknik Informatika Universitas Islam Negeri Sunan Gunung Djati Bandung (Himatif UIN SGD Bandung).",
      },
      {
        type: "paragraph",
        text: "<strong>Tujuan dan Bentuk Kegiatan </strong>",
      },
      {
        type: "paragraph",
        text: "Make Connection diselenggarakan dengan tujuan untuk menggali informasi, memperluas wawasan, serta membangun relasi antara Himpunan Mahasiswa Sistem Informasi Unsika di luar kampus. Kegiatan ini juga bertujuan meningkatkan kinerja, sudut pandang akademik dan keorganisasian pengurus, serta menjalin hubungan baik yang dapat menjadi bekal dalam pengembangan himpunan kedepannya.",
      },
      {
        type: "paragraph",
        text: "Sebagai bentuk nyata dari tujuan tersebut, Make Connection merupakan kegiatan kunjungan atau studi banding ke himpunan mahasiswa di luar Universitas Singaperbangsa Karawang, yaitu Himpunan Mahasiswa Teknik Informatika Universitas Islam Negeri Sunan Gunung Djati Bandung (Himatif UIN SGD Bandung). Kegiatan ini mencakup berbagai agenda seperti perkenalan antar himpunan, sharing session, forum group discussion, serta pembahasan seputar akademik dan keorganisasian. Seluruh rangkaian acara ini menjadi wadah pengembangan diri bagi pengurus Himpunan Mahasiswa Sistem Informasi, dengan harapan mampu menumbuhkan perspektif baru dan meningkatkan kualitas organisasi secara berkelanjutan.",
      },
      { type: "paragraph", text: "<strong>Rangkaian Acara </strong>" },
      {
        type: "paragraph",
        text: "Rangkaian kegiatan Make Connection diawali dengan sambutan dari perwakilan masing-masing himpunan serta pihak tuan rumah, yang memberikan apresiasi dan harapan atas terjalinnya hubungan baik antar organisasi mahasiswa. Sambutan ini menjadi pembuka suasana hangat dan kolaboratif selama kegiatan berlangsung. Selanjutnya, dilakukan pemaparan mengenai struktur kepengurusan dan tugas dari Steering Committee serta Badan Pengurus Harian (SC BPH), yang bertujuan untuk memberikan pemahaman lebih mendalam tentang sistem organisasi dan pembagian peran di dalamnya.",
      },
      {
        type: "paragraph",
        text: "Kegiatan kemudian dilanjutkan dengan <i>forum group discussion</i> yang menjadi wadah berbagi ide, program kerja, dan pengalaman antar divisi, sehingga tercipta pertukaran informasi yang bermanfaat. Selain itu, terdapat sesi permainan interaktif yang dirancang untuk mempererat kebersamaan antar peserta, serta kegiatan tambahan berupa tur kampus UIN Sunan Gunung Djati Bandung yang memberikan wawasan tentang lingkungan akademik kampus tersebut. Dengan variasi sesi yang menarik dan penuh nilai, Make Connection berhasil memberikan manfaat yang signifikan, baik dalam pengembangan organisasi maupun penguatan hubungan personal antar pengurus.",
      },
      { type: "paragraph", text: "<strong>Penutup </strong>" },
      {
        type: "paragraph",
        text: "Melalui kegiatan Make Connection, para pengurus Himpunan Mahasiswa Sistem Informasi Unsika memperoleh banyak wawasan baru, pengalaman berharga, serta hubungan yang lebih erat dengan himpunan dari kampus lain. Setiap rangkaian acara dirancang untuk memperkuat kerja sama, menambah pengetahuan keorganisasian, serta membuka peluang kolaborasi di masa mendatang.",
      },
      {
        type: "paragraph",
        text: "Diharapkan kegiatan ini dapat menjadi langkah awal untuk membangun jejaring yang lebih luas antar Himatif UIN SGD Bandung, sekaligus menjadi inspirasi bagi kegiatan serupa yang lebih inovatif dan berdampak. Make Connection bukan hanya tentang bertukar informasi, tetapi juga tentang menciptakan hubungan yang berkelanjutan dalam semangat kebersamaan dan pengembangan organisasi.",
      },
    ],
  },
  {
    id: 14,
    title:
      "Seminar Workshop Education Fair 2025 “From Data to Intelligence: Practical Machine Learning & Deep Learning Applications”",
    category: "Berita",
    date: "29 Juli 2025",
    datetime: "2025-07-29",
    image: img("wp-19653/cover.webp"),
    excerpt:
      "Seminar Workshop Education Fair 2025 “From Data to Intelligence: Practical Machine Learning & Deep Learning Applications”",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-19653/01.webp"), alt: "IMG_8455" },
          { src: img("wp-19653/02.webp"), alt: "IMG_8496" },
          { src: img("wp-19653/03.webp"), alt: "IMG_8522" },
          { src: img("wp-19653/04.webp"), alt: "IMG_8572" },
          { src: img("wp-19653/05.webp"), alt: "IMG_8734" },
          { src: img("wp-19653/06.webp"), alt: "IMG_9088" },
          { src: img("wp-19653/07.webp"), alt: "IMG_9124" },
          { src: img("wp-19653/08.webp"), alt: "IMG_9131" },
          { src: img("wp-19653/09.webp"), alt: "Sesi Seminar (7)" },
          { src: img("wp-19653/10.webp"), alt: "Sesi Workshop (6)" },
        ],
      },
      {
        type: "paragraph",
        text: "<b>Seminar Workshop Education Fair 2025 <br /></b><em><strong>“From Data to Intelligence: Practical Machine Learning & Deep Learning Applications”</strong></em>",
      },
      {
        type: "paragraph",
        text: "Pada hari Minggu, 4 Mei 2025, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang telah sukses melaksanakan salah satu program kerja besar dalam rangkaian Education Fair 2025, yaitu Seminar Workshop Nasional. Kegiatan ini mengusung tema “From Data to Intelligence: Practical Machine Learning & Deep Learning Applications” dan diselenggarakan di Aula Husni Hamid, Karawang, serta dapat diikuti secara daring dan luring untuk sesi seminar.",
      },
      {
        type: "paragraph",
        text: "<strong>Tujuan dan Bentuk Kegiatan</strong>",
      },
      {
        type: "paragraph",
        text: "Seminar Workshop Nasional ini bertujuan untuk memperluas wawasan dan keterampilan praktis mahasiswa serta masyarakat umum di bidang Machine Learning (ML) dan Deep Learning (DL). Kegiatan ini diharapkan dapat menjadi sarana penguatan kompetensi peserta dalam menghadapi era revolusi industri yang semakin didominasi oleh teknologi kecerdasan buatan.",
      },
      {
        type: "paragraph",
        text: "Kegiatan ini terbagi dalam dua rangkaian acara, yakni seminar dan workshop yang masing-masing menghadirkan pemateri berkompeten di bidangnya. Abdu Halim Wibowo, selaku CEO Haltev IT Learning Center, menjadi pemateri dalam sesi seminar dengan membawakan materi berjudul “How Machine Learning & Deep Learning are Revolutionizing Industries”. Dalam pemaparannya, beliau menjelaskan secara komprehensif tentang bagaimana teknologi Machine Learning dan Deep Learning telah merevolusi berbagai sektor industri, dilengkapi dengan pembahasan mengenai tren, aplikasi, serta tantangan yang dihadapi dalam penerapannya di dunia nyata.",
      },
      {
        type: "paragraph",
        text: "Sementara itu, sesi workshop dipandu oleh Farhan Abyan Putra, seorang Machine Learning Engineer sekaligus pemateri workshop yang telah menuntaskan program Bangkit Academy by Google, GoTo, Traveloka, dan Dicoding tahun 2024. Workshop ini mengangkat tema “Exploring the World of Artificial Intelligence: How It’s Made and Works”, yang mengajak peserta untuk mengeksplorasi lebih dalam mengenai cara kerja, proses pembuatan, serta penerapan kecerdasan buatan. Workshop dilaksanakan secara luring dengan ketentuan peserta membawa laptop masing-masing untuk menunjang sesi praktik langsung.",
      },
      { type: "paragraph", text: "<strong>Rangkaian Acara</strong>" },
      {
        type: "paragraph",
        text: "Acara dimulai sejak pukul 09.00 WIB dengan sesi seminar yang berlangsung secara hybrid (luring dan daring), dibuka oleh moderator dan ditutup dengan sesi tanya jawab yang berlangsung interaktif karena peserta antusias mengajukan berbagai pertanyaan seputar topik Machine Learning dan Deep Learning. Antusiasme peserta mencerminkan ketertarikan yang tinggi terhadap perkembangan teknologi kecerdasan buatan dalam berbagai sektor industri.",
      },
      {
        type: "paragraph",
        text: "Setelah istirahat singkat, peserta luring melanjutkan dengan mengikuti workshop yang dipandu oleh Farhan Abyan Putra. Dalam sesi ini, peserta tidak hanya menerima teori namun juga praktik langsung mengenai pengembangan kecerdasan buatan. Suasana workshop berlangsung dinamis dan penuh antusiasme karena peserta diberikan kesempatan untuk mengeksplorasi model dan algoritma AI.",
      },
      { type: "paragraph", text: "<strong>Penutup</strong>" },
      {
        type: "paragraph",
        text: "Seminar Workshop Nasional Education Fair 2025 berjalan dengan lancar dan berhasil mencapai tujuannya sebagai wahana edukasi dan pengembangan keterampilan di bidang teknologi kecerdasan buatan. Kegiatan ini tidak hanya memperkaya pengetahuan peserta tentang Machine Learning dan Deep Learning, tetapi juga menjadi ajang berharga untuk membangun jejaring dengan para profesional di bidang teknologi.",
      },
      {
        type: "paragraph",
        text: "Antusiasme tinggi dari para peserta menjadi indikasi bahwa kebutuhan akan pemahaman teknologi mutakhir semakin besar, khususnya bagi mahasiswa yang tengah mempersiapkan diri memasuki dunia profesional. Dengan terselenggaranya kegiatan ini, diharapkan peserta yang hadir semakin siap menghadapi tantangan era digital dengan bekal kompetensi yang relevan dan aplikatif. Seminar Workshop Nasional Education Fair 2025 menjadi bukti nyata komitmen Himsika dalam mendukung pengembangan SDM unggul di bidang teknologi informasi.",
      },
    ],
  },
  {
    id: 15,
    title:
      "REVOIST 4.0 “Spirit Of Fire, Relighting Dreams and Changing the Future”",
    category: "Berita",
    date: "31 Desember 2024",
    datetime: "2024-12-31",
    image: img("wp-18090/cover.webp"),
    excerpt:
      "REVOIST 4.0“Spirit Of Fire, Relighting Dreams and Changing the Future”",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-18090/01.webp"), alt: "IMG_8727" },
          { src: img("wp-18090/02.webp"), alt: "IMG_8041" },
          { src: img("wp-18090/03.webp"), alt: "IMG_9700" },
          { src: img("wp-18090/04.webp"), alt: "IMG_8987" },
          { src: img("wp-18090/05.webp"), alt: "IMG_8002" },
          { src: img("wp-18090/06.webp"), alt: "IMG_8709" },
          { src: img("wp-18090/07.webp"), alt: "IMG_9144" },
          { src: img("wp-18090/08.webp"), alt: "IMG_9656" },
          { src: img("wp-18090/09.webp"), alt: "IMG_8641" },
          { src: img("wp-18090/10.webp"), alt: "IMG_9200" },
          { src: img("wp-18090/11.webp"), alt: "IMG_7969" },
          { src: img("wp-18090/12.webp"), alt: "IMG_9192" },
          { src: img("wp-18090/13.webp"), alt: "IMG_8681" },
          { src: img("wp-18090/14.webp"), alt: "IMG_9707" },
          { src: img("wp-18090/15.webp"), alt: "IMG_8717" },
        ],
      },
      {
        type: "paragraph",
        text: "<b>REVOIST 4.0<br />“Spirit Of Fire, Relighting Dreams and Changing the Future”</b>",
      },
      {
        type: "paragraph",
        text: "Pada tanggal 17 November 2024, HIMSIKA (Himpunan Mahasiswa Sistem Informasi dan Komputer) merayakan Dies Natalis ke-4 dengan acara besar bertajuk REVOIST 4.0. Acara ini mengusung tema “Spirit Of Fire, Relighting Dreams and Changing the Future”, yang mengajak seluruh peserta untuk membangkitkan semangat dan impian dalam dunia Sistem Informasi dan teknologi. Dies Natalis HIMSIKA ke-4 ini bertujuan untuk merayakan perjalanan organisasi HIMSIKA serta menyalakan kembali api semangat untuk terus berinovasi dan memberikan kontribusi positif untuk masa depan. Acara ini akan menjadi momentum istimewa untuk mengenang perjalanan HIMSIKA serta merayakan pencapaian yang telah diraih dalam empat tahun berdirinya organisasi ini.",
      },
      {
        type: "paragraph",
        text: "Acara Dies Natalis HIMSIKA ke-4 dimulai dengan Opening Ceremony pada pukul 10.00 WIB, diikuti dengan Open Gate pada pukul 14.00 WIB. Semua rangkaian acara akan berlangsung di Sky Garden, Technomart Mall Karawang. Seluruh anggota HIMSIKA dan pengunjung diundang untuk hadir dan meramaikan momen spesial ini.",
      },
      {
        type: "paragraph",
        text: "<b>Himsika’s Odyssey</b><br />Sebagai bagian dari perayaan Dies Natalis ke-4, HIMSIKA memproduksi video dokumentasi bernama Himsika’s Odyssey. Video ini terdiri dari empat episode yang menceritakan perjalanan HIMSIKA dari awal terbentuk hingga saat ini. Dengan menggali sejarah dan perkembangan organisasi, video ini memberikan gambaran yang mendalam tentang kontribusi HIMSIKA dalam dunia Sistem Informasi.",
      },
      {
        type: "paragraph",
        text: "<b>Revoist 4.0 Challenge</b><br />Acara ini semakin meriah dengan adanya berbagai kategori nominasi dalam Revoist 4.0 Challenge, yang melibatkan pengunjung dalam berbagai kompetisi seru:<br /><b>1. Best Costume Tonight<br /></b>Nominasi ini diberikan kepada pengunjung yang hadir dengan kostum terbaik, paling unik, dan sesuai dengan tema acara.<br /><b>2. Best Performance</b><br />Penampilan terbaik yang menonjol berdasarkan kriteria teknik, kualitas, dan kreativitas, akan mendapatkan penghargaan.<br /><b>3. Snapvoist Challenge</b><br />Pengunjung dapat berpartisipasi dengan mengunggah keseruan acara melalui Instastory menggunakan template Instagram Revoist 4.0.<br /><b>4. Quizizz Challenge</b><br />Sebuah kuis seputar Revoist 4.0 akan diselenggarakan di Instastory, di mana followers dapat berpartisipasi dan menjawab pertanyaan secepatnya. Pemenang yang menjawab dengan benar dan tercepat diumumkan di akhir acara.",
      },
      {
        type: "paragraph",
        text: "<b>Dokumentasi dan Photobooth</b><br />Sebagai bentuk dokumentasi acara, REVOIST 4.0 menyediakan Photobooth yang akan dibuka selama 3 jam, dari pukul 16.00 WIB hingga 19.00 WIB. Pengunjung yang telah melakukan registrasi akan menerima kupon dengan QR Code, yang akan mengarah pada hasil foto yang dapat diakses secara online. Kupon ini juga berfungsi sebagai nomor undian untuk Doorprize yang akan dibagikan pada akhir acara. Bagi yang tidak sempat menggunakan Photobooth dalam waktu tersebut, mereka masih dapat berfoto di spot yang disediakan dengan perangkat pribadi.",
      },
      {
        type: "paragraph",
        text: "<b>Pentas Seni Angkatan</b><br />Sebagai penutup rangkaian acara, Pentas Seni Angkatan akan menampilkan berbagai penampilan menarik dari grup-grup angkatan HIMSIKA. Pada acara ini, akan ada 3 grup dari angkatan 2024, 1 grup dari angkatan 2023, dan 1 grup dari angkatan 2022 yang akan menunjukkan talenta mereka dalam berbagai bentuk pertunjukkan seni mulai dari penampilan band musik, sampai pertunjukkan modern dance.",
      },
      {
        type: "paragraph",
        text: "<b>Penutup</b><br />Dies Natalis HIMSIKA ke-4 yang bernama REVOIST 4.0 ini menjadi acara yang sangat berkesan, penuh dengan rangkaian kegiatan menarik, kompetisi, dokumentasi, serta pentas seni yang menggambarkan semangat dan perjalanan HIMSIKA. Tidak hanya untuk merayakan 4 tahun eksistensi HIMSIKA, acara ini juga mempererat hubungan antar anggota, memperkenalkan HIMSIKA kepada lebih banyak orang, dan memperkuat jaringan di dunia Sistem Informasi.",
      },
    ],
  },
  {
    id: 16,
    title:
      "Make Connection 2024: Membangun Koneksi Melalui Komunikasi Efektif,Memperkuat Organisasi Melalui Brainstorming Yang Produktif",
    category: "Berita",
    date: "31 Desember 2024",
    datetime: "2024-12-31",
    image: img("wp-18473/cover.webp"),
    excerpt: "Make Connection 2024",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-18473/01.webp"), alt: "IMG_1095" },
          { src: img("wp-18473/02.webp"), alt: "IMG_0538" },
          { src: img("wp-18473/03.webp"), alt: "IMG_0882" },
          { src: img("wp-18473/04.webp"), alt: "IMG_0776" },
          { src: img("wp-18473/05.webp"), alt: "IMG_0754" },
          { src: img("wp-18473/06.webp"), alt: "IMG_0708" },
          { src: img("wp-18473/07.webp"), alt: "IMG_0573" },
          { src: img("wp-18473/08.webp"), alt: "IMG_3034" },
          { src: img("wp-18473/09.webp"), alt: "IMG_2931" },
          { src: img("wp-18473/10.webp"), alt: "IMG_3022" },
          { src: img("wp-18473/11.webp"), alt: "Salinan IMG_2776" },
          { src: img("wp-18473/12.webp"), alt: "IMG_2323" },
          { src: img("wp-18473/13.webp"), alt: "IMG_2994" },
          { src: img("wp-18473/14.webp"), alt: "IMG_2973" },
          { src: img("wp-18473/15.webp"), alt: "IMG_2366" },
        ],
      },
      { type: "paragraph", text: "<b>Make Connection 2024</b>" },
      {
        type: "paragraph",
        text: "Make Connection merupakan program yang bertujuan untuk membangun koneksi melalui komunikasi yang efektif serta memperkuat organisasi melalui brainstorming yang produktif.",
      },
      {
        type: "paragraph",
        text: "<b>Make Connection 1</b><b> </b>dilaksanakan di Funzone Festive Walk Karawang dengan dihadiri oleh 73 partisipan. Acara ini dirancang untuk mendorong pengurus mencari cara komunikasi yang paling efektif guna menunjang atau memberikan insight baru bagi Himsika, khususnya melalui brainstorming untuk memecahkan berbagai tantangan organisasi. Rangkaian kegiatannya meliputi pemaparan divisi atau departemen dari masing-masing himpunan untuk saling mengenal peran dan tugas masing-masing, forum group discussion antar divisi yang saling berkaitan guna menemukan solusi bersama, serta permainan interaktif untuk meningkatkan bonding dan kekompakan antar peserta.",
      },
      {
        type: "paragraph",
        text: "<b> Make Connection 2 </b>dilaksanakan di Gedung Labtek V Institut Teknologi Bandung dengan jumlah partisipan sebanyak 76 orang. Selain membahas insight keorganisasian, acara ini juga diharapkan mampu memberikan wawasan akademik yang relevan dengan kebutuhan para peserta, mengingat lokasinya berada di kampus besar dengan fasilitas unggulan. Rangkaian kegiatan dalam Make Connection kedua meliputi pemaparan divisi atau departemen untuk memahami struktur organisasi secara lebih mendalam, forum group discussion untuk berbagi ide dan pengalaman antar divisi, permainan interaktif untuk mempererat kebersamaan peserta, serta tambahan kegiatan berupa kampus tour yang memberikan pengalaman edukatif mengenai lingkungan akademik Institut Teknologi Bandung. Dengan pendekatan yang berbeda di setiap sesi, program ini berhasil memberikan manfaat baik secara organisasi maupun secara personal bagi setiap partisipan.",
      },
    ],
  },
  {
    id: 17,
    title:
      "Information System Company Tour 2024:“Menjelajahi Dunia Kerja Sistem Informasi: Membuka Gerbang Peluang dan Koneksi”",
    category: "Berita",
    date: "31 Desember 2024",
    datetime: "2024-12-31",
    image: img("wp-18484/cover.webp"),
    excerpt: "Information System Company Tour 2024",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-18484/01.webp"), alt: "IMG_1280" },
          { src: img("wp-18484/02.webp"), alt: "IMG_1334" },
          { src: img("wp-18484/03.webp"), alt: "IMG_9275" },
          { src: img("wp-18484/04.webp"), alt: "IMG_1296" },
          { src: img("wp-18484/05.webp"), alt: "IMG_9241" },
          { src: img("wp-18484/06.webp"), alt: "IMG_9291" },
          { src: img("wp-18484/07.webp"), alt: "IMG_9368" },
          { src: img("wp-18484/08.webp"), alt: "IMG_9274" },
        ],
      },
      {
        type: "paragraph",
        text: "<b>Information System Company Tour 2024</b>",
      },
      {
        type: "paragraph",
        text: "<b>“Menjelajahi Dunia Kerja Sistem Informasi: Membuka Gerbang Peluang dan Koneksi”</b>",
      },
      {
        type: "paragraph",
        text: "Pada hari Kamis, 27 Juni 2024, Himpunan Mahasiswa Sistem Informasi Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang sukses menyelenggarakan program kerja terbarunya yang bernama “Information System Company Tour 2024”. Kegiatan yang mengusung tema “Menjelajahi Dunia Kerja Sistem Informasi: Membuka Gerbang Peluang dan Koneksi” ini berlangsung di Indosat Marvelous Xperience Center dan dihadiri oleh peserta yang seluruhnya merupakan pengurus HIMSIKA.",
      },
      { type: "paragraph", text: "<b>Tujuan dan Bentuk Kegiatan</b>" },
      {
        type: "paragraph",
        text: "Information System Company Tour 2024 dirancang untuk memberikan wawasan dan pengalaman nyata kepada pengurus HIMSIKA mengenai implementasi teknologi informasi di dunia kerja. Selain memperluas pengetahuan, kegiatan ini juga bertujuan untuk membangun koneksi dengan para profesional di bidang Sistem Informasi. Peserta diajak untuk mengeksplorasi berbagai teknologi canggih yang diterapkan di Indosat, seperti Augmented Reality/Virtual Reality (AR/VR), komunikasi Machine-to-Machine (M2M), Artificial Intelligence (AI), dan robotika.",
      },
      {
        type: "paragraph",
        text: "Kegiatan ini juga memberikan kesempatan bagi peserta untuk melihat secara langsung bagaimana teknologi informasi diintegrasikan dalam operasi bisnis sehari-hari, sehingga diharapkan dapat menjadi inspirasi dalam pengembangan karier mereka di masa depan.",
      },
      { type: "paragraph", text: "<b>Rangkaian Acara</b>" },
      {
        type: "paragraph",
        text: "Acara dimulai dengan sambutan dari perwakilan Indosat yang memperkenalkan visi perusahaan dalam mendukung inovasi teknologi di Indonesia. Peserta kemudian diajak tur keliling fasilitas, termasuk Indosat Marvelous Xperience Center, yang menampilkan implementasi nyata teknologi masa depan.",
      },
      {
        type: "paragraph",
        text: "Diskusi interaktif dengan profesional di bidang teknologi juga menjadi salah satu bagian menarik dari kegiatan ini. Para peserta aktif bertanya mengenai tantangan, peluang, serta peran Sistem Informasi dalam menghadapi transformasi digital.",
      },
      { type: "paragraph", text: "<b>Penutup</b>" },
      {
        type: "paragraph",
        text: "Information System Company Tour 2024 berhasil mencapai tujuan utamanya, yaitu membuka wawasan pengurus HIMSIKA mengenai dunia kerja di bidang Sistem Informasi. Para peserta mendapatkan pemahaman yang lebih mendalam tentang bagaimana teknologi informasi diimplementasikan dalam industri, serta menjalin koneksi baru yang dapat mendukung karier mereka di masa depan.",
      },
      {
        type: "paragraph",
        text: "Program ini diharapkan menjadi inspirasi bagi kegiatan serupa di masa mendatang, yang dapat terus mempererat hubungan antara HIMSIKA dengan dunia profesional. Dengan pengetahuan dan wawasan yang telah diperoleh, HIMSIKA optimis dapat meningkatkan peran aktif anggotanya dalam menghadapi tantangan era digital.",
      },
      {
        type: "paragraph",
        text: "Information System Company Tour 2024 bukan hanya sebuah kunjungan, melainkan sebuah perjalanan menuju pemahaman yang lebih baik akan peluang dan potensi di dunia Sistem Informasi.",
      },
    ],
  },
  {
    id: 18,
    title:
      "Information System Gathering 2024 “Simplicity in Leadership, Togetherness, Solidarity, and Kinship”",
    category: "Berita",
    date: "29 November 2024",
    datetime: "2024-11-29",
    image: img("wp-18407/cover.webp"),
    excerpt: "Information System Gathering 2024",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-18407/01.webp"), alt: "IMG_4452" },
          { src: img("wp-18407/02.webp"), alt: "IMG_8870" },
          { src: img("wp-18407/03.webp"), alt: "IMG_8943" },
          { src: img("wp-18407/04.webp"), alt: "IMMG (69)" },
          { src: img("wp-18407/05.webp"), alt: "IMMG (328)" },
          { src: img("wp-18407/06.webp"), alt: "IMG_0085" },
          { src: img("wp-18407/07.webp"), alt: "IMMG (97)" },
          { src: img("wp-18407/08.webp"), alt: "IMMG (103)" },
          { src: img("wp-18407/09.webp"), alt: "IMMG (198)" },
          { src: img("wp-18407/10.webp"), alt: "IMG_4206" },
          { src: img("wp-18407/11.webp"), alt: "IMMG (92)" },
          { src: img("wp-18407/12.webp"), alt: "IMG_3977" },
          { src: img("wp-18407/13.webp"), alt: "IMG_4205" },
          { src: img("wp-18407/14.webp"), alt: "IMMG (65)" },
          { src: img("wp-18407/15.webp"), alt: "IMG_4112" },
          { src: img("wp-18407/16.webp"), alt: "IMMG (79)" },
          { src: img("wp-18407/17.webp"), alt: "_MG_8811" },
          { src: img("wp-18407/18.webp"), alt: "IMG_9 (100)" },
          { src: img("wp-18407/19.webp"), alt: "_MG_8978" },
          { src: img("wp-18407/20.webp"), alt: "IMG (90)" },
          { src: img("wp-18407/21.webp"), alt: "IMG_0099" },
          { src: img("wp-18407/22.webp"), alt: "IMG_0208" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>I</strong><b>nformation System Gathering 2024</b>",
      },
      {
        type: "paragraph",
        text: "<b><br />“</b>Simplicity in Leadership, Togetherness, Solidarity, and Kinship”",
      },
      {
        type: "paragraph",
        text: "Sebagai bagian dari upaya kaderisasi, Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang, menyelenggarakan kegiatan Information System Gathering 2024 yang dilaksanakan pada tanggal 12-13 Oktober 2024, bertempat di Bumi Perkemahan Karang Kitri, Desa Karang Mulya, Kecamatan Bojongmangu, Kabupaten Bekasi, Jawa Barat untuk memberikan kesempatan kepada mahasiswa baru Program Studi Sistem Informasi untuk mempererat hubungan antar sesama dan mempersiapkan diri dalam menghadapi dunia perkuliahan serta dunia kerja. Sebagai salah satu tahapan dalam kaderisasi, kegiatan ini diharapkan dapat menciptakan rasa kebersamaan yang kuat di antara mahasiswa baru dan membekali mereka dengan pengetahuan yang bermanfaat untuk masa depan mereka di dunia akademik maupun profesional.",
      },
      {
        type: "paragraph",
        text: "<br />Kegiatan ini mengusung tema “Simplicity in Leadership, Togetherness, Solidarity, and Kinship” yang menggambarkan pentingnya kepemimpinan, serta nilai-nilai kebersamaan, solidaritas, dan persaudaraan di dalam diri mahasiswa. Dengan tema ini, diharapkan mahasiswa baru dapat membangun jiwa kepemimpinan yang kuat dan saling mendukung dalam perjalanan akademik mereka. Selain itu, kegiatan ini bertujuan untuk memperkenalkan mahasiswa baru pada berbagai konsep dan perkembangan di dunia Sistem Informasi yang relevan dengan tantangan masa depan.",
      },
      {
        type: "paragraph",
        text: "Bentuk Kegiatan<br />Dalam kegiatan ini, terdapat berbagai sesi materi yang bermanfaat, seperti materi pertama yang mengangkat tema “Technology Development in Information System to Enhance Local UMKM” yang dibawakan oleh Farhan Abyan Putra Karim. Materi ini akan memberikan wawasan mengenai bagaimana perkembangan teknologi informasi dapat meningkatkan daya saing UMKM lokal. Selain itu, kegiatan ini juga menyajikan talkshow dengan tema “Langkah awal memulai karier yang baik dan sesuai dengan ranah Sistem Informasi agar sukses menghadapi Era Society 5.0”, yang menghadirkan Ganes Wisnu Cahya Bagaskara dan Kevin Zamzami sebagai narasumber untuk berbagi pengalaman dan tips memulai karir di dunia Sistem Informasi. Materi kedua, yaitu “Business Model Canvas (BMC) & Dashboard Analitik”, yang disampaikan oleh Inez Zahra, memberikan pengetahuan mengenai bagaimana Business Model Canvas dan dashboard analitik dapat digunakan untuk meningkatkan efektivitas bisnis di era digital ini.",
      },
      {
        type: "paragraph",
        text: "<br />Selain pemaparan materi, acara ini juga melibatkan kegiatan penting lainnya, seperti pemilihan Ketua Angkatan Mahasiswa Sistem Informasi angkatan 2024, pengukuhan mahasiswa baru, serta serangkaian kegiatan pengakraban yang bertujuan mempererat tali persaudaraan antar mahasiswa, seperti pentas seni dan permainan yang menyenangkan. Semua rangkaian acara ini dirancang untuk menciptakan suasana yang menyenangkan sekaligus mendidik, agar mahasiswa baru dapat merasakan pengalaman yang berkesan dalam proses kaderisasi mereka.<br />Dengan adanya kegiatan ini, diharapkan mahasiswa baru dapat mengembangkan potensi mereka dan mempersiapkan diri untuk menempuh perjalanan akademik serta memasuki dunia kerja yang penuh tantangan.",
      },
    ],
  },
  {
    id: 19,
    title:
      "LKMM Pra-Dasar 2024 “Membentuk Mahasiswa Unggul dengan Jiwa Kepemimpinan yang Berkarakter, Berintelektual, Inovatif, dan Kolaboratif”",
    category: "Berita",
    date: "29 November 2024",
    datetime: "2024-11-29",
    image: img("wp-18382/cover.webp"),
    excerpt: "LKMM Pra-Dasar 2024",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-18382/01.webp"), alt: "_MG_0162" },
          { src: img("wp-18382/02.webp"), alt: "_MG_0166" },
          { src: img("wp-18382/03.webp"), alt: "2" },
          { src: img("wp-18382/04.webp"), alt: "IMG_0103" },
          { src: img("wp-18382/05.webp"), alt: "IMG_1383" },
          { src: img("wp-18382/06.webp"), alt: "IMG_0074" },
          { src: img("wp-18382/07.webp"), alt: "IMG_1319" },
          { src: img("wp-18382/08.webp"), alt: "IMG_1386" },
          { src: img("wp-18382/09.webp"), alt: "_MG_0126" },
          { src: img("wp-18382/10.webp"), alt: "IMG_1287" },
          { src: img("wp-18382/11.webp"), alt: "IMG_1420" },
          { src: img("wp-18382/12.webp"), alt: "IMG_1445" },
          { src: img("wp-18382/13.webp"), alt: "_MG_0169" },
          { src: img("wp-18382/14.webp"), alt: "IMG_1285" },
          { src: img("wp-18382/15.webp"), alt: "IMG_1290" },
        ],
      },
      { type: "paragraph", text: "<strong>LKMM Pra-Dasar 2024</strong>" },
      {
        type: "paragraph",
        text: "“Membentuk Mahasiswa Unggul dengan Jiwa Kepemimpinan yang Berkarakter, Berintelektual, Inovatif, dan Kolaboratif”",
      },
      {
        type: "paragraph",
        text: "LKMM (Latihan Kepemimpinan dan Manajemen Mahasiswa) Pra-Dasar 2024 telah sukses dilaksanakan pada Kamis, 22 Agustus 2024, oleh Himpunan Mahasiswa Sistem Informasi (HIMSIKA) Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang. Kegiatan ini ditujukan untuk mahasiswa baru angkatan 2024. Sebagai bagian dari tahapan kaderisasi, LKMM Pra-Dasar bertujuan untuk membekali mahasiswa dengan keterampilan dasar yang esensial dalam kepemimpinan dan organisasi, sehingga dapat mendukung mereka dalam mengembangkan potensi diri dan beradaptasi dengan dinamika kehidupan kampus serta dunia profesional.",
      },
      {
        type: "paragraph",
        text: "<br />Dengan tema “Membentuk Mahasiswa Unggul dengan Jiwa Kepemimpinan yang Berkarakter, Berintelektual, Inovatif, dan Kolaboratif” menggambarkan tujuan utama dari LKMM Pra-Dasar 2024, yaitu membangun mahasiswa yang memiliki jiwa kepemimpinan yang tangguh dan siap menghadapi tantangan. Selain itu, kegiatan ini juga berfokus pada pengembangan kemampuan intelektual yang kritis dan inovatif, serta keterampilan kolaboratif yang sangat dibutuhkan di era yang semakin mengedepankan kerja sama tim dan ide-ide kreatif. Dengan demikian, LKMM Pra-Dasar 2024 tidak hanya menjadi bekal bagi mahasiswa untuk sukses di dunia akademik, tetapi juga untuk mempersiapkan mereka menghadapi tantangan dunia kerja yang semakin kompetitif.",
      },
      {
        type: "paragraph",
        text: "<br />Acara ini berlangsung sepanjang hari, dengan berbagai sesi materi yang dirancang untuk memperkenalkan peserta pada konsep-konsep penting dalam kepemimpinan, komunikasi, dan pengembangan diri. Di antara materi yang disampaikan, terdapat Talkshow tentang “Pengenalan Jurusan Sistem Informasi” yang memberikan wawasan tentang dunia studi yang akan dijalani oleh peserta. Selain itu, terdapat pula pemaparan mengenai “Sifat-Sifat Kepemimpinan dan Pola Pikir Prestatif”, yang bertujuan untuk membentuk pola pikir positif dan mendorong peserta agar mampu menjadi pemimpin yang visioner dan produktif. Materi lainnya mencakup “Pemahaman Diri serta Kemampuan Berkomunikasi dan Kolaboratif”, yang mengajarkan peserta pentingnya memahami diri sendiri serta keterampilan dalam berkomunikasi dan bekerja sama dalam kelompok. Di samping itu, peserta juga diperkenalkan dengan “Permikomnas” (Perhimpunan Mahasiswa Ilmu Komputer Nasional), sebuah organisasi yang bertujuan untuk mengembangkan kualitas mahasiswa ilmu komputer di Indonesia melalui berbagai kegiatan yang bersifat nasional. Materi ini bertujuan memberikan pemahaman kepada peserta tentang peran Permikomnas dalam mendukung pengembangan kompetensi mahasiswa di tingkat nasional.",
      },
      {
        type: "paragraph",
        text: "<br />Setelah sesi materi, peserta dibagi menjadi 10 kelompok untuk mengikuti Forum Group Discussion (FGD) dengan tema “Pentingnya Literasi Sebagai Landasan Pendidikan dan Pengetahuan Mahasiswa”. Setiap kelompok dibimbing oleh seorang Kakak Pembimbing (Kabing) yang bertugas memberikan arahan dan mendampingi peserta dalam diskusi untuk mendalami topik-topik yang dibahas. Dengan format ini, diharapkan peserta dapat lebih aktif berpartisipasi dan saling berbagi pemahaman serta pengalaman dalam suasana yang lebih informal dan interaktif.",
      },
      {
        type: "paragraph",
        text: "<br />Setelah sesi materi, peserta dibagi menjadi 10 kelompok untuk mengikuti Forum Group Discussion (FGD) dengan tema “Pentingnya Literasi Sebagai Landasan Pendidikan dan Pengetahuan Mahasiswa”. Setiap kelompok dibimbing oleh seorang Kakak Pembimbing (Kabing) yang bertugas memberikan arahan dan mendampingi peserta dalam diskusi. FGD ini dirancang untuk mendalami topik-topik yang telah dibahas sebelumnya, sekaligus mendorong partisipasi aktif peserta dalam suasana yang lebih informal dan interaktif.",
      },
      {
        type: "paragraph",
        text: "<br />Tujuan utama dari FGD ini adalah untuk meningkatkan kesadaran mahasiswa terhadap pentingnya literasi sebagai dasar dalam pengembangan pendidikan dan pengetahuan mereka. Literasi tidak hanya berkaitan dengan kemampuan membaca dan menulis, tetapi juga mencakup pemahaman kritis terhadap informasi, pengelolaan pengetahuan, serta penerapan wawasan dalam pengambilan keputusan. Dengan diskusi ini, diharapkan mahasiswa dapat lebih memahami bagaimana literasi berperan penting dalam kehidupan akademik maupun dunia kerja, serta termotivasi untuk terus meningkatkan kemampuan literasi mereka sebagai landasan yang kuat dalam membangun kompetensi diri.",
      },
      {
        type: "paragraph",
        text: "<br />LKMM Pra-Dasar 2024 menjadi ajang penting bagi mahasiswa baru untuk mengenal lebih dalam tentang dunia organisasi, mengasah keterampilan kepemimpinan, serta membangun karakter yang akan berguna dalam perjalanan mereka sebagai mahasiswa dan pemimpin di masa depan. Melalui kegiatan ini, diharapkan peserta dapat semakin siap untuk berkontribusi dalam kehidupan kampus dan siap menghadapi dunia profesional dengan lebih percaya diri.",
      },
    ],
  },
  {
    id: 20,
    title:
      "Education Fair : Silogy Expo 2024 – AI  Everywhere: How Artificial Intelligence Changing Our World",
    category: "Berita",
    date: "24 Oktober 2024",
    datetime: "2024-10-24",
    image: img("wp-18026/cover.webp"),
    excerpt: "Silogy Expo – Education Fair 2024",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-18026/01.webp"), alt: "DSC_9208" },
          { src: img("wp-18026/02.webp"), alt: "IMG_0265" },
          { src: img("wp-18026/03.webp"), alt: "IMG_0330" },
          { src: img("wp-18026/04.webp"), alt: "IMG_0222" },
          { src: img("wp-18026/05.webp"), alt: "IMG_0270" },
          { src: img("wp-18026/06.webp"), alt: "IMG_0215" },
          { src: img("wp-18026/07.webp"), alt: "IMG_0637" },
          { src: img("wp-18026/08.webp"), alt: "IMG_0305" },
          { src: img("wp-18026/09.webp"), alt: "DSC_9304" },
          { src: img("wp-18026/10.webp"), alt: "DSC_9238" },
          { src: img("wp-18026/11.webp"), alt: "DSC_9233" },
          { src: img("wp-18026/12.webp"), alt: "IMG_0486" },
          { src: img("wp-18026/13.webp"), alt: "IMG_0119" },
          { src: img("wp-18026/14.webp"), alt: "IMG_0179" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>Silogy Expo – Education Fair 2024</strong>",
      },
      {
        type: "paragraph",
        text: "Silogy Expo, salah satu acara besar dalam rangkaian Education Fair 2024, diselenggarakan oleh Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang. Acara ini berlangsung pada Sabtu, 10 Agustus 2024, di Techno Mart, Karawang, dan juga tersedia secara daring melalui Zoom Meeting yang keduanya diikuti oleh 550 orang. Expo ini menampilkan beragam pameran inovatif karya mahasiswa sistem informasi Universitas Singaperbangsa Karawang, sekaligus menjadi ajang berbagi ide serta inspirasi di bidang teknologi informasi.",
      },
      {
        type: "paragraph",
        text: "Silogy Expo, singkatan dari Sistem Informasi Technology Festival and Expo, mencakup beberapa lomba seperti Web Development, UI/UX, dan Desain Grafis. Selain kompetisi, terdapat Talkshow yang mengangkat tema “AI Everywhere: How Artificial Intelligence Changing Our World” dengan tujuan memberikan wawasan mendalam mengenai penerapan kecerdasan buatan (AI) di berbagai sektor industri. Dua pembicara utama dalam Talkshow ini adalah Nina Sulistiyowati, S.T., M.Kom., dan E. Haodudin Nurkifli, S.T., M.Cs., Ph.D., yang keduanya merupakan dosen dari Fakultas Ilmu Komputer (FASILKOM) Universitas Singaperbangsa Karawang.",
      },
      {
        type: "paragraph",
        text: "Sebelum acara puncak pada 10 Agustus, rangkaian kompetisi Silogy Expo telah dimulai perlombaan “Silogy Expo National Competition 2024” sejak 29 Mei hingga 27 Juli 2024. Perlombaan ini berlangsung secara daring dan melibatkan mahasiswa dari berbagai daerah di Indonesia yang berkompetisi dalam tiga kategori utama: UI/UX, Web Development, dan Desain Grafis. Berikut adalah para tim dan individu yang berhasil meraih prestasi gemilang dalam setiap kategori:",
      },
      {
        type: "paragraph",
        text: "Pemenang Lomba Silogy Expo National Competition 2024:",
      },
      { type: "list", ordered: true, items: ["Kategori UI/UX:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "🥇 Juara Pertama: Tim Phoenix Stars",
          "🥈 Juara Kedua: Tim UI Squad",
          "🥉 Juara Ketiga: Tim Tam Girlies",
          "🎖️ Harapan Pertama: Tim Yeartica",
          "🎖️ Harapan Kedua: Tim Powerpuff Boys",
        ],
      },
      { type: "list", ordered: true, items: ["Kategori Web Development:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "🥇 Juara Pertama: Tim Silent Code",
          "🥈 Juara Kedua: Tim Mathlearns",
          "🥉 Juara Ketiga: Angga Sukha Pratama",
        ],
      },
      { type: "list", ordered: true, items: ["Kategori Desain Grafis:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "🥇 Juara Pertama: Tim Three Musketeers",
          "🥈 Juara Kedua: Tim Jurnalistik7",
          "🥉 Juara Ketiga: Nabilah Kultsum",
          "🎖️ Harapan Pertama: Andi Marwah Ramadhani",
        ],
      },
      {
        type: "paragraph",
        text: "Pada acara puncak Silogy Expo, selain Talkshow, juga diumumkan pemenang karya pameran terbaik yang telah dihasilkan oleh mahasiswa Sistem Informasi. Pameran ini menampilkan inovasi dalam bidang e-commerce, aplikasi berbasis Augmented Reality, serta berbagai platform teknologi lainnya.",
      },
      {
        type: "paragraph",
        text: "Pemenang Karya Pameran Terbaik Silogy Expo 2024:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Karya Terbaik 1: Fiza Group – PAKE.IN (Platform Fashion E-Commerce berbasis Augmented Reality dan fitur yang berorientasi pada pengguna)",
          "Karya Terbaik 2: Tim Farchar – TernakIn (Platform jual beli daging online)",
          "Karya Terbaik 3: M. Rafi Ilmuna – Mengukir Jejak Digital: Etika dalam Bermedia Sosial (Poster ilmiah)",
        ],
      },
      {
        type: "paragraph",
        text: "Silogy Expo tidak hanya menjadi ajang kompetisi, tetapi juga sebagai tempat mahasiswa untuk menampilkan ide-ide kreatif mereka dalam memanfaatkan teknologi terbaru. Expo ini diharapkan dapat menginspirasi peserta dan pengunjung untuk terus berinovasi di era digital. Silogy Expo 2024 menegaskan pentingnya inovasi teknologi di era digital, serta memberikan ruang bagi mahasiswa dan pelaku industri untuk saling berbagi ide dan solusi teknologi yang relevan dengan kebutuhan masa kini.",
      },
    ],
  },
  {
    id: 21,
    title:
      "Education Fair : Seminar Workshop Nasional 2024 – Inovasi Blockchain Dalam Revolusi Society 5.0",
    category: "Berita",
    date: "24 Oktober 2024",
    datetime: "2024-10-24",
    image: img("wp-17963/cover.webp"),
    excerpt: "Seminar Workshop Nasional – Education Fair 2024",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-17963/01.webp"), alt: "IMG_0032" },
          { src: img("wp-17963/02.webp"), alt: "IMG_6327" },
          { src: img("wp-17963/03.webp"), alt: "IMG_0042" },
          { src: img("wp-17963/04.webp"), alt: "IMG_0146" },
          { src: img("wp-17963/05.webp"), alt: "IMG_9982" },
          { src: img("wp-17963/06.webp"), alt: "IMG_6330" },
          { src: img("wp-17963/07.webp"), alt: "IMG_9522" },
          { src: img("wp-17963/08.webp"), alt: "IMG_9874" },
          { src: img("wp-17963/09.webp"), alt: "IMG_9532" },
          { src: img("wp-17963/10.webp"), alt: "Screenshot (189)" },
          { src: img("wp-17963/11.webp"), alt: "_MG_8951 (1)" },
          { src: img("wp-17963/12.webp"), alt: "DSC_0078" },
          { src: img("wp-17963/13.webp"), alt: "DSC_0099" },
          { src: img("wp-17963/14.webp"), alt: "IMG_0014" },
          { src: img("wp-17963/15.webp"), alt: "IMG_0173" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>Seminar Workshop Nasional – Education Fair 2024</strong>",
      },
      {
        type: "paragraph",
        text: "Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang kembali menghadirkan program tahunan yang dinantikan, yakni<b> <i>Education Fair 2024</i></b>. Salah satu acara unggulan dalam rangkaian kegiatan ini adalah Seminar Workshop Nasional, yang diselenggarakan pada Sabtu, 18 Mei 2024, di aula Husni Hamid, Pemda Karawang yang diikuti oleh 1500 peserta, baik secara daring maupun luring.",
      },
      {
        type: "paragraph",
        text: "Dengan tema “<i><b>Inovasi Blockchain dalam Revolusi Society 5.0</b></i>“, seminar ini mengeksplorasi bagaimana teknologi blockchain dapat memberikan dampak signifikan terhadap berbagai sektor industri, terutama dalam era transformasi digital yang pesat. Seminar ini dibuka untuk seluruh mahasiswa Indonesia serta masyarakat umum yang ingin memperdalam pengetahuan tentang blockchain, sekaligus memperkaya wawasan seputar <b>keamanan teknologi blockchain dalam bisnis digital</b>.",
      },
      {
        type: "paragraph",
        text: "Seminar ini menghadirkan dua pemateri ahli, yaitu Erikman Pardamean, yang merupakan Program Director dari ISACA Indonesia sekaligus Technology Partner di RSM Indonesia, dan Naufal Ahmad Fadillah, seorang pengembang perangkat lunak yang juga merupakan penggiat Web3. Selain diskusi mendalam, peserta juga mendapatkan kesempatan untuk mengikuti pelatihan mengenai blockchain berbasis smart contract pada platform Ethereum dengan Ganache, yang memberikan pemahaman praktis tentang implementasi teknologi ini di dunia nyata.",
      },
      {
        type: "paragraph",
        text: "Seminar ini diharapkan menjadi platform bagi mahasiswa dan masyarakat umum untuk memahami lebih dalam tentang potensi besar teknologi blockchain, sekaligus mengasah kemampuan mereka dalam memanfaatkan teknologi ini dalam kehidupan sehari-hari maupun masa depan.",
      },
    ],
  },
  {
    id: 22,
    title: "REVOIST 3.0 : “Taking Responsibility for the Great Opportunity”",
    category: "Berita",
    date: "16 Desember 2023",
    datetime: "2023-12-16",
    image: img("wp-17223/cover.webp"),
    excerpt:
      "Dies Natalis HIMSIKA atau REVOIST3.0 adalah program kerja yang memperingati hari jadi HIMSIKA yang ke-3. Ini merupakan suatu tolak ukur bagi himpunan dalam menjalani 3 tahun kepengurusan, maka dengan itu harapan…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-17223/01.webp"), alt: "IMG_6182" },
          { src: img("wp-17223/02.webp"), alt: "IMG_6160" },
          { src: img("wp-17223/03.webp"), alt: "IMG_6136" },
          { src: img("wp-17223/04.webp"), alt: "DSCF1112" },
          { src: img("wp-17223/05.webp"), alt: "DSC_0345" },
          { src: img("wp-17223/06.webp"), alt: "_MG_0403" },
          { src: img("wp-17223/07.webp"), alt: "_MG_0381 (1)" },
          { src: img("wp-17223/08.webp"), alt: "_MG_0096" },
          { src: img("wp-17223/09.webp"), alt: "Salinan _MG_0500" },
          { src: img("wp-17223/10.webp"), alt: "Salinan _MG_0501" },
          { src: img("wp-17223/11.webp"), alt: "Salinan DSC_0067" },
          { src: img("wp-17223/12.webp"), alt: "Salinan DSCF1119" },
          { src: img("wp-17223/13.webp"), alt: "Salinan DSCF1352" },
          { src: img("wp-17223/14.webp"), alt: "IMG_9398" },
          { src: img("wp-17223/15.webp"), alt: "Salinan IMG_3682" },
        ],
      },
      {
        type: "paragraph",
        text: "Dies Natalis HIMSIKA atau REVOIST3.0 adalah program kerja yang memperingati hari jadi HIMSIKA yang ke-3. Ini merupakan suatu tolak ukur bagi himpunan dalam menjalani 3 tahun kepengurusan, maka dengan itu harapan kedepannya himsika menjadi lebih berkembang dan menjadi organisasi terdepan dalam mewujudkan visi misi program studi Sistem Informasi UNSIKA",
      },
      {
        type: "paragraph",
        text: "REVOIST3.0 berlangsung dengan nuansa Nusantara demi mempertahankan kebudayaan bangsa di era teknologi ini. Dengan berbagai rangkaian seperti penampilan kelas, pagelaran budaya, hingga perform guest star. Diharapkan bisa menjadi sebuah momentum bagi mahasiswa Sistem Informasi dalam menjalin kekeluargaan antara anggota dan pengurus HIMSIKA",
      },
      {
        type: "gallery",
        images: [
          { src: img("wp-17223/16.webp"), alt: "DSC_9208" },
          { src: img("wp-17223/17.webp"), alt: "IMG_0265" },
          { src: img("wp-17223/18.webp"), alt: "IMG_0330" },
          { src: img("wp-17223/19.webp"), alt: "IMG_0222" },
          { src: img("wp-17223/20.webp"), alt: "IMG_0270" },
          { src: img("wp-17223/21.webp"), alt: "IMG_0215" },
          { src: img("wp-17223/22.webp"), alt: "IMG_0637" },
          { src: img("wp-17223/23.webp"), alt: "IMG_0305" },
          { src: img("wp-17223/24.webp"), alt: "DSC_9304" },
          { src: img("wp-17223/25.webp"), alt: "DSC_9238" },
          { src: img("wp-17223/26.webp"), alt: "DSC_9233" },
          { src: img("wp-17223/27.webp"), alt: "IMG_0486" },
          { src: img("wp-17223/28.webp"), alt: "IMG_0119" },
          { src: img("wp-17223/29.webp"), alt: "IMG_0179" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>Silogy Expo – Education Fair 2024</strong>",
      },
      {
        type: "paragraph",
        text: "Silogy Expo, salah satu acara besar dalam rangkaian Education Fair 2024, diselenggarakan oleh Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang. Acara ini berlangsung pada Sabtu, 10 Agustus 2024, di Techno Mart, Karawang, dan juga tersedia secara daring melalui Zoom Meeting yang keduanya diikuti oleh 550 orang. Expo ini menampilkan beragam pameran inovatif karya mahasiswa sistem informasi Universitas Singaperbangsa Karawang, sekaligus menjadi ajang berbagi ide serta inspirasi di bidang teknologi informasi.",
      },
      {
        type: "paragraph",
        text: "Silogy Expo, singkatan dari Sistem Informasi Technology Festival and Expo, mencakup beberapa lomba seperti Web Development, UI/UX, dan Desain Grafis. Selain kompetisi, terdapat Talkshow yang mengangkat tema “AI Everywhere: How Artificial Intelligence Changing Our World” dengan tujuan memberikan wawasan mendalam mengenai penerapan kecerdasan buatan (AI) di berbagai sektor industri. Dua pembicara utama dalam Talkshow ini adalah Nina Sulistiyowati, S.T., M.Kom., dan E. Haodudin Nurkifli, S.T., M.Cs., Ph.D., yang keduanya merupakan dosen dari Fakultas Ilmu Komputer (FASILKOM) Universitas Singaperbangsa Karawang.",
      },
      {
        type: "paragraph",
        text: "Sebelum acara puncak pada 10 Agustus, rangkaian kompetisi Silogy Expo telah dimulai perlombaan “Silogy Expo National Competition 2024” sejak 29 Mei hingga 27 Juli 2024. Perlombaan ini berlangsung secara daring dan melibatkan mahasiswa dari berbagai daerah di Indonesia yang berkompetisi dalam tiga kategori utama: UI/UX, Web Development, dan Desain Grafis. Berikut adalah para tim dan individu yang berhasil meraih prestasi gemilang dalam setiap kategori:",
      },
      {
        type: "paragraph",
        text: "Pemenang Lomba Silogy Expo National Competition 2024:",
      },
      { type: "list", ordered: true, items: ["Kategori UI/UX:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "🥇 Juara Pertama: Tim Phoenix Stars",
          "🥈 Juara Kedua: Tim UI Squad",
          "🥉 Juara Ketiga: Tim Tam Girlies",
          "🎖️ Harapan Pertama: Tim Yeartica",
          "🎖️ Harapan Kedua: Tim Powerpuff Boys",
        ],
      },
      { type: "list", ordered: true, items: ["Kategori Web Development:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "🥇 Juara Pertama: Tim Silent Code",
          "🥈 Juara Kedua: Tim Mathlearns",
          "🥉 Juara Ketiga: Angga Sukha Pratama",
        ],
      },
      { type: "list", ordered: true, items: ["Kategori Desain Grafis:"] },
      {
        type: "list",
        ordered: false,
        items: [
          "🥇 Juara Pertama: Tim Three Musketeers",
          "🥈 Juara Kedua: Tim Jurnalistik7",
          "🥉 Juara Ketiga: Nabilah Kultsum",
          "🎖️ Harapan Pertama: Andi Marwah Ramadhani",
        ],
      },
      {
        type: "paragraph",
        text: "Pada acara puncak Silogy Expo, selain Talkshow, juga diumumkan pemenang karya pameran terbaik yang telah dihasilkan oleh mahasiswa Sistem Informasi. Pameran ini menampilkan inovasi dalam bidang e-commerce, aplikasi berbasis Augmented Reality, serta berbagai platform teknologi lainnya.",
      },
      {
        type: "paragraph",
        text: "Pemenang Karya Pameran Terbaik Silogy Expo 2024:",
      },
      {
        type: "list",
        ordered: false,
        items: [
          "Karya Terbaik 1: Fiza Group – PAKE.IN (Platform Fashion E-Commerce berbasis Augmented Reality dan fitur yang berorientasi pada pengguna)",
          "Karya Terbaik 2: Tim Farchar – TernakIn (Platform jual beli daging online)",
          "Karya Terbaik 3: M. Rafi Ilmuna – Mengukir Jejak Digital: Etika dalam Bermedia Sosial (Poster ilmiah)",
        ],
      },
      {
        type: "paragraph",
        text: "Silogy Expo tidak hanya menjadi ajang kompetisi, tetapi juga sebagai tempat mahasiswa untuk menampilkan ide-ide kreatif mereka dalam memanfaatkan teknologi terbaru. Expo ini diharapkan dapat menginspirasi peserta dan pengunjung untuk terus berinovasi di era digital. Silogy Expo 2024 menegaskan pentingnya inovasi teknologi di era digital, serta memberikan ruang bagi mahasiswa dan pelaku industri untuk saling berbagi ide dan solusi teknologi yang relevan dengan kebutuhan masa kini.",
      },
    ],
  },
  {
    id: 23,
    title:
      "“ISGATH 2023 : Merajut Persaudaraan dan Berbagi Ilmu dalam Dunia Sistem Informasi di Unsika”",
    category: "Berita",
    date: "6 Desember 2023",
    datetime: "2023-12-06",
    image: img("wp-17190/cover.webp"),
    excerpt:
      "ISGATH (Information System Gatehering) adalah program kerja yang bertujuan untuk mempererat ikatan persaudaraan Mahasiswa Sistem Informasi khususnya Mahasiswa Sistem Informasi angkatan 2023 serta membagikan ilmu dan…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-17190/01.webp"), alt: "DSCF9933" },
          { src: img("wp-17190/02.webp"), alt: "DSCF9870" },
          { src: img("wp-17190/03.webp"), alt: "DSCF9863" },
          { src: img("wp-17190/04.webp"), alt: "DSCF9557" },
          { src: img("wp-17190/05.webp"), alt: "DSCF9559" },
          { src: img("wp-17190/06.webp"), alt: "DSCF9547" },
          { src: img("wp-17190/07.webp"), alt: "DSCF9425" },
          { src: img("wp-17190/08.webp"), alt: "DSCF9399" },
          { src: img("wp-17190/09.webp"), alt: "DSCF9661" },
          { src: img("wp-17190/10.webp"), alt: "DSCF9334" },
          { src: img("wp-17190/11.webp"), alt: "DSCF9279" },
          { src: img("wp-17190/12.webp"), alt: "DSCF9266" },
          { src: img("wp-17190/13.webp"), alt: "DSCF9174" },
        ],
      },
      {
        type: "paragraph",
        text: "ISGATH (Information System Gatehering) adalah program kerja yang bertujuan untuk mempererat ikatan persaudaraan Mahasiswa Sistem Informasi khususnya Mahasiswa Sistem Informasi angkatan 2023 serta membagikan ilmu dan pengalaman yang nantinya dapat dijadikan sumber pembelajaran dalam menempuh dunia perkuliahan di Prodi Sistem Informasi Unsika.",
      },
      {
        type: "paragraph",
        text: "Pada IS Gath 2023 ini terdapat dapat menjadi sarana atau forum Silaturahmi dan ikatan persaudaraan Mahasiswa Sistem Informasi. Membangun kader kader Sistem Informasi yang berintlektual. Juga berguna sebagai bahan pembelajaran atau pembekalan untuk mahasiswa sistem Informasi khususnya mahasiswa baru untuk memahami jurusannya.",
      },
    ],
  },
  {
    id: 24,
    title:
      "“Melangkah Bersama ke Tingkat Selanjutnya: Sukseskan Perjalanan Mahasiswa dengan LKMM Pra Dasar Himsika”",
    category: "Berita",
    date: "22 November 2023",
    datetime: "2023-11-22",
    image: img("wp-17095/cover.webp"),
    excerpt:
      "LKMM Pra Dasar (Latihan Keterampilan Manajemen Mahasiswa Pra-Dasar) adalah kegiatan pelatihan manajemen mahasiswa tingkat awal. Sebelum menuju ke tingkat selanjutnya para peserta kegiatan diharuskan mengikuti kegiatan…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-17095/01.webp"), alt: "DSC_0220" },
          { src: img("wp-17095/02.webp"), alt: "DSC_0554" },
          { src: img("wp-17095/03.webp"), alt: "DSC_0629" },
          { src: img("wp-17095/04.webp"), alt: "DSC_0630" },
          { src: img("wp-17095/05.webp"), alt: "DSCF8717" },
          { src: img("wp-17095/06.webp"), alt: "DSCF8831" },
          { src: img("wp-17095/07.webp"), alt: "DSCF8862" },
          { src: img("wp-17095/08.webp"), alt: "DSCF8872" },
          { src: img("wp-17095/09.webp"), alt: "IMG_9616" },
          { src: img("wp-17095/10.webp"), alt: "IMG_9747" },
          { src: img("wp-17095/11.webp"), alt: "IMG_9810" },
        ],
      },
      {
        type: "paragraph",
        text: "LKMM Pra Dasar (Latihan Keterampilan Manajemen Mahasiswa Pra-Dasar) adalah kegiatan pelatihan manajemen mahasiswa tingkat awal. Sebelum menuju ke tingkat selanjutnya para peserta kegiatan diharuskan mengikuti kegiatan LKMM Pra- Dasar terlebih dahulu. Kegiatan LKMM Pra-Dasar diselenggarakan oleh Himsika yang bertujuan untuk membekali mahasiswa dengan keterampilan menyelenggarakan kegiatan kemahasiswaan dengan perencanaan dan sistematika yang baik, dengan kurikulum minimal.",
      },
      {
        type: "paragraph",
        text: "Acara ini terdapat sharing session tentang pengenalan sistem informasi antara dosen dengan mahasiswa baru sistem informasi, kemudian diadakan penyampaian beberapa materi & sesi tanya jawab untuk materi yang disampaikan, acara ditutup dengan FGD membahas kritik konstruktif dalam proses pembelajaran, selama acara berlangsung juga diselingi dengan games dan ice breaking untuk meriahkan acara",
      },
    ],
  },
  {
    id: 25,
    title:
      "Education Fair : Worrkshop PBB 2023 – React Integration with External API’S",
    category: "Berita",
    date: "7 November 2023",
    datetime: "2023-11-07",
    image: img("wp-17014/cover.webp"),
    excerpt:
      "Workshop PBB atau Program Belajar Bareng adalah sebuah workshop yang dilakukan dalam sehari untuk melakukan pelatihan singkat dibidang pemrograman. Pada tahun 2023 ini, Workshop PBB mengangkat Tema “React Integration…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-17014/01.webp"), alt: "IMG_0373 (1)" },
          { src: img("wp-17014/02.webp"), alt: "IMG_0395 (1)" },
          { src: img("wp-17014/03.webp"), alt: "IMG_0421 (1)" },
          { src: img("wp-17014/04.webp"), alt: "IMG_0430 (1)" },
          { src: img("wp-17014/05.webp"), alt: "IMG_0480 (1)" },
          { src: img("wp-17014/06.webp"), alt: "IMG_0500" },
          { src: img("wp-17014/07.webp"), alt: "IMG_0533" },
          { src: img("wp-17014/08.webp"), alt: "IMG_0545" },
          { src: img("wp-17014/09.webp"), alt: "IMG_0593" },
        ],
      },
      {
        type: "paragraph",
        text: "Workshop PBB atau Program Belajar Bareng adalah sebuah workshop yang dilakukan dalam sehari untuk melakukan pelatihan singkat dibidang pemrograman. Pada tahun 2023 ini, Workshop PBB mengangkat Tema “React Integration with External API’S”.",
      },
      {
        type: "paragraph",
        text: "Pada tanggal 24 Juni 2023, kita melaksanakan rangkaian pertam dari Workshop PBB 2023 ini yaitu dengan materi “Infinite Learning”, setelah rangkaian pertama selesai kita masuk ke rangkaian kedua acara yaitu seminar dengan judul “Karir sebagai ReactJS Developer” yang dibawakan langsung oleh Kang Naufal Ahmad Fadilah. Setelah rangkaian pertama dan kedua selesai dilanjutkan dengan rangkaian inti dari Workshop PBB yaitu Workshop dengan tema “React integration with External API’S” yang dibawakan oleh Kang Irfan Maulana. Pada rangkaian workshop peserta melaksanakan coding bareng membuat sebuah website lyrics finder dengan ReactJS. Para peserta melakukan praktek coding selama kurang lebih 2 jam",
      },
    ],
  },
  {
    id: 26,
    title:
      "Education Fair : Silogy Expo 2023 – Become a Creative People in The Era of Digital Technology",
    category: "Berita",
    date: "27 Oktober 2023",
    datetime: "2023-10-27",
    image: img("wp-16997/cover.webp"),
    excerpt:
      "Silogy Expo merupakan kepanjangan dari Silogy Fest dan Expo , Acara ini merupakan rangkaian terakhir dan puncak dari Event Edufair 2023, pada Silogy Expo ini terdapat 3 rangkaian, yaitu Perlombaan setelah itu ada…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-16997/01.webp"), alt: "Salinan DSC_0184" },
          { src: img("wp-16997/02.webp"), alt: "Salinan DSC_0108" },
          { src: img("wp-16997/03.webp"), alt: "Salinan DSC_0105" },
          { src: img("wp-16997/04.webp"), alt: "Salinan DSC_0097" },
          { src: img("wp-16997/05.webp"), alt: "Salinan DSC_0090" },
          { src: img("wp-16997/06.webp"), alt: "DSCF8555" },
          { src: img("wp-16997/07.webp"), alt: "DSCF8553" },
          { src: img("wp-16997/08.webp"), alt: "DSC_0133" },
          { src: img("wp-16997/09.webp"), alt: "DSC_0078" },
          { src: img("wp-16997/10.webp"), alt: "DSC_0075" },
          { src: img("wp-16997/11.webp"), alt: "DSC_0074" },
          { src: img("wp-16997/12.webp"), alt: "DSC_0073" },
          { src: img("wp-16997/13.webp"), alt: "DSC_0072" },
        ],
      },
      {
        type: "paragraph",
        text: "Silogy Expo merupakan kepanjangan dari Silogy Fest dan Expo , Acara ini merupakan rangkaian terakhir dan puncak dari Event Edufair 2023, pada Silogy Expo ini terdapat 3 rangkaian, yaitu Perlombaan setelah itu ada talkshow dan juga Pameran Karya Anak Sistem Informasi Unsika, Tahun ini silogy Expo mengusung tema “Become a creative people in the era of digital technology”",
      },
      {
        type: "paragraph",
        text: "Untuk Perlombaan Acara berlangsung secara online full dari awal hingga akhir timeline pada hari Selasa 22 Agustus 2023, untuk talkshow dan pameran sendiri berlangsung secara offline di Mall Technomart Karawang Pada hari Minggu 27 Agustus 2023",
      },
    ],
  },
  {
    id: 27,
    title:
      "Education Fair : Webinar Nasional 2023 – Belajar Mengelola Konten Digital Sebagai Strategi Berbisnis di ecommerce",
    category: "Berita",
    date: "26 Juli 2023",
    datetime: "2023-07-26",
    image: img("wp-16365/cover.webp"),
    excerpt:
      "Webinar Nasional ini merupakan program kerja Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang dalam divisi edukasi, dengan tema “Belajar Mengelola Konten Digital Sebagai Strategi Berbisnis di…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-16365/01.webp"), alt: "WAITING BACGROUND" },
          { src: img("wp-16365/02.webp"), alt: "Screenshot (250)" },
          { src: img("wp-16365/03.webp"), alt: "Salinan Screenshot (233)" },
          { src: img("wp-16365/04.webp"), alt: "Screenshot (232)" },
          { src: img("wp-16365/05.webp"), alt: "Screenshot (218)" },
          { src: img("wp-16365/06.webp"), alt: "Salinan Screenshot (258)" },
          { src: img("wp-16365/07.webp"), alt: "Screenshot (223)" },
          { src: img("wp-16365/08.webp"), alt: "Screenshot (235)" },
          { src: img("wp-16365/09.webp"), alt: "Salinan Screenshot (219)" },
          { src: img("wp-16365/10.webp"), alt: "Salinan Screenshot (220)" },
          { src: img("wp-16365/11.webp"), alt: "Salinan Screenshot (245)" },
          { src: img("wp-16365/12.webp"), alt: "Screenshot (227)" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong>Webinar Nasional</strong> ini merupakan program kerja Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang dalam divisi edukasi, dengan tema “<strong>Belajar Mengelola Konten Digital Sebagai Strategi Berbisnis di ecommerce</strong>“. yang bertujuan untuk memperluas dasar pengetahuan dan pengalaman, meningkatkan pengetahuan dan mengembangkan skill peserta dalam berbisnis di era digital ini dengan membahas topik menarik mengenai teknologi, e-commerce dan strategi berbisnis yang menguntungkan dalam keadaan saat ini.",
      },
      {
        type: "paragraph",
        text: "Webinar nasional ini diselenggarakan pada tanggal 29 April 2023 melalui zoom meeting, dengan jumlah partisipan 250 lebih serta partisipan atau peserta dari berbagai daerah yang mengikuti webinar ini. Dalam webinar Nasional ini memiliki 2 materi, materi pertama yaitu membahas mengenai E-commerce dan materi kedua yaitu membahas mengenai tiktok shop sebagai media berbisnis dalam e-commerce. Selain pembahasan materi terdapat ice breaking untuk keseruan dan membuat peserta menjadi lebih semangat dan fokus lagi serta ada beberapa quiz yang bersangkutan dengan materi webinar nasional tersebut yang bertujuan untuk mengasah pengetahuan peserta yang sudah menerima pembahasan kedua materi tersebut.",
      },
    ],
  },
  {
    id: 28,
    title:
      "Mempererat Relasi dan Mengembangkan Keahlian Bersama di Information System Training Camp",
    category: "Berita",
    date: "4 Desember 2022",
    datetime: "2022-12-04",
    image: img("wp-2300/cover.webp"),
    excerpt:
      "Information System Training Camp atau ISTC merupakan salah satu program kerja yang diselenggarakan oleh Himsika. Program kerja ini ditujukan untuk mahasiswa baru Sistem Informasi Unsika yang bertujuan untuk mempererat…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-2300/01.webp"), alt: "IMG_3896" },
          { src: img("wp-2300/02.webp"), alt: "IMG_3900" },
          { src: img("wp-2300/03.webp"), alt: "IMG_1569" },
          { src: img("wp-2300/04.webp"), alt: "IMG_1576" },
          { src: img("wp-2300/05.webp"), alt: "IMG_1579" },
          { src: img("wp-2300/06.webp"), alt: "IMG_1583" },
          { src: img("wp-2300/07.webp"), alt: "IMG_1584" },
          { src: img("wp-2300/08.webp"), alt: "IMG_3845" },
          { src: img("wp-2300/09.webp"), alt: "IMG_3851" },
          { src: img("wp-2300/10.webp"), alt: "IMG_3854" },
          { src: img("wp-2300/11.webp"), alt: "IMG_3901" },
          { src: img("wp-2300/12.webp"), alt: "IMG_3904" },
          { src: img("wp-2300/13.webp"), alt: "IMG_3905" },
          { src: img("wp-2300/14.webp"), alt: "IMG_3906" },
          { src: img("wp-2300/15.webp"), alt: "IMG_3914" },
          { src: img("wp-2300/16.webp"), alt: "IMG_3916" },
          { src: img("wp-2300/17.webp"), alt: "IMG_3923" },
          { src: img("wp-2300/18.webp"), alt: "IMG_3924" },
          { src: img("wp-2300/19.webp"), alt: "IMG_3935" },
          { src: img("wp-2300/20.webp"), alt: "IMG_3938" },
          { src: img("wp-2300/21.webp"), alt: "IMG_3942" },
          { src: img("wp-2300/22.webp"), alt: "IMG_3943" },
          { src: img("wp-2300/23.webp"), alt: "IMG_3949" },
          { src: img("wp-2300/24.webp"), alt: "IMG_3957" },
          { src: img("wp-2300/25.webp"), alt: "IMG_3965" },
          { src: img("wp-2300/26.webp"), alt: "IMG_3967" },
          { src: img("wp-2300/27.webp"), alt: "IMG_3992" },
          { src: img("wp-2300/28.webp"), alt: "IMG_3997" },
          { src: img("wp-2300/29.webp"), alt: "IMG_4002" },
          { src: img("wp-2300/30.webp"), alt: "IMG_4011" },
          { src: img("wp-2300/31.webp"), alt: "IMG_4058" },
          { src: img("wp-2300/32.webp"), alt: "IMG_4059" },
          { src: img("wp-2300/33.webp"), alt: "IMG_4060" },
          { src: img("wp-2300/34.webp"), alt: "IMG_4088" },
          { src: img("wp-2300/35.webp"), alt: "IMG_4107" },
          { src: img("wp-2300/36.webp"), alt: "IMG_4135" },
          { src: img("wp-2300/37.webp"), alt: "IMG_4138" },
          { src: img("wp-2300/38.webp"), alt: "IMG_4140" },
          { src: img("wp-2300/39.webp"), alt: "IMG_4164" },
          { src: img("wp-2300/40.webp"), alt: "IMG_4167" },
          { src: img("wp-2300/41.webp"), alt: "IMG_4251" },
          { src: img("wp-2300/42.webp"), alt: "IMG_4281" },
          { src: img("wp-2300/43.webp"), alt: "IMG_4315" },
          { src: img("wp-2300/44.webp"), alt: "IMG_4323" },
          { src: img("wp-2300/45.webp"), alt: "IMG_4325" },
          { src: img("wp-2300/46.webp"), alt: "IMG_4329" },
          { src: img("wp-2300/47.webp"), alt: "IMG_4330" },
          { src: img("wp-2300/48.webp"), alt: "IMG_4338" },
          { src: img("wp-2300/49.webp"), alt: "IMG_4341" },
          { src: img("wp-2300/50.webp"), alt: "IMG_4363" },
        ],
      },
      {
        type: "paragraph",
        text: "Information System Training Camp atau ISTC merupakan salah satu program kerja yang diselenggarakan oleh Himsika. Program kerja ini ditujukan untuk mahasiswa baru Sistem Informasi Unsika yang bertujuan untuk mempererat rasa kekeluargaan dan kebersamaan sesama mahasiswa baru dan sekaligus memperkenalkan keahlian yang berada di didalam bidang Sistem Informasi dan juga meningkatkan jiwa para mahasiswa baru untuk menjadi seorang yang memiliki jiwa Mahasiswa.",
      },
      {
        type: "paragraph",
        text: "Mengangkat tema <i>“Bersatu Membangun Solidaritas, Bersama Meningkatkan Kreativitas”</i> kegiatan ini dilaksanakan pada tanggal 12 – 13 November 2022 yang bertempat di Agro Kartika, Karawang kegiatan Infotmation System Training Camp ini diikuti oleh 90 peserta yang merupakan mahasiswa baru dari jurusan Sistem Informasi Fasilkom UNSIKA.",
      },
      {
        type: "paragraph",
        text: "Dalam kegiatan ini para peserta bukan hanya mempererat relasi tapi juga diberikan beberapa materi dengan para pemateri yang memang ahli dibidangnya dengan harapan dapat menambah kreativitas para peserta nantinya. Materi yang diberikan diantaranya <i>“Analisa Produk Menggunakan SWOT & Membuat Bisnis Model Canvas”</i> yang disampaikan oleh teh Endah Sulistyo Ningrum yang merupakan mahasiswa UNSIKA, ada juga materi <i>“Pengenalan Sistem Informasi”</i> yang pematerinya merupakan salah satu dosen di Fasilkom UNSIKA yaitu ibu Nina Silistyowati S.T., M.Kom. yang terakhir yaitu materi <i>“Design &<br />Pembuatan Produk (print produk menggunakan 3D printer)”</i> yang disampaikan oleh Indi Jaka Nugraha. A. Md.<br /> Kegiatan yang selesai pada tanggal 13 November 2022 ini diharapkan menjadi awal mahasiswa baru untuk menjadi lebih berani mengambil keputusan untuk mengejar impian mereka semua.",
      },
    ],
  },
  {
    id: 29,
    title:
      "Hari Jadi Himsika ke-2 yang Meriah di Diesnatalis Himsika : Revoist 2.0",
    category: "Berita",
    date: "3 Desember 2022",
    datetime: "2022-12-03",
    image: img("wp-2277/cover.webp"),
    excerpt:
      "Telah sukses dilaksanakan acara untuk memperingati hari jadi Himsika yang ke-2 melalui acara Diesnatalis Himsika 2022 yang dilaksanakan bertempat di Aula Universitas Singaperbangsa Karawang pada hari Sabtu tanggal 05…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-2277/01.webp"), alt: "IMG_3694" },
          { src: img("wp-2277/02.webp"), alt: "Banner Diesnat" },
          { src: img("wp-2277/03.webp"), alt: "IMG_3696" },
          { src: img("wp-2277/04.webp"), alt: "IMG_3708" },
          { src: img("wp-2277/05.webp"), alt: "IMG_3481" },
          { src: img("wp-2277/06.webp"), alt: "IMG_3488" },
          { src: img("wp-2277/07.webp"), alt: "IMG_3501" },
          { src: img("wp-2277/08.webp"), alt: "IMG_3505" },
          { src: img("wp-2277/09.webp"), alt: "IMG_3506" },
          { src: img("wp-2277/10.webp"), alt: "IMG_3508" },
          { src: img("wp-2277/11.webp"), alt: "IMG_3512" },
          { src: img("wp-2277/12.webp"), alt: "IMG_3553" },
          { src: img("wp-2277/13.webp"), alt: "IMG_3558" },
          { src: img("wp-2277/14.webp"), alt: "IMG_3563" },
          { src: img("wp-2277/15.webp"), alt: "IMG_3568" },
          { src: img("wp-2277/16.webp"), alt: "IMG_3576" },
          { src: img("wp-2277/17.webp"), alt: "IMG_3586" },
          { src: img("wp-2277/18.webp"), alt: "IMG_3598" },
          { src: img("wp-2277/19.webp"), alt: "IMG_3600" },
          { src: img("wp-2277/20.webp"), alt: "IMG_3662" },
          { src: img("wp-2277/21.webp"), alt: "IMG_3689" },
        ],
      },
      {
        type: "paragraph",
        text: "Telah sukses dilaksanakan acara untuk memperingati hari jadi Himsika yang ke-2 melalui acara Diesnatalis Himsika 2022 yang dilaksanakan bertempat di Aula Universitas Singaperbangsa Karawang pada hari Sabtu tanggal 05 November 2022 mulai dari jam 13.00 sampai diakhiri dijam 22.00 dengan sangat meriah.",
      },
      {
        type: "paragraph",
        text: "Meriahnya acara ini tak luput dari para pengisi acara yang sangat luar biasa dalam melantunkan setiap lagunya. Mulai dari penampilan dari setiap kelas jurusan Sistem Informasi UNSIKA yaitu Kelas B SI 22 dengan membawakan lagu dari <i>Ardhito Pramono</i> yaitu <i>“I Just Couldn’t Save You Tonight”</i> lalu Kelas C SI 22 dengan membawakan lagu dari <i>Payung Teduh</i> yaitu <i>“Untuk Perempuan Yang Sedang Dalam Pelukan”</i> dan juga <i>“Akad”</i> ada juga penampilan bersama Kelas A&B SI 21 yang membawakan lagu <i>”Bagaimana Kalau Aku Tidak Baik-bauk Saja”</i> dari <i>Judika</i> dan SI 20 Kelas B&C dengan lagu <i>Sheila on 7</i> yang berjudul <i>“Aunugerah Terindah Yang Pernah ku Miliki”</i>, setelah penampilan setiap kelas yang luar biasa selesai kemeriahan tetap berlanjut dengan penampilan dari Paguyuban Rakyat Seni UNSIKA(Parasika) dengan tiga lagunya yang mereka nyanyikan salah satu diantaranya yaitu <i>“Kangen”</i> dari band <i>Dewa 19</i> lalu dilanjutkan dengan penampilan dari Fakustik dengan membawakan medley lagu yang satu diantaranya yaitu <i>“Usik”</i> dari <i>Feby Putri</i> dengan sangat atraktif dan juga Penampilan UKM Ekspresi dari Fakultas Pertanian UNSIKA dengan lima lagu yang dinyanyikan yang salah satunya yaitu <i>“Pelangi di Matamu” </i>dari band <i>Jamrud</i> yang membuat seluruh penonton terpukau, setelah penampilan yang begitu banyak antusias para penonton tak berakhir, penonton dibuat lebih antusias lagi dengan adanya penampilan dari Guest Star yaitu <i>Rieke Meilani</i> dan juga penampilan penutup dari band <i>Cowboyska</i> yang membawakan delapan lagu dengan lagu penututup <i>“Mawar Hitam”</i> dari <i>Tipe-x</i> yang membuat para penonton meriah.",
      },
      {
        type: "paragraph",
        text: "Dihadiri kurang lebih 180 penonton di Aula Universitas Singaperbangsa Karawang yang mengusung tema <i>“Breaking Boundaries Into Creative and Innovative Era” </i> Himsika ingin mengucapkan terimakasih untuk antusiasme dan semangat para penonton, juga Himsika berterimakasih untuk para pengisi acara terutama Guest Star yaitu Rieke Meilani dan Cowboyska yang membuat acara Diesnatalis Himsika yang ke-2 ini makin meriah, Tak lupa juga Himsika ingin berterimakasih untuk para sponsor yaitu Looke, Frisian Flag, dan Cicil yang telah mensponsori acara ini, dan juga para Media Partner kami yaitu For People, Himtika, Himtel, BEM Fikes, Permikomnas Wilayah Jabar, dan juga Permikomnas Pusat yang telah membantu kami menyebarkan informasi Diesnatalis Himsika ke-2.",
      },
      {
        type: "paragraph",
        text: "Selesainya acara Diesnatalis Himsika ke-2 menandakan bahwa penambahan tahun ini Himsika semakin berkembang baik secara organisasi maupun secara dampak yang di keluarkan kekhalayak ramai, Himsika sendiri berharap di hari jadi Himsika yang ke-2 ini Himsika bisa menjadi Himpunan Mahasiswa Jurusan yang tidak hanya maju didalam pemikiran kritis dalam akademik tapi juga dapat menjadi dampak baik untuk setiap golongan masyarakat secara luas",
      },
    ],
  },
  {
    id: 30,
    title:
      "Education Fair : IS EXPO 2022 Jadi Ajang Unjug Giginya Jurusan Sistem Informasi UNSIKA",
    category: "Berita",
    date: "22 Oktober 2022",
    datetime: "2022-10-22",
    image: img("wp-2219/cover.webp"),
    excerpt:
      "Berakhirnya rangkaian acara dari Education Fair ditandai dengan telah berlangsungnya acara IS EXPO 2022. Dengan tujuan menjadi pameran dari karya atau project yang diciptakan oleh Mahasiswa Program Studi Sistem…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-2219/01.webp"), alt: "IMG_2966" },
          { src: img("wp-2219/02.webp"), alt: "IS EXPO [6CC7931]" },
          { src: img("wp-2219/03.webp"), alt: "IMG_2973" },
          { src: img("wp-2219/04.webp"), alt: "IMG_2987" },
          { src: img("wp-2219/05.webp"), alt: "IMG_2992" },
          { src: img("wp-2219/06.webp"), alt: "IMG_3017" },
          { src: img("wp-2219/07.webp"), alt: "IMG_3023" },
          { src: img("wp-2219/08.webp"), alt: "IMG_3042" },
          { src: img("wp-2219/09.webp"), alt: "IMG_3048" },
          { src: img("wp-2219/10.webp"), alt: "IMG_3061" },
          { src: img("wp-2219/11.webp"), alt: "IMG_3063" },
          { src: img("wp-2219/12.webp"), alt: "IMG_3064" },
          { src: img("wp-2219/13.webp"), alt: "IMG_3065" },
          { src: img("wp-2219/14.webp"), alt: "IMG_3066" },
          { src: img("wp-2219/15.webp"), alt: "IMG_3078" },
          { src: img("wp-2219/16.webp"), alt: "IMG_3079" },
          { src: img("wp-2219/17.webp"), alt: "IMG_3080" },
          { src: img("wp-2219/18.webp"), alt: "IMG_3081" },
          { src: img("wp-2219/19.webp"), alt: "IMG_3095" },
          { src: img("wp-2219/20.webp"), alt: "IMG_3124" },
          { src: img("wp-2219/21.webp"), alt: "IMG_3126" },
          { src: img("wp-2219/22.webp"), alt: "IMG_2893" },
          { src: img("wp-2219/23.webp"), alt: "IMG_2909" },
          { src: img("wp-2219/24.webp"), alt: "IMG_2912" },
          { src: img("wp-2219/25.webp"), alt: "IMG_2945" },
        ],
      },
      {
        type: "paragraph",
        text: "Berakhirnya rangkaian acara dari Education Fair ditandai dengan telah berlangsungnya acara IS EXPO 2022. Dengan tujuan menjadi pameran dari karya atau project yang diciptakan oleh Mahasiswa Program Studi Sistem Informasi acara yang berlangsung pada tanggal 15 Oktober 2022 di TechnoMart Galuh Mas Karawang ini diikuti oleh 3 team yaitu Pluto Project, Ular Ningrat, dan juga Log Minerva dengan masing-masing team berisikan 3 orang anggota. Pameran yang dinilai oleh dua juri dari dosen Fakultas Ilmu Komputer UNSIKA yaitu Ibu Intan Purnamasari M.kom dan juga Bapak Kamal Prihandani M.kom ini dihadiri secara langsung oleh kurang lebih 25 orang pengunjung.",
      },
      {
        type: "paragraph",
        text: "Information System EXPO 2022 yang membawa tema “Gali Kreasi dalam Menciptakan Inovasi dibidang Teknologi dan Informasi” ditutup dengan pengumuman 3 karya terbaik yaitu Karya Terbaik 1 yang diraih oleh Ular Ningrat dengan memamerkan Data Visualization, Karya Terbaik 2 yang diraih oleh team Pluto Project dengan UI/UX Research and Dseign yaitu Car To Go “Easiest way to rent car “, dan teakhir ada Karya Terbaik 3 yang diraih oleh team Log Minerva dengan memamerkan perencanaan aplikasi Atma Pharma milik mereka.<br /> Selesainya acara Indormation System EXPO 2022 dengan sukses ini juga menjadi akhir dari rangkaian acara Education Fair 2022. Harapan para juri bahwa acara yang berlangsung seperti IS EXPO 2022 atau pun rangkaian acara Education Fair 2022 ini bisa jadi batu loncatan para mahasiswa Program Studi Sistem Informasi UNSIKA kedepannya dalam mengembangkan softskill maupunn hardskill mahasiswa, besar juga harapan Himsika selaku penyelenggara bahwa di tahun yang akan datang rangkaian acara Education Fair dapat diikuti dan dihadiri oleh banyak partisipan.<br />",
      },
    ],
  },
  {
    id: 31,
    title: "Pentingnya Berjaga Didunia Digital",
    category: "Berita",
    date: "8 Oktober 2022",
    datetime: "2022-10-08",
    image: img("wp-2184/cover.webp"),
    excerpt:
      "Akhir-akhir ini orang banyak yang membahas hacker yang bernama Bjorka yang melakukan peretasan kepada beberapa institusi negara untuk melihat data-data pribadi dari beberapa petinggi negara dan politisi dan juga…",
    content: [
      { type: "gallery", images: [{ src: img("wp-2184/01.webp"), alt: "" }] },
      {
        type: "paragraph",
        text: "Akhir-akhir ini orang banyak yang membahas hacker yang bernama Bjorka yang melakukan peretasan kepada beberapa institusi negara untuk melihat data-data pribadi dari beberapa petinggi negara dan politisi dan juga memperjual belikan data-data masayarakat Indonesia untuk disalah gunakan. Bjorka sendiri mengungkapkan bahwa alasan dia meretas instansi negara dan membocorkan data-data pribadi petinggi negara, politisi dan juga masyarakat Indonesia hanya untuk menunjukkan betapa mudahnya untuk masuk ke berbagai pintu, karena kebijakan yang pemerintah buat atas perlindungan data sangat buruk, dan juga hanya sebatas rasa pertemanannya terhadap seorang Indonesia di negaranya.",
      },
      {
        type: "paragraph",
        text: "“<em >I have a good indonesian friend in warsaw, and he told me a lot about how messed up indonesia is, i did this for him</em> (Saya punya teman orang indonesia yang baik di warsawa, dan dia bercerita banyak tentang betapa kacaunya indonesia. aku melakukan ini untuknya),” terang Bjorka melalui tweet yang dia lakukan pada Sabtu malam (10/9/2022).",
      },
      {
        type: "paragraph",
        text: "Atas kejadian ini dua instansi pemerintahan sempat saling lempar tanggung jawab yaitu antara KEMKOMINFO dan BSSN.",
      },
      {
        type: "paragraph",
        text: '“Ingin kami sampaikan, di bawah PP (Peraturan Pemerintah) 71 Tahun 2019, terhadap semua serangan siber, leading sector, dan domain penting tugas pokok dan fungsi, bukan (tanggung jawab) di Kominfo.” ujar Plate, Rabu (7/9/2022) dikutip dari <a href="https://www.tribunnews.com/nasional/2022/09/09/johnny-g-plate-soal-isu-kebocoran-data-kominfo-itu-regulator-bukan-cyber-security?page=2" ><i>Tribunnews.com</i></a>.',
      },
      {
        type: "paragraph",
        text: "“Kominfo hanya bisa bekerja di payung hukum yang tersedia dan aturan yang tersedia, tidak bisa bekerja melampaui kewenangan, apalagi menabrak tupoksi lembaga atau institusi lainnya,” jelas Plate.",
      },
      {
        type: "paragraph",
        text: 'Sementara itu Juru Bicara BSSN, Ariandi Putra mengatakan <a href="https://www.tribunnews.com/tag/keamanan-siber" >keamanan siber</a> merupakan tanggung jawab bersama bukan hanya tanggung jawab salah satu pihak.',
      },
      {
        type: "paragraph",
        text: '“Kami menegaskan bahwa <a href="https://www.tribunnews.com/tag/keamanan-siber" >keamanan siber</a> merupakan tanggung jawab bersama, untuk itu, BSSN memberikan dukungan teknis dan meminta seluruh PSE untuk memastikan keamanan Sistem Elektronik di lingkungan masing-masing sesuai dengan amanat Peraturan Pemerintah Nomor 71 Tahun 2019 tentang Penyelenggaraan Sistem dan Transaksi Elektronik yang menyatakan bahwa “Setiap Penyelenggara Sistem Elektronik harus menyelenggarakan Sistem Elektronik secara andal dan aman serta bertanggung jawab terhadap beroperasinya Sistem Elektronik sebagaimana mestinya,” kata Ariandi Putra , Sabtu (10/9/2022) dikutip dari <a href="https://www.tribunnews.com/nasional/2022/09/10/bssn-koordinasi-dengan-siber-polri-dan-sekretariat-negara-soal-dugaan-kebocoran-data" ><i>Tribunnews.com</i></a><i >.</i>',
      },
      {
        type: "paragraph",
        text: "<i> </i>Ditengah maraknya kasus kebocoran data ditengah-tengah masyarakat belakangan ini maka sebaiknya kita sebagai pengguna dunia digital atau yang sering berselancar di dunia digital bisa lebih pintar dalam mempergunakan atau membagikan data pribadi kita di dunia digital agar paling tidak kita bisa meminimalisir kebocoran data pribadi kita di dunia digital.",
      },
      {
        type: "paragraph",
        text: "Maka dari itu kali ini admin Himsika ingin membagikan beberapa tips untuk bisa tetap aman di dunia digital dengan beberapa hal berikut.",
      },
      {
        type: "paragraph",
        text: "<b>1. Buatlah password akun yang sulit ditebak</b>",
      },
      {
        type: "paragraph",
        text: '<b> </b>Beberapa pintu masuk pencurian data dan membuka akses data pribadi adalah menggunakan nama pengguna dan password atau kata sandi. Banyak dari kita yang membuat password semudah mungkin sehingga dapat ditebak orang lain. Biasanya, hal ini dilakukan karena khawatir akan lupa dengan password yang dibuatnya. Alasan paling banyak saat seseorang membuat password adalah memilih untuk membuat password yang sama dengan nama pengguna, tanggal lahir, nama anak, ataupun tanggal jadian dengan dirinya. Salah satu cara <a href="https://www.suara.com/tag/perlindungan-data-pribadi" >melindungi data pribadi</a> yang paling populer yaitu membuat password yang unik dengan kombinasi karakter, huruf, dan tanda baca, yang sulit ditebak oleh orang lain. Jika memang khawatir akan melupakan password tersebut kamu dapat mencatat password di tempat lain tanpa memberi keterangan bahwa itu adalah password. Jangan lupa juga untuk sering meng<a href="https://www.suara.com/tag/ganti-password" >ganti password</a> mu secara berkala.',
      },
      {
        type: "paragraph",
        text: "<b>2. Gunakan Verifikasi Dua Langkah (2FA)</b>",
      },
      {
        type: "paragraph",
        text: "Jika memang memungkinkan, pilih proteksi ganda terhadap informasi data pribadi yang Anda berikan. Verifikasi dua langkah atau Two-factor authentication (2FA) yang ditawarkan pihak aplikasi maupun PSTE merupakan salah satu cara melindungi data, anda bisa menggunakan cara verifikasi dua langkah dengan kode OTP melalui SMS, Aplikasi Authenticator, dan Email atau juga menggunakan verifikasi kode OTP dengan voice call yang saat ini beberapa aplikasi e-wallet atau e-comerce sediakan. Jangan lupa juga untuk terus menjaga kode OTP tersebut. Jangan pernah memberitahukan kode OTP kepada siapapun karena biasanya kode OTP diberikan secara personal. Sekalipun itu merupakan karyawan dari aplikasi yang bersangkutan, Anda dilarang keras untuk memberitahukan kode OTP yang Anda dapatkan.",
      },
      { type: "paragraph", text: "<b>3. Jauhi Tautan dan Iklan Phising</b>" },
      {
        type: "paragraph",
        text: "<b> </b>Kita pasti sudah pernah menjumpai informasi bohong yang dikirimkan orang lain ke grup-grup obrolan ataupun iklan yang berisi ajakan yang menggiurkan tapi sering kali dalam informasi atau iklan tersebut terdapat ajakan untuk klik tautan yang tercantum, seperti ajakan mengisi formulir untuk mendapatkan bantuan dari pemerintah, namun situs yang disertakan bukan milik pemerintah. Maka untuk menghindari kebocoran data pribadi, sebaiknya kamu berhati-hati untuk klik berbagai tautan yang belum dipastikan keamanannya. Waspadai tautan phising yang dapat mencuri data pribadi di dalam smartphone maupun perangkat komputer yang anda gunakan. Selalu periksa apakah tautan tersebut menuju ke website yang memiliki sistem keamanan yang terjamin dan website yang memang sudah terpercaya dan terverifikasi oleh perusahaan atau instansi pemerintah terkait.",
      },
      { type: "paragraph", text: "<b>4. Bersihkan Cookies Dengan Berkala</b>" },
      {
        type: "paragraph",
        text: "<b> </b>Cookies bukannya yang bahasa inggris dari kue ya, cookies sendiri dalam internet atau dunia computer merupakan file teks kecil yang disimpan di dalam divice anda. Cookies juga berisi sedikit informasi yang terkait dengan penjelajahan web dan device yang anda gunakan. Situs yang anda junjungi biasanya menggunakan cookies untuk membuatmu tetap masuk di situs tersebut. Di sisi yang lain, cookies memang mempurmudah aktivitas anda. Namun, cookies juga sebenarnya bisa melacak aktivitas device anda.",
      },
      {
        type: "paragraph",
        text: "Itulah tips yang bisa admin Himsika bagikan mengenai perlindungan data pribadi dalam dunia digital, memang terlihat sedikit sulit dilakukan oleh orang yang tidak terlalu mengenal dunia teknologi, namun hal tersebut penting untuk diingat dan dipelajari agar data pribadi anda tidak tersebar luas dan bahkan dipergunakan tanpa persetujuan anda dan tak semestinya. Tetaplah waspada di dunia digital walau instansi terkait mengatakan data pribadi anda aman, karena jika data-data pribadi anda sudah tersebar maka disitulah waktunya instansi terkait lempar-lemparan tanggung jawab.",
      },
    ],
  },
  {
    id: 32,
    title:
      "Menambah Prestasi dan Pengalaman Melalui Silogy Fest Competition 2022",
    category: "Berita",
    date: "23 September 2022",
    datetime: "2022-09-23",
    image: img("wp-2133/cover.webp"),
    excerpt:
      "Setelah acara talkshow pada tanggal 04 september 2022 telah dilaksanakan dengan baik dan meriah pada tanggal 17 september 2022 telah dilaksanakan putaran final dari Silogy Fest Competition 2022 dengan adanya 3 bidang…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-2133/01.webp"), alt: "Silogy Fest Competition 2022" },
          { src: img("wp-2133/02.webp"), alt: "Penilaian Karya Tulis Ilmiah" },
          {
            src: img("wp-2133/03.webp"),
            alt: "Penilaian Software Development",
          },
          { src: img("wp-2133/04.webp"), alt: "Penilaian UI-UX" },
        ],
      },
      {
        type: "paragraph",
        text: "Setelah acara talkshow pada tanggal 04 september 2022 telah dilaksanakan dengan baik dan meriah pada tanggal 17 september 2022 telah dilaksanakan putaran final dari Silogy Fest Competition 2022 dengan adanya 3 bidang yang dilombakan dalam ranah Teknologi Informasi yaitu Lomba UI/UX, Lomba Karya Tulis Ilmiah, dan juga yang tak kalah menarik yaitu Lomba Sofware Development yang mana lomba-lomba tersebut terbuka untuk seluruh kalangan masyarakat terutama untuk siswa dan mahasiswa secara gratis untuk seluruh Indonesia.<o:p></o:p>",
      },
      {
        type: "paragraph",
        text: "Lomba yang dimulai pada tanggal 06 september 2022 ini diikuti 65 pendaftar dari bidang Lomba Karya Tulis Ilmiah lalu 5 tim untuk bidang Lomba Software Development dan juga 12 tim untuk bidang Lomba UI/UX, di 4 hari pertama sampai dengan 09 september 2022 dilakukan babak penyisihan lalu pada tanggal 11september 2022 diumumkan para finalis dari masing-masing bidang lomba yang terdiri dari 5 peserta dari bidang Lomba Karya Tulis Ilmiah, lalu 4 team dari bidang Lomba UI/UX, dan juga 3 team dari bidang Lomba Software Development yang lolos ke babak final.<o:p></o:p>",
      },
      {
        type: "paragraph",
        text: "Dibabak final pada tanggal 17 september 20022, masing-masing peserta di masing-masing bidang lomba dituntut untuk mempresentasikan tentang apa yang mereka buat yang disaat itu juga akan di dinilai oleh para juri yang kompeten dan ahli dibidangnya yaitu dosen Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang yaitu Ibu Betha Nurina Sari, M.Kom. dan juga Ibu Hannie, S.Kom., MMSI. yang menilai pada bidang Lomba Karya Tulis Ilmiah, lalu ada juga Puput Silva dan Rizal Pahlevi pada bidang Lomba UI/UX dan juga Bapak Kamal Prihandani, M.Kom. dan Ibu Intan Purnamasari, M.kom. yang menilai di bidang Lomba Software Development.<o:p></o:p>",
      },
      {
        type: "paragraph",
        text: "Dari penilaian yang sudah dilakukan oleh para juri maka pada tanggal 20 september 2022 diumumkan para pemenang dari masing-masing bidang lomba yaitu pada bidang Lomba Karya Tulis Ilmiah adalah juara pertama diraih oleh Kiki Sofiyani dari Universitas Sultan Ageng Tirtayasa dengan tema Karya Tulis Ilmiah yaitu “<i>InForesti</i>”, lalu juara kedua diraih Muhammad Ilham El Hakim dari Politeknik Negeri Malang dengan tema yang di tulis “<i>Pemanfaatan Sinyal EEG Sebagai Sistem Keamanan Biometrik Tingkat Tinggi Dalam Upaya Untuk Mengamankan Data”</i> lalu juara ketiga diraih oleh Novi Anthika Suci Nurhidayah dari Universitas Singaperbangsa Karawang dengan tema yang dibawa <i>“Milenial Bisnis Kost”</i>, lalu pada bidang Lomba UI/UX juara pertama diraih oleh Notarie Team dari kalangan umum dengan membawa UI/UX dari aplikasi mereka yaitu Notarie, di juara kedua diraih oleh SPR Team dari Institut Teknologi Telkom Purwokerto dengan UI/UX yang dibawa dari aplikasi mereka yaitu Usahain, lalu ada CheatBreaker Team dari Calvin Institute of Technology yang membawa UI/UX dari JOUDU EDUCATION yang meraih juara ketiga, dan pada bidang Lomba Software Development juara satu diraih oleh Pokok Ikut Team dari Politeknik Negerei Malang dengan software yang didevelop yaitu Chilip, dan juara kedua diraih oleh Surban Team yang mewakili Politeknik Elektronika Negeri Surabaya dengan Sampah Aja! yang menjadi software yang didevelop.<o:p></o:p>",
      },
      {
        type: "paragraph",
        text: "Pengumuman para pemenang pada masing-masing bidang lomba tersebut jadi akhir dari acara Silogy Fest 2022, namun akhir dari acara Silogy Fest 2022 yang membawa tema <i>“Antara Kita, dan Skill” </i>ini bukan akhir dari rangkaian acara Education Fair 2022, karena pada 22 Oktober merupakan rangkaian akhir dari acara multievent Education Fair 2022 yang mana pada tanggal tersebut akan dilaksanakan IS Expo yang merupakan Expo-nya Mahasiswa Sistem Informasi yang dimana membuka wadah untuk mahasiswa Sistem Informasi untuk memamerkan karya-karya yang telah dibuat semasa perkuliahan di Jurusan Sistem Informasi. Maka dari itu persiapkan diri kalian dan berbagai karya yang sudah kalian buat dengan matang untuk dapat diperlihatkan kepada khalayak banyak.",
      },
    ],
  },
  {
    id: 33,
    title: "Talkshow Jadi Awal Rangkaian Silogy Fest",
    category: "Berita",
    date: "4 September 2022",
    datetime: "2022-09-04",
    image: img("wp-2106/cover.webp"),
    excerpt:
      "Pada tanggal 04 September 2022 telah dilaksanakannya acara Talkshow dengan tema “Start To Leveling Up Creativity For Build Your Own CV and LinkedIn” menjadi awal rangkaian acara dari Silogy Fest yang membawa tema…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-2106/01.webp"), alt: "Silogy Fest" },
          { src: img("wp-2106/02.webp"), alt: "IMG_2184" },
          { src: img("wp-2106/03.webp"), alt: "IMG_2203" },
          { src: img("wp-2106/04.webp"), alt: "IMG_2185" },
          { src: img("wp-2106/05.webp"), alt: "IMG_2186" },
          { src: img("wp-2106/06.webp"), alt: "IMG_2196" },
          { src: img("wp-2106/07.webp"), alt: "IMG_2183" },
          { src: img("wp-2106/08.webp"), alt: "IMG_2210" },
          { src: img("wp-2106/09.webp"), alt: "IMG_2218" },
          { src: img("wp-2106/10.webp"), alt: "IMG_2229" },
          { src: img("wp-2106/11.webp"), alt: "IMG_2192" },
          { src: img("wp-2106/12.webp"), alt: "IMG_2236" },
          { src: img("wp-2106/13.webp"), alt: "IMG_2172" },
          { src: img("wp-2106/14.webp"), alt: "IMG_2277" },
          { src: img("wp-2106/15.webp"), alt: "IMG_2265" },
          { src: img("wp-2106/16.webp"), alt: "IMG_2294" },
        ],
      },
      {
        type: "paragraph",
        text: "Pada tanggal 04 September 2022 telah dilaksanakannya acara Talkshow dengan tema <b>“Start </b><b>To Leveling Up Creativity For Build Your Own CV and LinkedIn”</b> menjadi awal rangkaian acara dari Silogy Fest yang membawa tema <b>“Antara Kita, dan Skill”</b> dimulai, dengan pendaftaran mengikuti acara yang dibuka secara gratis acara ini diikuti partisipan dari berbagai kalangan dengan acara yang bertempat di TechnoMart Galuh Mas Karawang dengan peserta yang hadir kurang lebih 30 orang partisipan dan juga melalui Zoom Meeting dengan partisipan kurang lebih 20 orang telah selesai dilaksanakan dengan baik dan meriah.",
      },
      {
        type: "paragraph",
        text: "Acara talkshow yang dipandu oleh Zalfa Ramadhan dan juga Clarissa Dwi Apriani sebagai pembawa acara ini diisi oleh 2 pembicara dari Dosen Fakultas Ilmu Komputer Universitas Singaperbangsa Karawang yang professional dan kompeten di bidanganya masing-masing yaitu ibu Intan Purnamasari, M.kom dan juga ibu Siska, M.kom yang membawakan 3 materi utama, Materi pertama membahas tentang Curriculum Vitae atau sering kita dengar CV pembahasan dimulai dari apa itu CV, jenis-jenis CV yang ada dan paling baru, tips menyusun CV yang baik, dan juga bagaimana para penerima kerja menilai CV yang kita buat, dilanjutkan materi kedua membahas tentang LinkedIn dengan isi materi seperti apa itu LinkedIn dan juga bagaimana menggunakan LinkedIn yang baik agar mendapatkan pekerjaan dengan mudah, sementara materi terakhir membahas tentang Interview mulai dari bagaimana bersikap saat ingin interview, hal-hal yang harus dipersiapkan saat interview serta juga Tips saat melakukan interview.",
      },
      {
        type: "paragraph",
        text: "Talkshow yang dibuka pada hari minggu jam 09.00 WIB itu ditutup pada jam 13.00 WIB dengan acara penutup bermain games tebak kata dari potongan gambar yang ada dan juga foto bersama panitia, pembawa acara dan juga para peserta talkshow baik yang hadir secara langsung ataupun melalui Zoom Meeting.",
      },
      {
        type: "paragraph",
        text: "Sesuai dengan apa yang sudah dikatakan oleh para pemateri diharapkan dengan berakhirnya acara Talkshow dengan tema <b>“Start to Leveling Up Creativity For Build Your Own CV and LinkedIn”</b> ini para peserta dapat paham dan mulai sadar akan pentingnya CV dan LinkedIn untuk keperluan karir mereka masing-masing dan besar juga harapan bahwa rangkaian awal acara Silogy Fest yang meriah ini akan memompa semangat para partisipan lomba SIolgy Fest untuk memberikan karya terbaiknya agar berprestasi di Silogy Fest ini.",
      },
    ],
  },
  {
    id: 34,
    title:
      "Launching Website Resmi Himpunan Mahasiswa Sistem Informasi Universitas Singaperbangsa Karawang",
    category: "Berita",
    date: "1 September 2022",
    datetime: "2022-09-01",
    image: img("wp-2021/cover.webp"),
    excerpt:
      "Setelah 2 tahun berdiri akhirnya secara resmi Himsika pada hari kamis tanggal 01 September 2022 melaunching Website yang telah dioptimalkan kembali yang dikerjakan selama lebih dari 4 bulan, dengan menggunakan beberapa…",
    content: [
      { type: "heading", text: "Kamis, 01 September 2022 – 10:00 WIB" },
      { type: "heading", text: "admin website Himsika" },
      {
        type: "paragraph",
        text: "Setelah 2 tahun berdiri akhirnya secara resmi Himsika pada hari kamis tanggal 01 September 2022 melaunching Website yang telah dioptimalkan kembali yang dikerjakan selama lebih dari 4 bulan, dengan menggunakan beberapa referensi bagus dan terpercaya dari beberapa universitas dan himpunan mahasiswa lain yang memiliki website juga baik itu didalam dan luar negeri, akhirnya website yang dioptimalkan kembali ini diluncurkan pada tanggal 01 September 2022.",
      },
      {
        type: "paragraph",
        text: "Dengan dioptimalkannya kembali website ini diharapkan banyak pula sisi positif yang dapat Himsika sampaikan kepada publik dan juga menjadi jendela informasi dari Himsika. Website ini juga nantinya akan menjadi salah satu ikon Himsika agar Himsika mudah diingat. Diharapkan juga website ini dapat mengoptimalkan media komunikasi dan koordinasi antara Himsika dengan himpunan mahasiswa lain ataupun masyarakat secara umum.",
      },
      {
        type: "paragraph",
        text: "Website yang kembali dioptimalkan ini juga merupakan hal yang sangat dinantikan, mengingat website Himsika yang lama sudah tidak sesuai lagi dengan keadaan saat ini dan juga sudah jarang dilakukan pemeliharaan. Banyak harapan juga bahwa website ini nantinya akan lebih interaktif yang dimaksud berisi informasi kerja sama dan juga informasi kegiatan yang telah Himpunan Mahasiswa Sistem Informasi Universitas Karawang lakukan dengan beberapa himpunan mahasiswa, instansi ataupun lembaga baik dalam maupun luar kampus.",
      },
    ],
  },
  {
    id: 35,
    title: "Workshop PBB",
    category: "Berita",
    date: "27 Juli 2022",
    datetime: "2022-07-27",
    image: img("wp-1789/cover.webp"),
    excerpt:
      "Workshop PBB  atau Program Belajar Bareng adalah sebuah workshop yang dilakukan dua hari berturut-turut untuk melakukan pelatihan singkat dibidang pemrograman Python dan UI/UX.",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-1789/01.webp"), alt: "Workshop PBB Edu Fair" },
          {
            src: img("wp-1789/02.webp"),
            alt: "Workshop PBB H-1 Kata Sambutan Ketupel",
          },
          { src: img("wp-1789/03.webp"), alt: "Pemateri 1 Workshop H-1" },
          {
            src: img("wp-1789/04.webp"),
            alt: "Workshop PBB Pemateri 1 Materi",
          },
          { src: img("wp-1789/05.webp"), alt: "Fotbar Workshop PBB H-1" },
          { src: img("wp-1789/06.webp"), alt: "Pemateri 2 Workshop PBB H-2" },
          {
            src: img("wp-1789/07.webp"),
            alt: "Workshop PBB Pemateri 2 Materi",
          },
          { src: img("wp-1789/08.webp"), alt: "Fotbar Workshop PBB H-2" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong> Workshop PBB </strong> atau Program Belajar Bareng adalah sebuah workshop yang dilakukan dua hari berturut-turut untuk melakukan pelatihan singkat dibidang pemrograman Python dan UI/UX.",
      },
      {
        type: "paragraph",
        text: "Event ini diadakan pada tanggal 13 & 14 Juli 2022 dengan tema “Go Beyond Your Digital Skill” di isi 2 pemateri yang berpengalaman yaitu Vembry Fiska yang memberikan materi pemrograman <strong>Python</strong> dengan materi <strong>Identify Python With OOP </strong>pada tanggal 13 Juli yang dilanjutkan dengan M. Rizal Vahlevi yang memberikan materi <strong>UI/UX</strong> dengan materi <strong>Start UI/UX Prototyping With Figma For Beginner </strong>pada tanggal 14 Juli yang dilaksanakan dari aplikasi Zoom Meeting.",
      },
    ],
  },
  {
    id: 36,
    title: "Webinar Marathon",
    category: "Berita",
    date: "27 Juli 2022",
    datetime: "2022-07-27",
    image: img("wp-768/cover.webp"),
    excerpt:
      "Webinar Marathon merupakan event yang mengadakan beberapa webinar dalam waktu yang berdekatan. Webinar tersebut terdiri dari webinar bisnis yaitu sebuah webinar yang ruang lingkup pembahasannya seputar bisnis dan…",
    content: [
      {
        type: "gallery",
        images: [
          { src: img("wp-768/01.webp"), alt: "Webinar Marathon1" },
          { src: img("wp-768/02.webp"), alt: "Webinar H-1 OC Dekan" },
          { src: img("wp-768/03.webp"), alt: "Webinar H-1 OC Kaprodi" },
          { src: img("wp-768/04.webp"), alt: "Webinar H-1 OC WakaHim" },
          { src: img("wp-768/05.webp"), alt: "Webinar H-1 OC Ketupel" },
          { src: img("wp-768/06.webp"), alt: "Webinar H-1 OC (Doa)" },
          { src: img("wp-768/07.webp"), alt: "Pemateri 1 Webinar H-1" },
          { src: img("wp-768/08.webp"), alt: "Webinar Pemateri 1 Materi" },
          { src: img("wp-768/09.webp"), alt: "Pemateri 2 Webinar H-1" },
          { src: img("wp-768/10.webp"), alt: "Webinar Pemateri 2 Materi" },
          { src: img("wp-768/11.webp"), alt: "Fotbar Webinar H-1" },
          { src: img("wp-768/12.webp"), alt: "Pemateri 3 Webinar H-2" },
          { src: img("wp-768/13.webp"), alt: "Webinar Pemateri 3 Materi" },
          { src: img("wp-768/14.webp"), alt: "Pemateri 4 Webinar H-2" },
          { src: img("wp-768/15.webp"), alt: "Webinar Pemateri 4 Materi" },
          { src: img("wp-768/16.webp"), alt: "Fotbar Webinar H-2" },
        ],
      },
      {
        type: "paragraph",
        text: "<strong> Webinar Marathon</strong> merupakan event yang mengadakan beberapa webinar dalam waktu yang berdekatan. Webinar tersebut terdiri dari webinar bisnis yaitu sebuah webinar yang ruang lingkup pembahasannya seputar bisnis dan teknologi selanjutnya ada webinar sehari bersama karya tulis yang berisikan tips dan trik dalam penulisan karya ilmiah juga membedah sebuah karya tulis maupun buku.",
      },
      {
        type: "paragraph",
        text: "Event ini diadakan pada tanggal 18 & 25 Juni 2022 dengan tema “Pelajari hari ini sampaikan untuk masa depan” di isi 4 pemateri yang berpengalaman yaitu Rizqi M. dan Citra Ayu W. yang masing-masing memberikan materi <b>Building Start Up</b> dan <b>Cara Menjual Website Pertamamu</b> pada tanggal 18 Juni yang dilanjutkan dengan Doddy P. dan Raharja P. Yang masing-masing mengisi materi <b>Cara Anak Muda Berinvestasi</b> dan <b>Tips and Trick Copywriting</b> pada tanggal 25 Juni yang dilaksanakan dari aplikasi Zoom Meeting.",
      },
    ],
  },
];

export default artikelData;
