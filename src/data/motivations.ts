/**
 * Kalimat motivasi unik untuk setiap slide dan nomor soal (tanpa pengulangan).
 * Gaya: cerdas, humor ringan, dan membangkitkan semangat pejuang SNBT 2027.
 */
export const COVER_MOTIVATION =
  'Selamat datang, pejuang kampus impian! Siapkan kopi, fokus, dan logika terbaikmu untuk SNBT 2027!';

export const RESULTS_MOTIVATION =
  'Skor hari ini adalah peta jalan, bukan batas akhir. Evaluasi, perbaiki, lalu taklukkan ujian sesungguhnya!';

export const GROUP_MOTIVATIONS: Record<string, string> = {
  'teks-1': 'Jangan takut bacaan panjang, takutlah kalau cuma dibaca judulnya doang!',
  'teks-2': 'Otak boleh panas, semangat jangan sampai overheat — tarik napas dulu!',
  'teks-3': 'Satu paragraf yang padat bukan musuh, itu cuma puzzle yang menunggu dipecahkan!',
  'teks-4': 'Kalau logika mulai buntu, tarik napas, bukan tarik kabel Wi-Fi!',
  'soal-20': 'Penutup penuh kode: pecahkan angkanya seperti detektif paling santai di ruangan!',
};

export const QUESTION_MOTIVATIONS: Record<number, string> = {
  1: 'Kalimat tidak padu itu kayak teman yang tiba-tiba bahas gorengan saat diskusi sejarah.',
  2: 'Paralelisme itu soal keadilan: kalau satu pakai imbuhan pe-an, yang lain jangan iri!',
  3: 'Bahasa formal itu rapi seperti kemeja ujian; yang santai biasanya kelihatan duluan.',
  4: 'Lihat konjungsi kecil di awal kalimat — petunjuk besar sering bersembunyi di sana!',
  5: 'Mencari makna bertingkat itu seperti zoom out kamera: lihat payung besarnya.',
  6: 'Makna tersirat itu seperti kode dosen: dibaca tenang, baru ketemu maksud sebenarnya.',
  7: 'Bedah pola S-P-O-K pelan-pelan, jangan langsung panik lihat kalimatnya panjang!',
  8: 'Imbuhan sama belum tentu makna sama — bedakan yang paling juara dari yang ketiduran!',
  9: 'Kosakata langka bukan hantu; konteks kalimat di sekitarnya selalu jadi sentermu.',
  10: 'Satu kata tunjuk plus partikel -lah bisa jadi penegas yang sangat meyakinkan.',
  11: 'Memisahkan paragraf itu seperti membagi kue: potong tepat di pergantian rasanya!',
  12: 'Perhatikan inti dan pewatas frasa — pasangan serasi biasanya punya irama yang sama.',
  13: 'Perubahan kecil cukup dicat ulang, perubahan mendasar baru layak disebut revolusi!',
  14: 'Pola dwipurwa itu kreatif: dari luhur jadi leluhur, dari tamu jadi tetamu.',
  15: 'Pasangan tetap itu solid, disisipi kata "yang" saja langsung terasa aneh!',
  16: 'Tangkap suasana utama bacaan: sejarah masa lalu selalu punya aroma historis.',
  17: 'Kalimat rumpang itu seperti lirik lagu kosong — pilih kata yang paling pas nadanya!',
  18: 'Analogi kata itu latihan peka: cari dulu jembatan hubungan yang paling presisi.',
  19: 'Sinonim terbaik bukan cuma mirip di kamus, tapi pas dipakai di kalimatnya!',
  20: 'SNBT tidak mencari yang paling panik, tetapi yang paling teliti mencoret pola!',
};

export function getSlideMotivation(
  view: 'cover' | 'workspace' | 'results',
  groupId?: string,
  questionNumber?: number
): string {
  if (view === 'cover') return COVER_MOTIVATION;
  if (view === 'results') return RESULTS_MOTIVATION;
  if (questionNumber && QUESTION_MOTIVATIONS[questionNumber]) {
    return QUESTION_MOTIVATIONS[questionNumber];
  }
  if (groupId && GROUP_MOTIVATIONS[groupId]) {
    return GROUP_MOTIVATIONS[groupId];
  }
  return 'Belajar sedikit demi sedikit, hasilnya bisa bikin orang tua senyum lebar!';
}
