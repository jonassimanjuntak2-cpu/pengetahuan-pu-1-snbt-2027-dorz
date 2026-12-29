import { Question, StimulusGroup } from '../types/exam';

export const PDF_SOURCE_METADATA = {
  provider: 'PROSUS INTEN — Try Out ke-11',
  subject: 'Pengetahuan dan Pemahaman Umum',
  totalQuestions: 20,
  totalGroups: 5,
  recommendedMinutes: 15,
  recommendedSeconds: 15 * 60,
  pageRange: 'Halaman 11–15 dari 46 halaman',
};

export const STIMULUS_GROUPS: StimulusGroup[] = [
  {
    id: 'teks-1',
    order: 1,
    title: 'Teks 1',
    subtitle: 'Soal 01–05 · Konservasi Lutung Jawa',
    kind: 'passage',
    questionNumbers: [1, 2, 3, 4, 5],
    paragraphs: [
      {
        id: 't1-p1',
        sentences: [
          {
            number: 1,
            segments: [
              { text: 'Lutung jawa yang bernama Latin ' },
              { text: 'Trachypithecus auratus', italic: true, lang: 'en-US' },
              { text: ' merupakan salah satu satwa yang dilindungi.' },
            ],
          },
          {
            number: 2,
            segments: [
              { text: 'Berdasarkan IUCN (Uni Internasional untuk Konservasi Alam), lutung jawa termasuk dalam status ' },
              { text: 'vulnerable', italic: true, lang: 'en-US' },
              { text: ' ‘terancam punah’.' },
            ],
          },
          {
            number: 3,
            segments: [
              { text: 'Juga terdaftar pada ' },
              { text: 'Appendix II', italic: true, lang: 'en-US' },
              { text: ' yang berarti ‘tidak boleh diperdagangkan’, seperti yang terdaftar dalam CITES (' },
              {
                text: 'Convention on International Trade in Endangered Species of Wild Fauna and Flora',
                lang: 'en-US',
              },
              { text: ').' },
            ],
          },
          {
            number: 4,
            segments: [
              {
                text: 'CITES sendiri merupakan sebuah perjanjian internasional antarnegara yang bertujuan untuk melindungi tumbuhan dan satwa liar terhadap perdagangan internasional.',
              },
            ],
          },
          {
            number: 5,
            segments: [{ text: 'Hal tersebut karena populasi lutung jawa sudah sedikit.' }],
          },
          {
            number: 6,
            segments: [
              {
                text: 'Penurunan populasi lutung jawa disebabkan oleh penurunan kualitas dan kuantitas habitat, meningkatnya perburuan liar, alih fungsi lahan, dan satwa liar yang didagangkan.',
              },
            ],
          },
          {
            number: 7,
            segments: [{ text: 'Lutung jawa merupakan hewan pemakan daun, buah-buahan, dan biji-bijian.' }],
          },
          {
            number: 8,
            segments: [
              {
                text: 'Lutung jawa tinggal di hutan bakau, hutan dataran rendah, hutan dataran tinggi, hutan primer, hutan sekunder, dan hutan tanaman dan perkebunan.',
              },
            ],
          },
        ],
      },
    ],
    sourceAttribution: 'Diadaptasi dengan beberapa pengubahan dari https://www.neliti.com',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 01 s.d. 05, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
  },
  {
    id: 'teks-2',
    order: 2,
    title: 'Teks 2',
    subtitle: 'Soal 06–10 · Bahasa Ibu dan Bahasa Daerah',
    kind: 'passage',
    questionNumbers: [6, 7, 8, 9, 10],
    paragraphs: [
      {
        id: 't2-p1',
        sentences: [
          {
            number: 1,
            segments: [
              {
                text: 'Tanpa perdebatan panjang, pada 17 November 1999 dan didukung 188 negara, PBB menetapkan 21 Februari sebagai Hari Bahasa Ibu Internasional.',
              },
            ],
          },
          {
            number: 2,
            segments: [
              {
                text: 'Tanggal ini merujuk pada peristiwa kerusuhan di Universitas Dhaka yang menuntut pengakuan bahasa Bengali sebagai bahasa ibu suku Bengal.',
              },
            ],
          },
          {
            number: 3,
            segments: [{ text: 'Inilah yang akhirnya menjadi faktor tidak langsung berdirinya Bangladesh.' }],
          },
        ],
      },
      {
        id: 't2-p2',
        sentences: [
          {
            number: 4,
            segments: [
              {
                text: 'Indonesia sendiri memiliki bahasa daerah terbanyak kedua di dunia setelah Papua Nugini.',
              },
            ],
          },
          {
            number: 5,
            segments: [{ text: 'Bahasa daerah itu sekaligus menjadi bahasa ibu masyarakat kita.' }],
          },
          {
            number: 6,
            segments: [{ text: 'Walaupun secara konsep, bahasa ibu tidak sama dengan bahasa daerah.' }],
          },
          {
            number: 7,
            segments: [
              {
                text: 'Bahasa ibu lebih merujuk bahasa yang pertama kali diperoleh seseorang saat dibesarkan dan berinteraksi dengan bahasa itu di lingkungan keluarganya.',
              },
            ],
          },
          {
            number: 8,
            segments: [
              {
                text: 'Bahasa daerah lebih dinisbahkan pada bahasa yang digunakan kelompok masyarakat atau suku bangsa tertentu yang secara sosiologis terkoneksi.',
              },
            ],
          },
        ],
      },
    ],
    sourceAttribution: 'Diadaptasi dari https://www.republika.id/nasib-bahasa-ibu',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 06 s.d. 10, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
  },
  {
    id: 'teks-3',
    order: 3,
    title: 'Teks 3',
    subtitle: 'Soal 11–15 · Budaya Lisan dan Tulisan',
    kind: 'passage',
    questionNumbers: [11, 12, 13, 14, 15],
    paragraphs: [
      {
        id: 't3-p1',
        sentences: [
          {
            number: 1,
            segments: [
              {
                text: 'Bagaimana Anda dapat mengetahui berbagai peristiwa yang terjadi bertahun-tahun yang lalu atau ratusan tahun yang lampau?',
              },
            ],
          },
          {
            number: 2,
            segments: [{ text: 'Buku sejarah mungkin menjadi jawaban Anda' }],
          },
          {
            number: 3,
            segments: [
              {
                text: 'Tidak salah memang dikarenakan buku-buku sejarah banyak mengisahkan apa yang terjadi, jauh sebelum zaman informasi ini.',
              },
            ],
          },
          {
            number: 4,
            segments: [
              {
                text: 'Belum lagi, adanya perubahan yang mendasar tentang mesin cetak dan internet memungkinkan informasi masa lalu terekam dengan baik.',
              },
            ],
          },
          {
            number: 5,
            segments: [
              {
                text: 'Meski literatur saat ini bisa dikatakan komplet dan beragam, sejarah masa lalu umat manusia tidak seketika itu juga dihadirkan lewat buku-buku atau perangkat digital yang saat ini tersedia.',
              },
            ],
          },
          {
            number: 6,
            segments: [{ text: 'Sebab, budaya tulisan bukanlah budaya manusia tertua.' }],
          },
          {
            number: 7,
            segments: [{ text: 'Budaya lisan, sebaliknya, jauh lebih tua dari pada budaya tulisan.' }],
          },
          {
            number: 8,
            segments: [{ text: 'Kelompok-kelompok masyarakat tertentu, bahkan masih mempertahankan budaya lisan ini.' }],
          },
          {
            number: 9,
            segments: [
              { text: 'Sebelum era tulisan, pengalihan tradisi dari generasi ke generasi dilakukan secara lisan.' },
            ],
          },
          {
            number: 10,
            segments: [
              {
                text: 'Para leluhur akan bertutur kepada anak-cucunya, menyampaikan kisah-kisah moral, termasuk berbagai pengajaran.',
              },
            ],
          },
          {
            number: 11,
            segments: [{ text: 'Metode ini masih bisa ditemukan pada sejumlah suku bangsa.' }],
          },
        ],
      },
      {
        id: 't3-p2',
        sentences: [
          {
            number: 12,
            segments: [{ text: 'Hanya saja, metode lisan memiliki sejumlah kelemahan.' }],
          },
          {
            number: 13,
            segments: [
              {
                text: 'Kelemahan yang utama ialah tidak banyak orang yang bisa mengingat apa yang disampaikan pendulunya setepat yang dikemukakan kepadanya.',
              },
            ],
          },
          {
            number: 14,
            segments: [{ text: 'Sedikit banyak, tentu ada saja yang tidak tersampaikan.' }],
          },
          {
            number: 15,
            segments: [
              { text: 'Belum lagi kemungkinan untuk menambah ataupun menguranginya secara sadar cukup terbuka.' },
            ],
          },
        ],
      },
    ],
    sourceAttribution: 'Diadaptasi dari https://pelitaku.sabda.org',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 11 s.d. 15, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
  },
  {
    id: 'teks-4',
    order: 4,
    title: 'Teks 4',
    subtitle: 'Soal 16–19 · Sejarah dan Fungsi Sarung',
    kind: 'passage',
    questionNumbers: [16, 17, 18, 19],
    paragraphs: [
      {
        id: 't4-p1',
        sentences: [
          {
            number: 1,
            segments: [{ text: 'Kain sarung tidak hanya populer di Indonesia, tetapi juga di Asia Tenggara.' }],
          },
          {
            number: 2,
            segments: [
              {
                text: 'Sarung juga merupakan bagian kehidupan di Malaysia, Brunei Darussalam, Thailand, Singapura, dan Myanmar.',
              },
            ],
          },
          {
            number: 3,
            segments: [
              {
                text: 'Di Indonesia sarung diperkirakan muncul sejak abad ke-14 yang dibawa oleh pedagang Arab dan India.',
              },
            ],
          },
          {
            number: 4,
            segments: [
              { text: 'Berdasarkan catatan sejarah, sarung berasal dari Yaman yang terkenal dengan sebutan ' },
              { text: 'futah', italic: true },
              { text: '.' },
            ],
          },
          {
            number: 5,
            segments: [
              {
                text: 'Dalam memoar yang ditulis Pangeran Djajadiningrat dari Kesultanan Banten disebutkan bahwa masyarakat Jawa dalam keseharian masih memakai sarung, jas model Jawa, dan kain tutup kepala hingga sekitar 1902.',
              },
            ],
          },
        ],
      },
      {
        id: 't4-p2',
        sentences: [
          {
            number: 6,
            segments: [{ text: 'Sarung dibuat dari berbagai macam bahan, seperti katun, sutera, atau poliester.' }],
          },
          {
            number: 7,
            segments: [{ text: 'Umumnya, motif sarung berupa kotak-kotak atau garis melintang.' }],
          },
          {
            number: 8,
            segments: [
              { text: 'Selain untuk pakaian ibadah, sarung juga digunakan untuk selimut bahkan mengayun anak kecil.' },
            ],
          },
          {
            number: 9,
            segments: [
              {
                text: 'Pembuatan sarung [...] menggunakan alat tenun mesin dan alat tenun bukan mesin yang [...] oleh manusia.',
              },
            ],
          },
        ],
      },
    ],
    sourceAttribution: 'Diadaptasi dari https://www.regional.kompas.com/',
    instruction:
      'Bacalah tulisan di atas untuk menjawab soal 16 s.d. 19, kemudian jawablah soal-soal yang tersedia dengan memilih jawaban yang tepat di antara pilihan A, B, C, D, atau E.',
    instructionNote: 'Catatan naskah PDF asli: tertulis "16 s.d. 15" (salah cetak pada sumber PDF).',
  },
  {
    id: 'soal-20',
    order: 5,
    title: 'Stimulus Mandiri · Soal 20',
    subtitle: 'Soal 20 · Bahasa Hipotetis / Kode Bahasa',
    kind: 'code_puzzle',
    questionNumbers: [20],
    codeLines: [
      { code: '538', meaning: 'Belajar itu menyenangkan' },
      { code: '548', meaning: 'Belajar bahasa menyenangkan' },
      { code: '438', meaning: 'Bahasa itu menyenangkan' },
    ],
    instruction: 'Analisis pola angka dan makna pada kode di atas untuk menjawab soal nomor 20.',
  },
];

export const QUESTIONS: Question[] = [
  {
    number: 1,
    groupId: 'teks-1',
    type: 'mcq',
    topic: 'Kepaduan Kalimat',
    referencedSentences: [2, 3, 4, 5, 6],
    promptSegments: [
      { text: 'Dilihat dari gagasannya, kalimat yang tidak padu dalam teks tersebut terdapat pada …' },
    ],
    options: [
      { key: 'A', text: 'kalimat (2).' },
      { key: 'B', text: 'kalimat (3).' },
      { key: 'C', text: 'kalimat (4).' },
      { key: 'D', text: 'kalimat (5).' },
      { key: 'E', text: 'kalimat (6).' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctKey: 'C',
      correctLabel: 'kalimat (4).',
      formal:
        'Kepaduan (koherensi) paragraf menuntut setiap kalimat mendukung satu gagasan utama. Gagasan utama Teks 1 berfokus pada lutung jawa: status perlindungannya (kalimat 1–3), penyebab kelangkaannya (kalimat 5–6), jenis makanan (kalimat 7), dan habitatnya (kalimat 8). Kalimat (4) menyimpang dari fokus tersebut karena mendefinisikan organisasi/perjanjian CITES secara umum, bukan membahas lutung jawa. Lebih lanjut, frasa rujukan "Hal tersebut" pada kalimat (5) secara logis merujuk kembali ke status tidak boleh diperdagangkan/terancam punah pada kalimat (2)–(3), sehingga kalimat (4) jelas mengganggu alur gagasan.',
      fastTrick:
        'Cek kata rujukan di kalimat sesudahnya! Kalimat (5) berbunyi "Hal tersebut karena populasi lutung jawa sudah sedikit." Itu tidak nyambung dengan definisi CITES di kalimat (4), melainkan nyambung ke kalimat (3). Maka kalimat (4) adalah penyusup!',
      optionAnalysis: [
        {
          label: 'A. kalimat (2).',
          isCorrect: false,
          explanation: 'Padu — menjelaskan status vulnerable lutung jawa menurut IUCN.',
        },
        {
          label: 'B. kalimat (3).',
          isCorrect: false,
          explanation: 'Padu — menambahkan status perlindungan lutung jawa dalam Appendix II CITES.',
        },
        {
          label: 'C. kalimat (4).',
          isCorrect: true,
          explanation: 'Tidak padu — hanya mendefinisikan CITES secara umum dan memutus alur pembahasan lutung jawa ke kalimat (5).',
        },
        {
          label: 'D. kalimat (5).',
          isCorrect: false,
          explanation: 'Padu — menjelaskan alasan populasi lutung jawa dilindungi/dilarang diperdagangkan.',
        },
        {
          label: 'E. kalimat (6).',
          isCorrect: false,
          explanation: 'Padu — merinci penyebab penurunan populasi lutung jawa yang disinggung pada kalimat (5).',
        },
      ],
      coreConcept: 'Koherensi (kepaduan gagasan antar kalimat) dalam satu paragraf.',
    },
    irt: { a: 1.15, b: -0.2, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 2,
    groupId: 'teks-1',
    type: 'mcq',
    topic: 'Kesejajaran Bentuk (Paralelisme)',
    referencedSentences: [6],
    promptSegments: [
      { text: 'Kelompok kata ' },
      {
        text: 'penurunan kualitas dan kuantitas habitat, meningkatnya perburuan liar, alih fungsi lahan, dan satwa liar yang didagangkan',
        italic: true,
      },
      { text: ' pada kalimat (6) dapat disempurnakan menjadi ….' },
    ],
    options: [
      {
        key: 'A',
        text: 'penurunan kualitas dan kuantitas habitat, peningkatan perburuan liar, pengalihan fungsi lahan, dan satwa liar yang didagangkan',
      },
      {
        key: 'B',
        text: 'penurunan kualitas dan kuantitas habitat, meningkatnya perburuan liar, pengalihfungsian lahan, dan perdagangan satwa liar',
      },
      {
        key: 'C',
        text: 'penurunan kualitas dan kuantitas habitat, peningkatan perburuan liar, pengalihan fungsi lahan, dan perdagangan satwa liar',
      },
      {
        key: 'D',
        text: 'turunnya kualitas dan kuantitas habitat, naiknya perburuan liar, peralihan fungsi lahan, dan perdagangan satwa liar',
      },
      {
        key: 'E',
        text: 'penurunan kualitas dan kuantitas habitat, meningkatnya perburuan liar, alih fungsi lahan, dan satwa liar yang diperdagangkan',
      },
    ],
    correctAnswer: 'C',
    explanation: {
      correctKey: 'C',
      correctLabel:
        'penurunan kualitas dan kuantitas habitat, peningkatan perburuan liar, pengalihan fungsi lahan, dan perdagangan satwa liar',
      formal:
        'Prinsip kesejajaran (paralelisme) mengharuskan unsur-unsur dalam perincian yang setara memiliki bentuk gramatikal dan pola imbuhan yang sama. Pada kalimat asli, keempat unsur tidak sejajar: "penurunan" (nomina pe-an), "meningkatnya" (nominalisasi me- + -nya), "alih fungsi" (kata majemuk tanpa konfiks), dan "satwa liar yang didagangkan" (frasa nominal berpeluas klausa pasif). Bentuk paling sejajar dan baku adalah menggunakan nomina proses berkonfiks pe-an / per-an untuk seluruh unsur: penurunan, peningkatan, pengalihan, dan perdagangan.',
      fastTrick:
        'Cukup cek kata PERTAMA di tiap koma! Kita cari pola kembar: penurunan (pe-an) · peningkatan (pe-an) · pengalihan (pe-an) · perdagangan (per-an). Hanya opsi C yang keempat awalnya sejajar dengan imbuhan proses!',
      optionAnalysis: [
        {
          label: 'A',
          isCorrect: false,
          explanation: 'Unsur keempat ("satwa liar yang didagangkan") masih berupa klausa pasif, tidak sejajar dengan pe-an.',
        },
        {
          label: 'B',
          isCorrect: false,
          explanation: 'Unsur kedua masih memakai "meningkatnya", bukan "peningkatan".',
        },
        {
          label: 'C',
          isCorrect: true,
          explanation: 'Keempat unsur sejajar sempurna dalam bentuk nomina proses (penurunan, peningkatan, pengalihan, perdagangan).',
        },
        {
          label: 'D',
          isCorrect: false,
          explanation: 'Tidak sejajar: dua unsur memakai -nya (turunnya, naiknya) sementara dua unsur memakai per-an (peralihan, perdagangan); selain itu "naiknya" kurang tepat untuk perburuan liar.',
        },
        {
          label: 'E',
          isCorrect: false,
          explanation: 'Keempat unsur tetap tidak sejajar bentuknya (penurunan, meningkatnya, alih fungsi, satwa liar yang diperdagangkan).',
        },
      ],
      coreConcept: 'Paralelisme / kesejajaran morfologis dalam kalimat efektif.',
    },
    irt: { a: 1.25, b: -0.45, c: 0.2, difficultyLabel: 'Mudah' },
  },
  {
    number: 3,
    groupId: 'teks-1',
    type: 'mcq',
    topic: 'Ragam Bahasa Formal & Nonformal',
    referencedSentences: [2, 4, 5, 7, 8],
    promptSegments: [{ text: 'Kalimat nonformal dalam teks tersebut adalah kalimat ….' }],
    options: [
      { key: 'A', text: '(8)' },
      { key: 'B', text: '(7)' },
      { key: 'C', text: '(2)' },
      { key: 'D', text: '(5)' },
      { key: 'E', text: '(4)' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctKey: 'D',
      correctLabel: '(5)',
      formal:
        'Kalimat formal harus memenuhi kaidah kebakuan struktur sintaksis (minimal memiliki Subjek dan Predikat yang jelas) serta menggunakan pilihan kata (diksi) ragam baku. Kalimat (5) berbunyi "Hal tersebut karena populasi lutung jawa sudah sedikit." Kalimat ini tergolong nonformal karena: (1) tidak memiliki predikat verbal yang jelas di antara subjek "Hal tersebut" dan konjungsi "karena" (seharusnya "Hal tersebut terjadi karena..." atau "Hal tersebut disebabkan oleh..."); dan (2) menggunakan diksi percakapan sehari-hari "sudah sedikit" alih-alih ragam baku seperti "telah berkurang" atau "semakin menurun".',
      fastTrick:
        'Cari frasa khas obrolan lisan: "Hal tersebut karena ... sudah sedikit." Strukturnya kehilangan predikat setelah "Hal tersebut" dan terasa sangat santai seperti gaya bicara lisan!',
      optionAnalysis: [
        {
          label: 'A. (8)',
          isCorrect: false,
          explanation: 'Struktur S-P-K lengkap dan diksi baku. Terdapat kekurangan efisiensi konjungsi ("dan ... dan"), namun ragam bahasanya tetap formal.',
        },
        {
          label: 'B. (7)',
          isCorrect: false,
          explanation: 'Kalimat definisi formal dengan struktur S-P-Pel yang lengkap dan baku.',
        },
        {
          label: 'C. (2)',
          isCorrect: false,
          explanation: 'Menggunakan istilah ilmiah dan struktur K-S-P-Pel yang formal dan jelas.',
        },
        {
          label: 'D. (5)',
          isCorrect: true,
          explanation: 'Tidak memiliki predikat utama sebelum "karena" dan memakai ungkapan ragam lisan/nonformal "sudah sedikit".',
        },
        {
          label: 'E. (4)',
          isCorrect: false,
          explanation: 'Kalimat definisi lengkap dengan diksi resmi dan struktur S-P-Pel-K yang formal.',
        },
      ],
      coreConcept: 'Ciri kalimat baku/formal vs ragam lisan/nonformal (kelengkapan S-P & diksi).',
    },
    irt: { a: 1.05, b: 0.35, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 4,
    groupId: 'teks-1',
    type: 'mcq',
    topic: 'Hubungan Antar Kalimat',
    referencedSentences: [2, 3],
    promptSegments: [{ text: 'Kalimat (3) merupakan … kalimat (2).' }],
    options: [
      { key: 'A', text: 'perujukan' },
      { key: 'B', text: 'perbandingan' },
      { key: 'C', text: 'pertentangan' },
      { key: 'D', text: 'perluasan' },
      { key: 'E', text: 'penambahan' },
    ],
    correctAnswer: 'E',
    explanation: {
      correctKey: 'E',
      correctLabel: 'penambahan',
      formal:
        'Kalimat (2) menjelaskan status konservasi lutung jawa menurut IUCN (status vulnerable/terancam punah). Kalimat (3) diawali kata "Juga terdaftar pada Appendix II yang berarti ‘tidak boleh diperdagangkan’...". Kata "juga" merupakan penanda hubungan aditif atau penambahan informasi sejajar mengenai status perlindungan lutung jawa di lembaga internasional lainnya (CITES).',
      fastTrick:
        'Lihat kata pertama kalimat (3): "Juga". Kata "juga", "selain itu", "bahkan", dan "lagi pula" selalu jadi kode emas untuk hubungan PENAMBAHAN!',
      optionAnalysis: [
        {
          label: 'A. perujukan',
          isCorrect: false,
          explanation: 'Biasanya ditandai kata tunjuk seperti "hal itu", "tersebut", atau "demikian".',
        },
        {
          label: 'B. perbandingan',
          isCorrect: false,
          explanation: 'Biasanya membandingkan kesamaan/perbedaan dua hal (misal: "sebagaimana", "dibandingkan dengan").',
        },
        {
          label: 'C. pertentangan',
          isCorrect: false,
          explanation: 'Ditandai konjungsi seperti "namun", "akan tetapi", atau "sebaliknya".',
        },
        {
          label: 'D. perluasan',
          isCorrect: false,
          explanation: 'Perluasan memperinci satu ide dari kalimat sebelumnya; di sini kalimat (3) menambahkan status baru dari daftar/lembaga yang berbeda (CITES setelah IUCN).',
        },
        {
          label: 'E. penambahan',
          isCorrect: true,
          explanation: 'Kata "juga" secara tegas menambah informasi status perlindungan baru yang sejajar dengan informasi pada kalimat (2).',
        },
      ],
      coreConcept: 'Jenis hubungan makna antarkalimat (penanda kohesi aditif).',
    },
    irt: { a: 1.3, b: -0.75, c: 0.2, difficultyLabel: 'Mudah' },
  },
  {
    number: 5,
    groupId: 'teks-1',
    type: 'mcq',
    topic: 'Relasi Makna (Hipernim–Hiponim)',
    referencedSentences: [6, 8],
    promptSegments: [
      { text: 'Makna bertingkat dari ' },
      { text: 'hutan', italic: true },
      { text: ' dalam teks tersebut adalah ….' },
    ],
    options: [
      { key: 'A', text: 'habitat' },
      { key: 'B', text: 'perkebunan' },
      { key: 'C', text: 'dataran tinggi' },
      { key: 'D', text: 'lahan' },
      { key: 'E', text: 'dataran rendah' },
    ],
    correctAnswer: 'A',
    explanation: {
      correctKey: 'A',
      correctLabel: 'habitat',
      formal:
        'Makna bertingkat merujuk pada hubungan hierarki makna antara kata umum (hipernim) dan kata khusus (hiponim). Dalam konteks Teks 1, lutung jawa tinggal di berbagai jenis hutan (kalimat 8) dan mengalami penurunan kualitas serta kuantitas habitat (kalimat 6). Secara hierarkis, "habitat" adalah payung/hipernim dari berbagai ekosistem tempat tinggal makhluk hidup, termasuk hutan (bakau, primer, sekunder, dll.), rawa, atau padang rumput.',
      fastTrick:
        'Tes pakai kalimat "Hutan adalah salah satu jenis ...": Hutan adalah salah satu jenis HABITAT. Langsung pas dan sesuai dengan isi bacaan!',
      optionAnalysis: [
        {
          label: 'A. habitat',
          isCorrect: true,
          explanation: 'Hipernim (makna umum/lebih luas) yang membawahi hutan sebagai tempat tinggal satwa.',
        },
        {
          label: 'B. perkebunan',
          isCorrect: false,
          explanation: 'Bukan payung makna hutan; pada kalimat (8) posisinya sejajar/berbeda jenis kawasan dari hutan.',
        },
        {
          label: 'C. dataran tinggi',
          isCorrect: false,
          explanation: 'Merupakan keterangan ketinggian geografis, bukan hipernim atau hiponim dari hutan.',
        },
        {
          label: 'D. lahan',
          isCorrect: false,
          explanation: 'Bermakna tanah terbuka/garapan secara umum dan kurang tepat secara ekologis sebagai makna bertingkat khusus dari hutan pada teks.',
        },
        {
          label: 'E. dataran rendah',
          isCorrect: false,
          explanation: 'Merupakan jenis relief/ketinggian wilayah, bukan relasi hipernim-hiponim dari hutan.',
        },
      ],
      coreConcept: 'Hipernim dan hiponim (makna bertingkat / hierarki leksikal).',
    },
    irt: { a: 1.2, b: -0.1, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 6,
    groupId: 'teks-2',
    type: 'mcq',
    topic: 'Makna Konotatif / Tersirat',
    referencedSentences: [1, 2, 3, 4, 5],
    promptSegments: [
      { text: 'Kalimat yang mengandung makna lain dari yang tertulis adalah kalimat …' },
    ],
    options: [
      { key: 'A', text: 'kalimat (1).' },
      { key: 'B', text: 'kalimat (2).' },
      { key: 'C', text: 'kalimat (3).' },
      { key: 'D', text: 'kalimat (4).' },
      { key: 'E', text: 'kalimat (5).' },
    ],
    correctAnswer: 'A',
    explanation: {
      correctKey: 'A',
      correctLabel: 'kalimat (1).',
      formal:
        'Pertanyaan "mengandung makna lain dari yang tertulis" menanyakan adanya makna kias/konotatif/nonliteral dalam kalimat. Pada kalimat (1) terdapat ungkapan "Tanpa perdebatan panjang". Kata "panjang" tidak merujuk pada ukuran jarak/dimensi fisik benda (seperti tali sepanjang 2 meter), melainkan bermakna kias yaitu berlangsung lama, alot, atau berlarut-larut. Kalimat (2), (3), (4), dan (5) menyampaikan informasi historis dan faktual dengan makna lugas (istilah "bahasa ibu" pada kalimat 5 sudah digunakan sebagai istilah baku linguistik).',
      fastTrick:
        'Cari kata benda/sifat fisik yang dipakai untuk hal abstrak! "Perdebatan" itu bukan benda yang bisa diukur pakai penggaris, tapi disebut "panjang". Itulah makna lain (konotatif)!',
      optionAnalysis: [
        {
          label: 'A. kalimat (1).',
          isCorrect: true,
          explanation: 'Mengandung ungkapan konotatif "perdebatan panjang" (bermakna berlangsung lama/alot, bukan ukuran fisik).',
        },
        {
          label: 'B. kalimat (2).',
          isCorrect: false,
          explanation: 'Bersifat informatif dan lugas (denotatif) menjelaskan rujukan historis tanggal 21 Februari.',
        },
        {
          label: 'C. kalimat (3).',
          isCorrect: false,
          explanation: 'Menyampaikan hubungan sebab-akibat langsung secara denotatif.',
        },
        {
          label: 'D. kalimat (4).',
          isCorrect: false,
          explanation: 'Fakta kuantitatif peringkat jumlah bahasa daerah Indonesia, sepenuhnya denotatif.',
        },
        {
          label: 'E. kalimat (5).',
          isCorrect: false,
          explanation: 'Menggunakan istilah linguistik baku "bahasa ibu" yang langsung dijelaskan maknanya secara konseptual pada teks.',
        },
      ],
      coreConcept: 'Makna denotatif (lugas) vs makna konotatif (kias/tersirat).',
    },
    irt: { a: 1.35, b: 0.9, c: 0.2, difficultyLabel: 'Sukar' },
  },
  {
    number: 7,
    groupId: 'teks-2',
    type: 'mcq',
    topic: 'Pola Kalimat (S-P-O-K)',
    referencedSentences: [1, 2, 3, 4, 5],
    promptSegments: [
      { text: 'Kalimat ' },
      {
        text: 'Pendidikan mempunyai peranan penting dalam mengembangkan potensi kecerdasan manusia.',
        italic: true,
      },
      { text: ' memiliki pola kalimat yang sama dengan kalimat ….' },
    ],
    options: [
      { key: 'A', text: '(1)' },
      { key: 'B', text: '(2)' },
      { key: 'C', text: '(3)' },
      { key: 'D', text: '(4)' },
      { key: 'E', text: '(5)' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctKey: 'D',
      correctLabel: '(4)',
      formal:
        'Analisis pola kalimat contoh: "Pendidikan" (Subjek) + "mempunyai" (Predikat verbal transitif) + "peranan penting" (Objek) + "dalam mengembangkan potensi kecerdasan manusia" (Keterangan tujuan/hal). Polanya adalah S–P–O–K. Pada kalimat (4): "Indonesia sendiri" (Subjek) + "memiliki" (Predikat verbal transitif) + "bahasa daerah terbanyak kedua" (Objek) + "di dunia setelah Papua Nugini" (Keterangan tempat/perbandingan). Polanya identik: S–P–O–K.',
      fastTrick:
        'Perhatikan predikatnya! "mempunyai" = kata kerja transitif aktif yang butuh Objek, sama persis dengan "memiliki" pada kalimat (4). Cek urutan: S + P + O + K. Langsung ketemu (4)!',
      optionAnalysis: [
        {
          label: 'A. (1)',
          isCorrect: false,
          explanation: 'Diawali Keterangan panjang: K–S–P–O–Pel.',
        },
        {
          label: 'B. (2)',
          isCorrect: false,
          explanation: 'Kata kerja intransitif "merujuk pada..." berpola S–P–Pel (bukan Objek langsung).',
        },
        {
          label: 'C. (3)',
          isCorrect: false,
          explanation: 'Kalimat berpola S–P–Pel dengan kata kerja "menjadi".',
        },
        {
          label: 'D. (4)',
          isCorrect: true,
          explanation: 'Pola identik S–P–O–K: Indonesia sendiri (S) + memiliki (P) + bahasa daerah terbanyak kedua (O) + di dunia setelah Papua Nugini (K).',
        },
        {
          label: 'E. (5)',
          isCorrect: false,
          explanation: 'Menggunakan kata kerja "menjadi" yang diikuti Pelengkap: S–P–Pel.',
        },
      ],
      coreConcept: 'Analisis fungsi sintaksis dan pola kalimat dasar (S-P-O-K).',
    },
    irt: { a: 1.4, b: 0.1, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 8,
    groupId: 'teks-2',
    type: 'mcq',
    topic: 'Makna Imbuhan (Prefiks ter-)',
    referencedSentences: [4],
    promptSegments: [
      { text: 'Bentuk ' },
      { text: 'ter-', italic: true },
      { text: ' pada kata ' },
      { text: 'terbanyak', italic: true },
      { text: ' dalam kalimat (4) mempunyai kesamaan makna dengan kalimat ….' },
    ],
    options: [
      {
        key: 'A',
        text: 'Dia terlena mendengar alunan musik yang membuatnya ingat kembali kenangan akan ibunya tersebut.',
        htmlSegments: [
          { text: 'Dia ' },
          { text: 'terlena', italic: true },
          { text: ' mendengar alunan musik yang membuatnya ingat kembali kenangan akan ibunya tersebut.' },
        ],
      },
      {
        key: 'B',
        text: 'Rumah kami menjadi kurang sinar matahari karena terhalang oleh apartemen itu.',
        htmlSegments: [
          { text: 'Rumah kami menjadi kurang sinar matahari karena ' },
          { text: 'terhalang', italic: true },
          { text: ' oleh apartemen itu.' },
        ],
      },
      {
        key: 'C',
        text: 'Akhlak Rasulullah yang paling menonjol adalah beliau dikenal sebagai orang yang jujur dan amanah atau tepercaya.',
        htmlSegments: [
          { text: 'Akhlak Rasulullah yang paling menonjol adalah beliau dikenal sebagai orang yang jujur dan amanah atau ' },
          { text: 'tepercaya', italic: true },
          { text: '.' },
        ],
      },
      {
        key: 'D',
        text: 'Semua perabotan dalam rumah itu sudah tua, tetapi masih terawat dengan baik.',
        htmlSegments: [
          { text: 'Semua perabotan dalam rumah itu sudah tua, tetapi masih ' },
          { text: 'terawat', italic: true },
          { text: ' dengan baik.' },
        ],
      },
      {
        key: 'E',
        text: 'Destinasi terjauh yang pernah kami rasakan adalah saat mengantar ayah ke peristirahatan untuk terakhir kalinya.',
        htmlSegments: [
          { text: 'Destinasi ' },
          { text: 'terjauh', italic: true },
          { text: ' yang pernah kami rasakan adalah saat mengantar ayah ke peristirahatan untuk terakhir kalinya.' },
        ],
      },
    ],
    correctAnswer: 'E',
    explanation: {
      correctKey: 'E',
      correctLabel: 'Destinasi terjauh yang pernah kami rasakan adalah saat mengantar ayah ke peristirahatan untuk terakhir kalinya.',
      formal:
        'Prefiks ter- pada kata "terbanyak" melekat pada kata sifat (adjektiva) "banyak" dan membentuk makna tingkat superlatif, yaitu "paling banyak". Dari kelima opsi, hanya kata "terjauh" pada opsi E yang melekat pada adjektiva "jauh" dan memiliki makna superlatif "paling jauh".',
      fastTrick:
        'Ganti kata berimbuhan ter- dengan kata "paling". "paling banyak" = masuk akal. Cek opsi: "paling lena" (aneh), "paling halang" (aneh), "paling percaya" (salah), "paling rawat" (aneh), "paling jauh" = PAS!',
      optionAnalysis: [
        {
          label: 'A. terlena',
          isCorrect: false,
          explanation: 'Bermakna tidak sengaja / dalam keadaan terhanyut (bukan paling).',
        },
        {
          label: 'B. terhalang',
          isCorrect: false,
          explanation: 'Bermakna pasif / dalam keadaan dihalangi.',
        },
        {
          label: 'C. tepercaya',
          isCorrect: false,
          explanation: 'Bermakna "dapat dipercaya" (kesanggupan/status pasif).',
        },
        {
          label: 'D. terawat',
          isCorrect: false,
          explanation: 'Bermakna hasil/keadaan pasif "sudah dirawat dengan baik".',
        },
        {
          label: 'E. terjauh',
          isCorrect: true,
          explanation: 'Bermakna superlatif "paling jauh", sama persis dengan makna "paling banyak" pada terbanyak.',
        },
      ],
      coreConcept: 'Polisemi prefiks ter- (superlatif, pasif keadaan, ketidaksengajaan, kesanggupan).',
    },
    irt: { a: 1.35, b: -0.95, c: 0.2, difficultyLabel: 'Mudah' },
  },
  {
    number: 9,
    groupId: 'teks-2',
    type: 'mcq',
    topic: 'Makna & Asosiasi Kata',
    referencedSentences: [8],
    promptSegments: [
      { text: 'Kata ' },
      { text: 'dinisbahkan', italic: true },
      { text: ' pada kalimat (8) berasosiasi dengan kata ….' },
    ],
    options: [
      { key: 'A', text: 'dibandingkan' },
      { key: 'B', text: 'dihubungkan' },
      { key: 'C', text: 'ditalikan' },
      { key: 'D', text: 'disangkutpautkan' },
      { key: 'E', text: 'disamakan' },
    ],
    correctAnswer: 'B',
    explanation: {
      correctKey: 'B',
      correctLabel: 'dihubungkan',
      formal:
        'Menurut KBBI, "nisbah" berarti perhubungan, pertalian, atau perbandingan; sedangkan "menisbahkan" ("dinisbahkan") berarti menyatakan berhubungan dengan, menghubungkan, atau menamai berdasarkan hubungan tertentu. Dalam kalimat (8), "Bahasa daerah lebih dinisbahkan pada bahasa yang digunakan kelompok masyarakat atau suku bangsa tertentu yang secara sosiologis terkoneksi." Kata "terkoneksi" pada bagian akhir kalimat semakin memperkuat bahwa makna yang paling tepat adalah "dihubungkan".',
      fastTrick:
        'Lihat petunjuk di ujung kalimat (8)! Ada kata "...secara sosiologis TERKONEKSI". Terkoneksi = terhubung → maka "dinisbahkan" = DIHUBUNGKAN!',
      optionAnalysis: [
        {
          label: 'A. dibandingkan',
          isCorrect: false,
          explanation: 'Kurang sesuai konteks kalimat (8) yang tidak membandingkan dua objek, melainkan mengaitkan definisi bahasa daerah dengan kelompok sosiologisnya.',
        },
        {
          label: 'B. dihubungkan',
          isCorrect: true,
          explanation: 'Sinonim langsung dari "dinisbahkan" menurut KBBI dan selaras dengan kata "terkoneksi" pada kalimat (8).',
        },
        {
          label: 'C. ditalikan',
          isCorrect: false,
          explanation: 'Bermakna fisik (diikat memakai tali), tidak cocok untuk hubungan konseptual bahasa.',
        },
        {
          label: 'D. disangkutpautkan',
          isCorrect: false,
          explanation: 'Cenderung bermakna "melibatkan dalam suatu urusan/masalah" (nuansa kurang tepat dibanding padanan netral/ilmiah "dihubungkan").',
        },
        {
          label: 'E. disamakan',
          isCorrect: false,
          explanation: 'Menyatakan identitas sama persis, padahal kalimat (8) menyatakan relasi keterkaitan.',
        },
      ],
      coreConcept: 'Makna leksikal/KBBI dan petunjuk konteks (context clues).',
    },
    irt: { a: 1.1, b: 0.65, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 10,
    groupId: 'teks-2',
    type: 'mcq',
    topic: 'Fungsi Kata & Partikel (-lah)',
    referencedSentences: [2, 3],
    promptSegments: [
      { text: 'Fungsi kata ' },
      { text: 'inilah', italic: true },
      { text: ' dalam kalimat (3) adalah …' },
    ],
    options: [
      { key: 'A', text: 'menguatkan pernyataan.' },
      { key: 'B', text: 'menyimpulkan pernyataan.' },
      { key: 'C', text: 'menjelaskan gagasan sebelumnya.' },
      { key: 'D', text: 'menggambarkan topik.' },
      { key: 'E', text: 'menerangkan informasi.' },
    ],
    correctAnswer: 'A',
    explanation: {
      correctKey: 'A',
      correctLabel: 'menguatkan pernyataan.',
      formal:
        'Kata "inilah" terdiri atas pronomina penunjuk "ini" (yang merujuk pada peristiwa kerusuhan di Universitas Dhaka pada kalimat 2) dan partikel penegas "-lah". Dalam tata bahasa baku bahasa Indonesia, partikel "-lah" berfungsi untuk memberi penekanan khusus atau menguatkan pernyataan pada unsur kalimat yang dilekatinya, yakni menegaskan bahwa peristiwa itulah (bukan hal lain) yang menjadi faktor tidak langsung berdirinya Bangladesh.',
      fastTrick:
        'Ingat fungsi partikel "-lah" dalam bahasa Indonesia: selalu sebagai PENEGAS / PENGUAT pernyataan!',
      optionAnalysis: [
        {
          label: 'A. menguatkan pernyataan.',
          isCorrect: true,
          explanation: 'Partikel "-lah" pada kata "inilah" secara khusus berfungsi menegaskan dan menguatkan pernyataan rujukan dari kalimat (2).',
        },
        {
          label: 'B. menyimpulkan pernyataan.',
          isCorrect: false,
          explanation: 'Fungsi menyimpulkan biasanya ditandai ungkapan "jadi", "oleh karena itu", atau "dengan demikian".',
        },
        {
          label: 'C. menjelaskan gagasan sebelumnya.',
          isCorrect: false,
          explanation: 'Kalimat (3) menambahkan akibat historis, bukan menguraikan definisi gagasan sebelumnya.',
        },
        {
          label: 'D. menggambarkan topik.',
          isCorrect: false,
          explanation: 'Bukan fungsi kata tunjuk berpartikel penegas.',
        },
        {
          label: 'E. menerangkan informasi.',
          isCorrect: false,
          explanation: 'Terlalu umum dan tidak menangkap fungsi khusus partikel "-lah".',
        },
      ],
      coreConcept: 'Fungsi pronomina demonstratif dan partikel penegas (-lah) dalam kalimat.',
    },
    irt: { a: 1.2, b: 0.45, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 11,
    groupId: 'teks-3',
    type: 'short_numeric',
    topic: 'Pemisahan Paragraf (Kohesi & Koherensi)',
    referencedSentences: [1, 2, 3, 4, 5, 6, 7],
    promptSegments: [
      {
        text: 'Apabila gagasan pada paragraf 1 dipisahkan menjadi dua paragraf yang padu dan utuh, kalimat yang tepat sebagai awal paragraf baru adalah kalimat nomor',
      },
    ],
    promptSuffix: '(Tuliskan jawaban Anda dengan angka!)',
    promptNote: 'Catatan naskah PDF asli: tertulis "kalimay nomor" (salah ketik pada sumber PDF).',
    correctAnswer: '5',
    acceptedNumericAnswers: ['5', '05'],
    explanation: {
      correctKey: '5',
      correctLabel: 'Kalimat nomor 5',
      formal:
        'Paragraf 1 memuat dua subgagasan yang berbeda. Kalimat (1)–(4) membahas bagaimana manusia modern mengetahui peristiwa masa lalu melalui buku sejarah, mesin cetak, dan internet (zaman informasi/literatur). Memasuki kalimat (5), arah pembahasan bergeser ke gagasan baru: sejarah masa lalu tidak langsung hadir lewat buku atau perangkat digital — yang kemudian dijelaskan oleh kalimat (6)–(11) tentang budaya lisan yang jauh lebih tua daripada budaya tulisan. Mengapa bukan kalimat (6)? Karena kalimat (6) diawali konjungsi kausal "Sebab", yang secara kohesif wajib menempel dengan pernyataan yang dijelaskannya di kalimat (5). Jadi pemisahan paragraf yang paling utuh adalah pada kalimat nomor 5.',
      fastTrick:
        'Cek kalimat yang jadi jembatan perubahan topik dari "buku/digital" ke "budaya lisan"! Kalimat (5) mulai bilang sejarah tidak langsung dihadirkan lewat buku/digital. Jangan potong di (6) karena kata "Sebab," mengunci kalimat (6) ke kalimat (5)!',
      optionAnalysis: [
        {
          label: 'Kalimat 4',
          isCorrect: false,
          explanation: 'Masih melanjutkan pembahasan buku sejarah dan perekaman informasi masa lalu dengan mesin cetak dan internet.',
        },
        {
          label: 'Kalimat 5',
          isCorrect: true,
          explanation: 'Tepat — menjadi awal gagasan baru yang mengalihkan fokus dari literatur/digital ke asal-usul tradisi pra-tulisan (budaya lisan).',
        },
        {
          label: 'Kalimat 6',
          isCorrect: false,
          explanation: 'Tidak boleh menjadi awal paragraf baru karena diawali konjungsi kausal "Sebab," yang merujuk langsung ke pernyataan pada kalimat (5).',
        },
        {
          label: 'Kalimat 7',
          isCorrect: false,
          explanation: 'Mengandung kata "sebaliknya" yang mengontraskan langsung kalimat (6), sehingga tidak utuh bila dipisahkan.',
        },
      ],
      coreConcept: 'Pembagian paragraf berdasarkan kesatuan ide pokok dan keterikatan konjungsi antarkalimat.',
    },
    irt: { a: 1.55, b: 1.15, c: 0, difficultyLabel: 'Sukar' },
  },
  {
    number: 12,
    groupId: 'teks-3',
    type: 'mcq',
    topic: 'Kesamaan Tipe / Pola Frasa',
    referencedSentences: [5, 6, 9, 11, 15],
    promptSegments: [
      { text: 'Manakah kelompok kata yang setipe dengan kelompok kata ' },
      { text: 'cukup terbuka', italic: true },
      { text: ' dalam kalimat (15)?' },
    ],
    options: [
      {
        key: 'A',
        text: 'bisa ditemukan (kalimat 11)',
        htmlSegments: [
          { text: 'bisa ditemukan', italic: true },
          { text: ' (kalimat 11)' },
        ],
      },
      {
        key: 'B',
        text: 'secara sadar (kalimat 15)',
        htmlSegments: [
          { text: 'secara sadar', italic: true },
          { text: ' (kalimat 15)' },
        ],
      },
      {
        key: 'C',
        text: 'era tulisan (kalimat 9)',
        htmlSegments: [
          { text: 'era tulisan', italic: true },
          { text: ' (kalimat 9)' },
        ],
      },
      {
        key: 'D',
        text: 'saat ini tersedia (kalimat 5)',
        htmlSegments: [
          { text: 'saat ini tersedia', italic: true },
          { text: ' (kalimat 5)' },
        ],
      },
      {
        key: 'E',
        text: 'budaya tulisan (kalimat 6)',
        htmlSegments: [
          { text: 'budaya tulisan', italic: true },
          { text: ' (kalimat 6)' },
        ],
      },
    ],
    correctAnswer: 'A',
    explanation: {
      correctKey: 'A',
      correctLabel: 'bisa ditemukan (kalimat 11)',
      formal:
        'Frasa "cukup terbuka" merupakan frasa endosentris atributif dengan struktur MD (Menerangkan–Diterangkan): kata keterangan/adverbia "cukup" berada di depan menerangkan inti kata sifat/verba pasif berkeadaan "terbuka". Pola yang setipe adalah "bisa ditemukan" (opsi A), karena keduanya menempatkan pewatas/adverbia/modalitas ("bisa") di depan inti kata kerja pasif ("ditemukan") dengan pola struktur MD dan merupakan satu kesatuan frasa predikatif.',
      fastTrick:
        'Cek arah inti (D-M vs M-D) dan jenis kata intinya! "cukup [pewatas] + terbuka [inti keadaan/pasif]" = M–D. Opsi C dan E adalah Nomina+Nomina (D–M), opsi B pakai preposisi "secara". Sisa paling pas: "bisa [pewatas] + ditemukan [inti pasif]"!',
      optionAnalysis: [
        {
          label: 'A. bisa ditemukan',
          isCorrect: true,
          explanation: 'Frasa endosentris atributif (Adv/Modal + V pasif, pola M–D), setipe dengan "cukup terbuka" (Adv + Adj/V pasif, pola M–D).',
        },
        {
          label: 'B. secara sadar',
          isCorrect: false,
          explanation: 'Frasa preposisional/eksosentris yang diawali preposisi "secara" (bukan endosentris atributif).',
        },
        {
          label: 'C. era tulisan',
          isCorrect: false,
          explanation: 'Frasa nominal (Nomina + Nomina) berpola D–M.',
        },
        {
          label: 'D. saat ini tersedia',
          isCorrect: false,
          explanation: 'Rangkaian keterangan waktu ("saat ini") diikuti verba ("tersedia"), bukan satu frasa atributif sederhana.',
        },
        {
          label: 'E. budaya tulisan',
          isCorrect: false,
          explanation: 'Frasa nominal (Nomina + Nomina) berpola D–M.',
        },
      ],
      coreConcept: 'Klasifikasi jenis frasa (endosentris atributif vs eksosentris, pola D–M dan M–D).',
    },
    irt: { a: 1.45, b: 0.75, c: 0.2, difficultyLabel: 'Sukar' },
  },
  {
    number: 13,
    groupId: 'teks-3',
    type: 'mcq',
    topic: 'Padanan Kata (Sinonim Kontekstual)',
    referencedSentences: [4],
    promptSegments: [
      { text: 'Kelompok kata ' },
      { text: 'perubahan yang mendasar', italic: true },
      { text: ' dalam kalimat (4) dapat diganti dengan kata ….' },
    ],
    options: [
      { key: 'A', text: 'renovasi' },
      { key: 'B', text: 'revolusi' },
      { key: 'C', text: 'reformasi' },
      { key: 'D', text: 'rekreasi' },
      { key: 'E', text: 'rehabilitasi' },
    ],
    correctAnswer: 'B',
    explanation: {
      correctKey: 'B',
      correctLabel: 'revolusi',
      formal:
        'Berdasarkan KBBI, "revolusi" didefinisikan sebagai perubahan yang berlangsung cepat dan bersifat mendasar (fundamental) dalam suatu bidang kehidupan, ilmu pengetahuan, atau teknologi (seperti revolusi mesin cetak dan revolusi digital/internet). Oleh karena itu, frasa "perubahan yang mendasar" pada kalimat (4) paling tepat diganti dengan kata "revolusi".',
      fastTrick:
        'Hafal pasangan definisi KBBI populer: perbaikan bangunan = renovasi · pemulihan kondisi = rehabilitasi · perbaikan bertahap = reformasi · PERUBAHAN MENDASAR = REVOLUSI!',
      optionAnalysis: [
        {
          label: 'A. renovasi',
          isCorrect: false,
          explanation: 'Berarti peremajaan atau perbaikan bangunan agar baru kembali.',
        },
        {
          label: 'B. revolusi',
          isCorrect: true,
          explanation: 'Sesuai KBBI: perubahan yang bersifat mendasar dalam suatu bidang (misalnya teknologi cetak dan internet).',
        },
        {
          label: 'C. reformasi',
          isCorrect: false,
          explanation: 'Perubahan untuk perbaikan sosial/politik/agama secara korektif atau bertahap (tidak seluas/sedalam revolusi teknologi).',
        },
        {
          label: 'D. rekreasi',
          isCorrect: false,
          explanation: 'Penyegaran badan dan pikiran; kegiatan liburan.',
        },
        {
          label: 'E. rehabilitasi',
          isCorrect: false,
          explanation: 'Pemulihan kembali pada kedudukan/keadaan semula (fisik, mental, atau nama baik).',
        },
      ],
      coreConcept: 'Makna istilah serapan berawalan re- dalam KBBI.',
    },
    irt: { a: 1.3, b: -0.55, c: 0.2, difficultyLabel: 'Mudah' },
  },
  {
    number: 14,
    groupId: 'teks-3',
    type: 'mcq',
    topic: 'Pembentukan Kata (Morfologi)',
    referencedSentences: [1, 4, 5, 10],
    promptSegments: [
      {
        text: 'Kata manakah dari bacaan tersebut yang pola bentukan katanya dapat digunakan untuk membentuk kata lain?',
      },
    ],
    options: [
      { key: 'A', text: 'peristiwa' },
      { key: 'B', text: 'informasi' },
      { key: 'C', text: 'literatur' },
      { key: 'D', text: 'leluhur' },
      { key: 'E', text: 'perangkat' },
    ],
    correctAnswer: 'D',
    explanation: {
      correctKey: 'D',
      correctLabel: 'leluhur',
      formal:
        'Kata "leluhur" dibentuk melalui proses morfologis reduplikasi sebagian atau dwipurwa (pengulangan suku kata awal dengan pelemahan vokal menjadi /e/): "luhur" → "leluhur". Pola pembentukan ini bersifat produktif dan dapat diterapkan untuk membentuk berbagai kata lain dalam bahasa Indonesia, contohnya: "tamu" → "tetamu", "laki" → "lelaki", "tangga" → "tetangga", "jari" → "jejari", dan "pohon" → "pepohonan". Sementara itu, kata "peristiwa", "informasi", dan "literatur" merupakan kata tunggal (monomorfemis/serapan), sedangkan bentuk "per-" tanpa "-an" pada "perangkat" sudah membeku sebagai kata istilah.',
      fastTrick:
        'Cari kata yang bisa dicontoh polanya ke kata lain! Dari "luhur" jadi "leluhur" (ulang suku kata awal + e). Coba terapkan: tamu → tetamu, laki → lelaki, tangga → tetangga! Langsung dapat "leluhur"!',
      optionAnalysis: [
        {
          label: 'A. peristiwa',
          isCorrect: false,
          explanation: 'Kata dasar tunggal (monomorfemis); tidak dibentuk dari "per- + istiwa".',
        },
        {
          label: 'B. informasi',
          isCorrect: false,
          explanation: 'Kata serapan tunggal yang tidak dipecah melalui afiksasi asli bahasa Indonesia.',
        },
        {
          label: 'C. literatur',
          isCorrect: false,
          explanation: 'Kata serapan tunggal (monomorfemis).',
        },
        {
          label: 'D. leluhur',
          isCorrect: true,
          explanation: 'Memiliki pola dwipurwa produktif (luhur → leluhur), sejajar dengan lelaki, tetamu, tetangga, jejari.',
        },
        {
          label: 'E. perangkat',
          isCorrect: false,
          explanation: 'Bentuk awalan per- tanpa -an pada kata benda alat ("perangkat") bukan pola derivasi yang produktif untuk kata benda umum lain.',
        },
      ],
      coreConcept: 'Proses morfologis produktif: reduplikasi dwipurwa (pengulangan suku awal).',
    },
    irt: { a: 1.5, b: 1.05, c: 0.2, difficultyLabel: 'Sukar' },
  },
  {
    number: 15,
    groupId: 'teks-3',
    type: 'mcq',
    topic: 'Frasa Berpasangan Tetap (Kata Majemuk)',
    referencedSentences: [4, 6, 11, 13],
    promptSegments: [
      { text: 'Kelompok kata yang berpasangan tetap dalam teks tersebut adalah ….' },
    ],
    options: [
      { key: 'A', text: 'kelemahan utama (kalimat 13)' },
      { key: 'B', text: 'mesin cetak (kalimat 4)' },
      { key: 'C', text: 'suku bangsa (kalimat 11)' },
      { key: 'D', text: 'perubahan mendasar (kalimat 4)' },
      { key: 'E', text: 'manusia tertua (kalimat 6)' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctKey: 'C',
      correctLabel: 'suku bangsa (kalimat 11)',
      formal:
        'Kelompok kata yang berpasangan tetap (kata majemuk / kolokasi baku) adalah gabungan dua kata yang membentuk satu kesatuan makna baru/khusus, tidak dapat disisipi kata lain (seperti "yang" atau "dan"), serta tidak bisa dipertukarkan urutannya tanpa merusak makna. "Suku bangsa" merupakan entri gabungan kata baku dalam KBBI yang merujuk satu kesatuan konsep etnologis (*ethnic group*). Uji sisip: *"suku yang bangsa" maupun *"suku dan bangsa" menghasilkan makna yang rusak/tidak berterima.',
      fastTrick:
        'Lakukan UJI SISIP kata "yang"! Kelemahan [yang] utama (bisa), perubahan [yang] mendasar (bisa), manusia [yang] tertua (bisa). Suku [yang] bangsa? ANEH! Itu tandanya pasangan tetap (kata majemuk)!',
      optionAnalysis: [
        {
          label: 'A. kelemahan utama',
          isCorrect: false,
          explanation: 'Frasa biasa — di teks aslinya bahkan tertulis "kelemahan yang utama".',
        },
        {
          label: 'B. mesin cetak',
          isCorrect: false,
          explanation: 'Lebih tepat disebut frasa nominal modifikatif/istilah alat (mesin untuk mencetak), bukan kolokasi etnologis tetap sekuat "suku bangsa".',
        },
        {
          label: 'C. suku bangsa',
          isCorrect: true,
          explanation: 'Kata majemuk/pasangan tetap baku (tercatat sebagai gabungan kata khusus di KBBI) yang tidak dapat disisipi "yang" atau dibalik.',
        },
        {
          label: 'D. perubahan mendasar',
          isCorrect: false,
          explanation: 'Frasa biasa — di teks aslinya tertulis "perubahan yang mendasar".',
        },
        {
          label: 'E. manusia tertua',
          isCorrect: false,
          explanation: 'Frasa adjektival biasa — dapat disisipi "yang" menjadi "manusia yang tertua".',
        },
      ],
      coreConcept: 'Kata majemuk / gabungan kata berpasangan tetap dan uji sisip.',
    },
    irt: { a: 1.15, b: 0.55, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 16,
    groupId: 'teks-4',
    type: 'mcq',
    topic: 'Simpulan Situasi / Nada Bacaan',
    referencedSentences: [3, 4, 5],
    promptSegments: [
      { text: 'Kata yang tepat untuk menyimpulkan situasi dalam bacaan tersebut adalah ….' },
    ],
    options: [
      { key: 'A', text: 'optimis' },
      { key: 'B', text: 'apresiatif' },
      { key: 'C', text: 'historis' },
      { key: 'D', text: 'ekspresif' },
      { key: 'E', text: 'interaktif' },
    ],
    correctAnswer: 'C',
    explanation: {
      correctKey: 'C',
      correctLabel: 'historis',
      formal:
        'Teks 4 memaparkan perjalanan dan asal-usul sarung dari masa ke masa: kedatangannya ke Indonesia sejak abad ke-14 melalui pedagang Arab dan India, catatan sejarah asalnya dari Yaman (futah), hingga bukti memoar Pangeran Djajadiningrat sekitar tahun 1902 mengenai pemakaiannya oleh masyarakat Jawa. Seluruh sajian informasi tersebut berkarakter informatif dan kesejarahan, sehingga kata yang paling tepat untuk menyimpulkan situasinya adalah "historis".',
      fastTrick:
        'Lihat penanda waktu dan bukti: "abad ke-14", "catatan sejarah", "memoar", "sekitar 1902". Semua itu berteriak satu kata: HISTORIS!',
      optionAnalysis: [
        {
          label: 'A. optimis',
          isCorrect: false,
          explanation: 'Menyatakan harapan baik tentang masa depan; tidak dibahas dalam teks.',
        },
        {
          label: 'B. apresiatif',
          isCorrect: false,
          explanation: 'Menyatakan pujian/penghargaan emosional; gaya teks justru netral dan faktual.',
        },
        {
          label: 'C. historis',
          isCorrect: true,
          explanation: 'Tepat — teks menekankan catatan sejarah, abad ke-14, asal-usul Yaman, dan memoar 1902.',
        },
        {
          label: 'D. ekspresif',
          isCorrect: false,
          explanation: 'Menekankan luapan perasaan/emosi penulis, tidak sesuai dengan teks eksposisi netral ini.',
        },
        {
          label: 'E. interaktif',
          isCorrect: false,
          explanation: 'Berkaitan dengan hubungan timbal balik aktif, tidak menggambarkan isi teks.',
        },
      ],
      coreConcept: 'Identifikasi nada/nuansa dan kata penyimpul situasi teks.',
    },
    irt: { a: 1.35, b: -0.6, c: 0.2, difficultyLabel: 'Mudah' },
  },
  {
    number: 17,
    groupId: 'teks-4',
    type: 'mcq',
    topic: 'Kalimat Rumpang (Diksi & Kolokasi)',
    referencedSentences: [7, 9],
    promptSegments: [
      { text: 'Kalimat (9) dalam bacaan tersebut akan menjadi bermakna bila dilengkapi kata-kata ….' },
    ],
    options: [
      { key: 'A', text: 'sejatinya; ditingkatkan' },
      { key: 'B', text: 'awalnya; dijalankan' },
      { key: 'C', text: 'dulunya; dioperasikan' },
      { key: 'D', text: 'biasanya; dimainkan' },
      { key: 'E', text: 'umumnya; digerakkan' },
    ],
    correctAnswer: 'E',
    explanation: {
      correctKey: 'E',
      correctLabel: 'umumnya; digerakkan',
      formal:
        'Kalimat (9) berbunyi: "Pembuatan sarung [...] menggunakan alat tenun mesin dan alat tenun bukan mesin yang [...] oleh manusia." Karena teks menjelaskan proses pembuatan sarung yang berlaku secara lazim/berkelanjutan hingga kini (sejajar dengan gaya kalimat 7: "Umumnya, motif sarung..."), bagian rumpang pertama tepat diisi kata "umumnya" (bukan penanda masa lampau "awalnya/dulunya"). Bagian rumpang kedua menerangkan cara kerja alat tenun bukan mesin (ATBM) yang diayunkan/ditarik tenaga fisik manusia, sehingga kolokasi kata kerja paling akurat adalah "digerakkan".',
      fastTrick:
        'Eliminasi kata yang salah logika dulu! ATBM bukan gitar atau bola, jadi tidak "dimainkan" (buang D). Sarung tidak "ditingkatkan oleh manusia" (buang A). Bukan cerita masa lalu saja (buang B dan C). Tersisa E: umumnya; digerakkan!',
      optionAnalysis: [
        {
          label: 'A. sejatinya; ditingkatkan',
          isCorrect: false,
          explanation: 'Alat tenun tidak "ditingkatkan oleh manusia" dalam proses penenunan.',
        },
        {
          label: 'B. awalnya; dijalankan',
          isCorrect: false,
          explanation: '"awalnya" berkesan kini sudah ditinggalkan, padahal alat tenun mesin masih dipakai sekarang.',
        },
        {
          label: 'C. dulunya; dioperasikan',
          isCorrect: false,
          explanation: '"dulunya" juga membatasi waktu pada masa lampau saja sehingga kurang tepat.',
        },
        {
          label: 'D. biasanya; dimainkan',
          isCorrect: false,
          explanation: 'Kata "dimainkan" tidak lazim dipakai untuk menggerakkan alat tenun.',
        },
        {
          label: 'E. umumnya; digerakkan',
          isCorrect: true,
          explanation: 'Selaras dengan gaya kalimat (7) ("Umumnya, ...") dan tepat secara kolokasi mekanis ("digerakkan oleh manusia").',
        },
      ],
      coreConcept: 'Ketepatan diksi dan kolokasi kontekstual dalam kalimat rumpang.',
    },
    irt: { a: 1.25, b: -0.35, c: 0.2, difficultyLabel: 'Mudah' },
  },
  {
    number: 18,
    groupId: 'teks-4',
    type: 'mcq',
    topic: 'Analogi / Hubungan Kata',
    referencedSentences: [5],
    promptSegments: [
      { text: 'Hubungan kata ' },
      { text: 'masyarakat Jawa', italic: true },
      { text: ' dan kata ' },
      { text: 'sarung', italic: true },
      { text: ' sama dengan hubungan kata ' },
      { text: 'sekolah', italic: true },
      { text: ' dan kata ….' },
    ],
    options: [
      { key: 'A', text: 'buku' },
      { key: 'B', text: 'kurikulum' },
      { key: 'C', text: 'kapur' },
      { key: 'D', text: 'kantin' },
      { key: 'E', text: 'seragam' },
    ],
    correctAnswer: 'E',
    explanation: {
      correctKey: 'E',
      correctLabel: 'seragam',
      formal:
        'Berdasarkan kalimat (5), "...masyarakat Jawa dalam keseharian masih memakai sarung...". Jembatan hubungan antara "masyarakat Jawa" dan "sarung" adalah: kelompok/institusi pengguna dan pakaian/busana khas yang dikenakan dalam aktivitas sehari-hari. Analogi yang paling sepadan untuk "sekolah" adalah pakaian khas yang dikenakan warga sekolah, yakni "seragam".',
      fastTrick:
        'Buat kalimat jembatan yang sama persis! "Masyarakat Jawa memakai SARUNG dalam kesehariannya" = "Siswa/warga sekolah memakai SERAGAM dalam kesehariannya."',
      optionAnalysis: [
        {
          label: 'A. buku',
          isCorrect: false,
          explanation: 'Merupakan bahan/alat baca, bukan busana yang dipakai.',
        },
        {
          label: 'B. kurikulum',
          isCorrect: false,
          explanation: 'Merupakan perangkat sistem/rencana pembelajaran abstrak.',
        },
        {
          label: 'C. kapur',
          isCorrect: false,
          explanation: 'Merupakan alat tulis papan tulis, bukan pakaian.',
        },
        {
          label: 'D. kantin',
          isCorrect: false,
          explanation: 'Merupakan fasilitas tempat makan di lingkungan sekolah.',
        },
        {
          label: 'E. seragam',
          isCorrect: true,
          explanation: 'Sama-sama berupa jenis pakaian/busana yang dikenakan dalam keseharian kelompok tersebut.',
        },
      ],
      coreConcept: 'Penalaran analogi kata berbasis konteks teks (pengguna : pakaian khas).',
    },
    irt: { a: 1.4, b: -0.85, c: 0.2, difficultyLabel: 'Mudah' },
  },
  {
    number: 19,
    groupId: 'teks-4',
    type: 'mcq',
    topic: 'Kedekatan Makna (Sinonim)',
    referencedSentences: [3],
    promptSegments: [
      { text: 'Kata ' },
      { text: 'muncul', italic: true },
      { text: ' dalam kalimat (3) memiliki kedekatan makna dengan kata ….' },
    ],
    options: [
      { key: 'A', text: 'timbul' },
      { key: 'B', text: 'tampak' },
      { key: 'C', text: 'terlihat' },
      { key: 'D', text: 'ada' },
      { key: 'E', text: 'absen' },
    ],
    correctAnswer: 'A',
    explanation: {
      correctKey: 'A',
      correctLabel: 'timbul',
      formal:
        'Kalimat (3) berbunyi: "Di Indonesia sarung diperkirakan muncul sejak abad ke-14 yang dibawa oleh pedagang Arab dan India." Menurut KBBI, "muncul" bermakna keluar menampakkan diri; timbul. Dalam konteks historis "mulai ada/hadir sejak abad ke-14", kata yang memiliki kedekatan makna paling erat (sinonim sejati) adalah "timbul", karena sama-sama menyatakan permulaan kehadiran sesuatu (bukan sekadar tampak oleh mata atau keberadaan statis).',
      fastTrick:
        'Substitusikan ke kalimat (3): "sarung diperkirakan TIMBUL sejak abad ke-14" — sama-sama berarti mulai hadir/keluar pertama kali. Bandingkan dengan "tampak/terlihat" yang fokus pada penglihatan mata saja.',
      optionAnalysis: [
        {
          label: 'A. timbul',
          isCorrect: true,
          explanation: 'Sinonim langsung dalam KBBI dan akurat menyatakan dimulainya keberadaan/kemunculan suatu tradisi pada masa tertentu.',
        },
        {
          label: 'B. tampak',
          isCorrect: false,
          explanation: 'Menekankan sifat terlihat oleh indra penglihatan, bukan proses mulai hadirnya suatu budaya.',
        },
        {
          label: 'C. terlihat',
          isCorrect: false,
          explanation: 'Sama seperti tampak, berkaitan langsung dengan persepsi visual.',
        },
        {
          label: 'D. ada',
          isCorrect: false,
          explanation: 'Terlalu umum/statis dan tidak membawa nuansa "mulai hadir/terbit".',
        },
        {
          label: 'E. absen',
          isCorrect: false,
          explanation: 'Antonim (tidak hadir), kebalikan dari makna yang dicari.',
        },
      ],
      coreConcept: 'Sinonim kontekstual berdasarkan KBBI.',
    },
    irt: { a: 1.1, b: -0.25, c: 0.2, difficultyLabel: 'Sedang' },
  },
  {
    number: 20,
    groupId: 'soal-20',
    type: 'mcq',
    topic: 'Bahasa Hipotetis (Kode Bahasa)',
    promptSegments: [
      { text: 'Dari kode yang diberikan, diperoleh informasi berikut.' },
      { text: '\n538 : Belajar itu menyenangkan' },
      { text: '\n548 : Belajar bahasa menyenangkan' },
      { text: '\n438 : Bahasa itu menyenangkan' },
      { text: '\n\nBagaimana mengatakan “Siswa belajar bahasa” dengan kode tersebut?' },
    ],
    options: [
      { key: 'A', text: '754' },
      { key: 'B', text: '454' },
      { key: 'C', text: '844' },
      { key: 'D', text: '758' },
      { key: 'E', text: '348' },
    ],
    correctAnswer: 'A',
    explanation: {
      correctKey: 'A',
      correctLabel: '754',
      formal:
        'Bandingkan ketiga kalimat kode secara berpasangan:\n• (1) 538 = Belajar itu menyenangkan vs (2) 548 = Belajar bahasa menyenangkan → angka berbeda adalah 3 dan 4; kata berbeda adalah "itu" dan "bahasa". Maka 3 = "itu" dan 4 = "bahasa".\n• (2) 548 = Belajar bahasa menyenangkan vs (3) 438 = Bahasa itu menyenangkan → angka berbeda adalah 5 dan 3; kata berbeda adalah "belajar" dan "itu". Maka 5 = "belajar".\n• Sisa angka yang sama pada ketiganya adalah 8 = "menyenangkan".\n\nUntuk menyusun "Siswa belajar bahasa": "belajar" = 5, "bahasa" = 4, dan "Siswa" adalah kata baru yang harus diwakili angka baru selain {3, 4, 5, 8}. Di antara pilihan yang tersedia, hanya opsi A (754) yang menggunakan angka baru (7) diikuti 5 dan 4.',
      fastTrick:
        'Coret kata yang sama! Dari (1) dan (2): 3="itu", 4="bahasa". Dari (2) dan (3): 5="belajar", 8="menyenangkan". Cari opsi yang berakhir "54" dan diawali angka BARU (bukan 3, 4, 5, 8): cuma 754!',
      optionAnalysis: [
        {
          label: 'A. 754',
          isCorrect: true,
          explanation: '7 (Siswa — angka baru) + 5 (belajar) + 4 (bahasa). Pola urutan dan kode 100% tepat.',
        },
        {
          label: 'B. 454',
          isCorrect: false,
          explanation: 'Berarti "Bahasa belajar bahasa" karena angka 4 sudah dipakai untuk "bahasa".',
        },
        {
          label: 'C. 844',
          isCorrect: false,
          explanation: 'Berarti "Menyenangkan bahasa bahasa".',
        },
        {
          label: 'D. 758',
          isCorrect: false,
          explanation: 'Berarti "Siswa belajar menyenangkan" karena 8 adalah "menyenangkan", bukan "bahasa".',
        },
        {
          label: 'E. 348',
          isCorrect: false,
          explanation: 'Berarti "Itu bahasa menyenangkan".',
        },
      ],
      coreConcept: 'Eliminasi pola pada soal bahasa buatan (sandi/kode kata).',
    },
    irt: { a: 1.45, b: 0.25, c: 0.2, difficultyLabel: 'Sedang' },
  },
];

export function getGroupById(groupId: string): StimulusGroup | undefined {
  return STIMULUS_GROUPS.find((g) => g.id === groupId);
}

export function getQuestionsForGroup(groupId: string): Question[] {
  return QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getQuestionByNumber(num: number): Question | undefined {
  return QUESTIONS.find((q) => q.number === num);
}
