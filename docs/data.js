const lessons = {
  9: {
    title: 'Tantangan dan Solusi Jejaring Kemitraan', label: 'Peta hambatan',
    intro: 'Petakan mengapa koordinasi tersendat sebelum memilih alat atau menambah mitra.',
    case: 'Studi Surat Thani melibatkan 36 organisasi pemerintah dan swasta dalam pengembangan sistem informasi MICE untuk berbagi data, termasuk informasi venue.',
    doi: '10.1080/23311975.2025.2460627', source: 'Warintarawej dkk. (2025)',
    knobs: [['Venue dengan data lengkap','%',0,100,58],['Mitra dengan penanggung jawab','%',0,100,72],['Hari menuju promosi','hari',0,60,9]],
    options: ['Tetapkan penanggung jawab data','Luncurkan promosi penuh','Mulai uji coba terbatas'],
    metrics: ['Kelengkapan','Kejelasan peran'],
    outcome: (a,b,c,i)=> a>=80&&b>=80&&c>=7 ? (i===1?'Siap untuk peluncuran dengan pemantauan.':'Data dan peran cukup siap; uji coba dapat mengurangi risiko sebelum perluasan.') : (i===1?'Tunda promosi penuh: verifikasi data dan tanggung jawab dulu.':i===0?'Prioritaskan pemilik data dan tenggat pembaruan.':'Batasi uji coba pada venue yang datanya lengkap.'),
    ask: 'Siapa yang bertanggung jawab memperbarui kapasitas venue dan kapan data diperiksa ulang?'
  },
  10: {
    title: 'Manajemen Konflik dan Kepercayaan dalam Kemitraan Pariwisata', label: 'Resolusi konflik',
    intro: 'Pilih respons ketika mitra tidak menyepakati tarif, kapasitas, atau cara berbagi informasi.',
    case: 'Lekgau dan Tichaawa mendokumentasikan pembentukan South African Events Council serta peningkatan pertukaran informasi dalam pemulihan MICE Afrika Selatan.',
    doi:'10.1080/0376835X.2024.2329556', source:'Lekgau & Tichaawa (2024)',
    knobs:[['Kesepakatan atas data','%',0,100,45],['Mitra terwakili','%',0,100,65],['Sengketa terbuka','kasus',0,20,6]],
    options:['Mediasi dengan data bersama','Putuskan sepihak','Uji aturan tarif terbatas'],
    metrics:['Kesepakatan data','Keterwakilan'],
    outcome:(a,b,c,i)=>i===1?'Keputusan sepihak belum menyelesaikan penyebab sengketa.':i===2&&(a<70||b<70)?'Sepakati data dan undang mitra yang belum terwakili sebelum uji tarif.':c>5?'Petakan sengketa, utamakan yang menghambat layanan, dan catat komitmen tertulis.':'Catat kesepakatan, pemilik tindak lanjut, dan waktu evaluasi.',
    ask:'Informasi apa yang perlu disepakati semua pihak sebelum menilai apakah tarif adil?'
  },
  11: {
    title:'Perancangan Strategi Kolaborasi dan Tata Kelola Kemitraan Pariwisata', label:'Desain tata kelola',
    intro:'Susun aturan pengambilan keputusan dan pembagian peran sebelum menjalankan program bersama.',
    case:'Penelitian desa wisata di Jawa membandingkan bagaimana gotong royong dan tata kelola berkaitan dengan kemampuan masyarakat menyesuaikan diri.',
    doi:'10.1080/23311886.2025.2572348', source:'Studi tata kelola desa wisata Jawa (2025)',
    knobs:[['Kelompok yang terwakili','%',0,100,60],['Peran yang sudah disepakati','%',0,100,40],['Keputusan tanpa catatan','kasus',0,20,5]],
    options:['Susun matriks peran','Serahkan semua keputusan pada satu pihak','Bentuk forum lintas mitra'],
    metrics:['Keterwakilan','Kejelasan peran'],
    outcome:(a,b,c,i)=>i===1?'Risiko keputusan tidak mencerminkan kebutuhan seluruh mitra.':a<70?'Isi kursi kelompok yang belum terwakili sebelum mengesahkan aturan.':b<70||c>3?'Tentukan pelaksana, penanggung jawab, pihak yang dikonsultasi, dan arsip keputusan.':'Uji aturan pada satu program dan evaluasi peran setelahnya.',
    ask:'Siapa yang memberi persetujuan, siapa yang menjalankan, dan siapa yang perlu diajak konsultasi?'
  },
  12: {
    title:'Evaluasi Kinerja dan Efektivitas Kemitraan Destinasi Pariwisata', label:'Evaluasi kinerja',
    intro:'Bedakan jumlah kegiatan yang terlaksana dari hasil yang ingin dicapai.',
    case:'Studi observatorium pariwisata berkelanjutan UNWTO menelaah bagaimana pemantauan dapat membantu menjembatani riset dan kebijakan.',
    doi:'10.1080/09669582.2023.2279023', source:'Studi observatorium UNWTO INSTO',
    href:'https://www.unwto.org/sustainable-development/insto',
    knobs:[['Program terlaksana','%',0,100,86],['Target hasil tercapai','%',0,100,49],['Data indikator lengkap','%',0,100,76]],
    options:['Evaluasi hasil dan bukti','Nilai dari kegiatan saja','Lengkapi data pengukuran'],
    metrics:['Kegiatan','Capaian hasil'],
    outcome:(a,b,c,i)=>i===1?'Kegiatan yang terlaksana bukan bukti bahwa tujuan kemitraan tercapai.':c<80?'Lengkapi data indikator sebelum menarik simpulan.':a-b>20?'Ada jarak besar antara kegiatan dan hasil; periksa hambatan penerapan.':'Bandingkan capaian dengan target dan catat tindak lanjut.',
    ask:'Jika 86% program berjalan tetapi hasil baru 49%, apa yang perlu ditelusuri lebih dulu?'
  },
  13: {
    title:'Evaluasi Dampak Sosial, Ekonomi, Lingkungan, dan Keberlanjutan Kemitraan Pariwisata', label:'Dampak kemitraan',
    intro:'Jangan hanya melihat pendapatan. Bandingkan manfaat bagi usaha lokal, masyarakat, dan lingkungan.',
    case:'Studi MotoGP Mandalika mengkaji dampak bagi desa wisata Lombok Tengah; Pokdarwis Sasak Ende menyampaikan kebutuhan pelatihan teknologi dan layanan tamu.',
    doi:'10.1080/23311886.2025.2516832', source:'Pattaray dkk. (2025)',
    knobs:[['Belanja ke usaha lokal','%',0,100,62],['Keterlibatan warga','%',0,100,48],['Sampah terpilah','%',0,100,35]],
    options:['Lanjutkan dengan perbaikan terukur','Perluas tanpa syarat','Tahan perluasan untuk evaluasi'],
    metrics:['Belanja lokal','Partisipasi warga'],
    outcome:(a,b,c,i)=>Math.min(a,b,c)>=70?'Ketiganya melewati ambang latihan; tetap periksa data sebelum memperluas.':i===1?'Jangan menyimpulkan dampak positif hanya dari satu aspek.':c<=Math.min(a,b)?'Utamakan pemilahan sampah; evaluasi hasil tanpa mengabaikan manfaat bagi usaha dan warga.':b<a?'Perbaiki partisipasi warga dan ukur siapa yang belum terjangkau.':'Periksa akses usaha lokal ke rantai pasok dan peluang penjualan.',
    ask:'Jika belanja lokal naik tetapi pemilahan sampah rendah, apakah program layak langsung diperluas?'
  },
  14: {
    title:'Evaluasi Tata Kelola, Akuntabilitas, dan Ketahanan Jejaring Kemitraan Pariwisata', label:'Audit jejaring',
    intro:'Periksa apakah keputusan dapat ditelusuri dan layanan tetap berjalan ketika satu mitra tidak siap.',
    case:'Studi pemulihan MICE Afrika Selatan mencatat pembentukan forum industri dan pertukaran informasi sebagai upaya kolektif merespons krisis.',
    doi:'10.1080/0376835X.2024.2329556', source:'Lekgau & Tichaawa (2024)',
    knobs:[['Keputusan tercatat','%',0,100,60],['Layanan punya mitra cadangan','%',0,100,35],['Risiko aktif tanpa pemilik','risiko',0,20,7]],
    options:['Tetapkan pemilik risiko dan cadangan','Pertahankan aturan sekarang','Uji skenario gangguan'],
    metrics:['Jejak keputusan','Cakupan cadangan'],
    outcome:(a,b,c,i)=>i===1&&(a<85||b<75||c>0)?'Aturan sekarang menyisakan celah akuntabilitas atau kelangsungan layanan.':c>0?'Tetapkan pemilik setiap risiko, lalu uji pengalihan layanan ke mitra cadangan.':b<75?'Tentukan opsi cadangan sebelum menguji kesinambungan layanan.':'Jadwalkan uji skenario dan dokumentasikan hasilnya.',
    ask:'Apa yang tetap berjalan jika mitra utama berhenti, dan siapa dapat menunjukkan alasan keputusan pengganti?'
  },
  15: {
    title:'Evaluasi Akhir, Pembaruan Strategi, dan Keberlanjutan Kemitraan Pariwisata', label:'Pembaruan strategi',
    intro:'Gunakan hasil evaluasi untuk memilih program yang layak diperluas, diperbaiki, atau ditunda.',
    case:'Studi kesiapan wisata Jakarta membandingkan 14 kecamatan dan mengusulkan enam calon lokasi percontohan, bukan melaporkan bahwa percontohan sudah dijalankan.',
    doi:'10.1080/23311886.2024.2364386', source:'Akbar dkk. (2024)',
    knobs:[['Capaian target kemitraan','%',0,100,72],['Dukungan mitra','%',0,100,64],['Kapasitas program lanjutan','%',0,100,50]],
    options:['Perluas','Perbaiki dan uji ulang','Tunda perluasan'],
    metrics:['Capaian','Dukungan mitra'],
    outcome:(a,b,c,i)=>Math.min(a,b,c)>=75?'Data simulasi mendukung perluasan bertahap dengan evaluasi rutin.':i===0?'Jangan perluas dulu: setidaknya satu syarat latihan belum mencapai ambang 75%.':i===1?'Perbaiki indikator terendah, tetapkan pemilik dan tenggat, lalu ukur kembali.':'Tunda perluasan dan sepakati bukti yang dibutuhkan untuk meninjau keputusan.',
    ask:'Bukti minimum apa yang perlu muncul agar kemitraan layak diperluas semester depan?'
  }
};
