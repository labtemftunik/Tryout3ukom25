const bankSoal = [
  {
    pertanyaan: "Sebelum pemeriksaan audiometri nada murni, teknisi menjelaskan prosedur kepada pasien. Pasien akan mendengar nada pada beberapa frekuensi melalui headphone dan menekan tombol ketika suara terdengar. Pemeriksaan difokuskan pada rentang frekuensi yang relevan secara klinis.\n\nRentang frekuensi standar yang umum diperiksa pada pure tone audiometry klinis adalah...",
    gambar: "A. 1.000 Hz-16.000 Hz",
    pilihan: [
      "B. 20 Hz-20.000 Hz",
      "C. 500 Hz-4.000 Hz saja",
      "D. 125 Hz-8.000 Hz",
      "E. 50 Hz-10.000 Hz",
      3
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Setiap pagi sebelum pelayanan audiologi dibuka, teknisi melakukan biological check. Seorang staf dengan ambang dengar yang sudah terdokumentasi diminta menjalani tes singkat untuk melihat apakah hasil hari itu menyimpang dari nilai rujukan biasanya.\n\nMakna dan tujuan biological check pada audiometer adalah...",
    gambar: "A. Mengukur bentuk gelombang dengan osiloskop",
    pilihan: [
      "B. Mengukur tegangan catu daya dengan multimeter",
      "C. Tes subjek kontrol dengan ambang dengar terdokumentasi",
      "D. Mengatur ulang software audiometer ke pengaturan pabrik",
      "E. Mengukur SPL headphone dengan artificial ear dan sound level meter",
      2
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada uji latih treadmill dengan protokol Bruce, pasien bergerak aktif sehingga sinyal ECG rentan terhadap noise otot, baseline wander, dan interferensi listrik. Teknisi memastikan pengaturan filter tetap mempertahankan informasi diagnostik, terutama analisis segmen ST.\n\nJenis pengaturan filter yang paling sesuai untuk mempertahankan kualitas ECG diagnostik saat exercise adalah...",
    gambar: "A. Bandpass diagnostik ECG sekitar 0,05-150 Hz",
    pilihan: [
      "B. High-pass filter saja dengan cut-off 150 Hz",
      "C. Low-pass filter saja dengan cut-off 0,05 Hz",
      "D. Low-pass 500 Hz agar semua noise ikut terekam",
      "E. Notch 50 Hz saja tanpa filter lain",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Sebelum stress test, teknisi membersihkan kulit pasien dengan alkohol, melakukan light abrasion, dan memasang elektroda dengan tekanan merata. Tindakan ini dilakukan agar impedansi elektroda-kulit rendah, terutama karena pasien akan berkeringat dan bergerak di treadmill.\n\nNilai impedansi elektroda-kulit yang direkomendasikan untuk kualitas sinyal ECG yang baik adalah...",
    gambar: "A. <100 kOhm per elektroda",
    pilihan: [
      "B. <5 kOhm per elektroda pada 10 Hz",
      "C. <1 kOhm per elektroda",
      "D. <20 kOhm per elektroda",
      "E. <100 ohm per elektroda",
      1
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi EEG menjelaskan kepada mahasiswa bahwa sinyal EEG jauh lebih kecil dibanding ECG. Karena itu, amplifier EEG memerlukan gain tinggi, noise rendah, dan CMRR baik agar aktivitas otak tidak tertutup noise lingkungan.\n\nAmplitudo sinyal EEG normal pada orang dewasa saat istirahat umumnya berkisar...",
    gambar: "A. 100-500 milivolt",
    pilihan: [
      "B. 0,5-5 milivolt",
      "C. 5-50 milivolt",
      "D. 1-5 mikrovolt",
      "E. 10-100 mikrovolt",
      4
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada pemeriksaan EEG pasien epilepsi, teknisi menandai posisi elektroda menggunakan sistem internasional 10-20. Ia mengukur jarak nasion-inion dan jarak antar titik preauricular agar posisi elektroda proporsional terhadap ukuran kepala pasien.\n\nAngka 10 dan 20 dalam sistem 10-20 mengacu pada...",
    gambar: "A. Durasi rekaman 10-20 menit",
    pilihan: [
      "B. Persentase jarak elektroda dari ukuran kepala",
      "C. Frekuensi gelombang EEG 10-20 Hz",
      "D. Tegangan kalibrasi 10 mV dan 20 mV",
      "E. Jumlah elektroda minimum dan maksimum",
      1
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Dokter saraf melakukan nerve conduction study pada pasien dengan keluhan baal dan kelemahan tangan kanan. Saraf median distimulasi pada dua titik berbeda, lalu respons otot thenar direkam. Teknisi membantu memasukkan jarak antartitik stimulasi dan latensi respons ke sistem.\n\nKecepatan hantar saraf atau nerve conduction velocity dihitung dari...",
    gambar: "A. Jarak stimulasi dibagi selisih latensi respons",
    pilihan: [
      "B. Frekuensi EMG saat kontraksi maksimal",
      "C. Durasi motor unit action potential",
      "D. Jumlah motor unit yang aktif saat kontraksi ringan",
      "E. Amplitudo puncak CMAP pada stimulasi proksimal saja",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada needle EMG otot tibialis anterior, dokter meminta pasien relaksasi penuh setelah jarum tidak lagi digerakkan. Teknisi memperhatikan layar untuk membedakan aktivitas normal saat jarum dimasukkan dengan aktivitas spontan patologis saat otot istirahat.\n\nPola yang diharapkan pada otot normal saat istirahat penuh adalah...",
    gambar: "A. Fibrillation potentials terus-menerus",
    pilihan: [
      "B. Positive sharp waves menetap",
      "C. Electrical silence setelah insertional activity berhenti",
      "D. Fasciculation potential yang terus menerus dan teratur",
      "E. MUAP ritmik 10-15 Hz seperti detak jantung",
      2
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pasien 48 tahun mengeluh jantung berdebar hilang timbul, terutama saat bekerja. ECG singkat di IGD berulang kali normal. Dokter meminta pemasangan Holter 24 jam agar kejadian aritmia yang tidak muncul saat pemeriksaan singkat dapat terekam.\n\nKeunggulan utama Holter monitor untuk kasus tersebut adalah...",
    gambar: "A. Resolusi sinyalnya 100 kali ECG standar",
    pilihan: [
      "B. Merekam 18 lead atau lebih secara serentak",
      "C. Tidak memerlukan elektroda permukaan",
      "D. Merekam ECG kontinu selama aktivitas harian pasien",
      "E. Langsung memberi terapi listrik saat aritmia muncul",
      3
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Setelah pasien mengembalikan Holter 24 jam, teknisi menemukan banyak segmen penuh motion artifact dan baseline tidak stabil, terutama saat pasien berjalan. Dokter kesulitan menafsirkan hasil karena sinyal sering terganggu.\n\nTindakan paling efektif untuk mencegah masalah serupa pada pemasangan Holter berikutnya adalah...",
    gambar: "A. Memperpanjang durasi rekaman menjadi 48 jam tanpa memperbaiki pemasangan",
    pilihan: [
      "B. Melarang pasien beraktivitas selama 24 jam",
      "C. Persiapan kulit optimal dan elektroda adhesif berkualitas",
      "D. Menurunkan gain internal agar noise tidak terlihat",
      "E. Mengganti seluruh unit Holter dengan tipe terbaru",
      2
    ],
    jawaban: NaN
  },
  {
    pertanyaan: " Defibrillator baru ditempatkan di troli emergency IGD. Teknisi diminta memastikan alat siap untuk kondisi henti jantung. Pemeriksaan instalasi awal yang paling tepat adalah...",
    gambar: "A. Cek daya, baterai, pad, kabel ECG, mode, self-test, dan discharge",
    pilihan: [
      "B. Menonaktifkan alarm baterai rendah agar tidak mengganggu ruang IGD",
      "C. Meletakkan alat di troli tanpa menyambungkan ke listrik karena baterai baru selalu penuh",
      "D. Mengunci semua tombol energi agar tidak berubah",
      "E. Menyimpan pad defibrillator terpisah di gudang agar tidak kedaluwarsa",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Dalam checklist harian defibrillator, teknisi menemukan baterai hanya 20%, pad defibrillator sudah kedaluwarsa, dan kertas printer habis. Tindakan pemeliharaan yang benar adalah...",
    gambar: "A. Tetap menyatakan alat siap pakai karena energi defibrilasi berasal dari kapasitor, bukan baterai",
    pilihan: [
      "B. Menyimpan defibrillator dalam keadaan mati total agar baterai tidak berkurang",
      "C. Ganti pad, isi baterai/kertas, jalankan self-test, dan beri label",
      "D. Menghapus tanggal kedaluwarsa pad agar bisa digunakan sampai habis",
      "E. Melepas printer karena tidak memengaruhi keselamatan pasien",
      2
    ],
    jawaban: NaN
  },
  {
    pertanyaan: " Defibrillator tidak dapat mengisi energi sampai 200 J. Saat tombol charge ditekan, indikator baterai turun drastis lalu alat mati. Ketika disambungkan ke AC, alat dapat menyala tetapi proses charge tetap gagal. Kemungkinan kerusakan yang perlu diprioritaskan adalah...",
    gambar: "A. Uji baterai, rangkaian charging, dan kapasitor energi",
    pilihan: [
      "B. Kabel ECG lead II terbalik sehingga kapasitor tidak bisa mengisi",
      "C. Kertas printer habis sehingga energi tidak dapat tersimpan",
      "D. Pad defibrillator terlalu baru sehingga impedansi rendah",
      "E. Mode sinkronisasi aktif sehingga alat selalu mati",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: " Teknisi mengkalibrasi defibrillator menggunakan defibrillator analyzer. Energi diset 200 J dan energi yang terbaca 174 J. Batas toleransi yang digunakan adalah ±15% dari energi setting. Evaluasi yang benar adalah...",
    gambar: "A. Lulus karena selisih 26 J masih dalam batas ±30 J",
    pilihan: [
      "B. Gagal karena toleransi defibrillator adalah 0 J",
      "C. Lulus karena energi di bawah setting selalu lebih aman",
      "D. Gagal karena semua selisih lebih dari 10 J tidak boleh diterima",
      "E. Tidak dapat dievaluasi karena analyzer hanya untuk ECG",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Baby incubator baru akan ditempatkan di NICU. Ruangan memiliki AC, jendela yang mendapat sinar matahari pagi, dan beberapa stop kontak dekat wastafel. Lokasi instalasi yang paling tepat adalah...",
    gambar: "A. Tepat di samping wastafel agar mudah membersihkan chamber saat bayi berada di dalam",
    pilihan: [
      "B. Dekat semburan AC agar suhu chamber cepat turun saat terlalu panas",
      "C. Tempat datar, stabil, bebas AC langsung, air, panas, dan grounded",
      "D. Di bawah sinar matahari langsung agar bayi lebih hangat",
      "E. Di koridor NICU agar mudah dipindahkan antar ruangan",
      2
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada pemeliharaan baby incubator, teknisi menemukan filter udara intake sangat kotor dan kipas chamber berdebu. Apa dampak paling penting jika kondisi ini dibiarkan?",
    gambar: "A. Tidak ada dampak karena pemanas tetap bisa menyala",
    pilihan: [
      "B. Kelembapan menjadi 100% sehingga bayi lebih aman",
      "C. Alarm skin probe otomatis nonaktif",
      "D. Suhu bayi selalu menjadi lebih rendah sehingga tidak mungkin hipertermia",
      "E. Suhu tidak merata, kontaminasi meningkat, heater bekerja berat",
      4
    ],
    jawaban: NaN
  },
  {
    pertanyaan: " Inkubator menunjukkan suhu chamber 34,0°C, tetapi termometer standar di tengah chamber menunjukkan 36,0°C. Alarm tidak berbunyi dan heater tampak bekerja terus. Kemungkinan masalah yang paling perlu diperiksa adalah...",
    gambar: "A. Kasur bayi terlalu empuk sehingga suhu naik",
    pilihan: [
      "B. Roda inkubator terkunci sehingga sensor tidak bekerja",
      "C. Kabel power terlalu panjang sehingga suhu aktual lebih tinggi",
      "D. Lampu ruangan terlalu redup sehingga suhu terbaca salah",
      "E. Sensor suhu chamber atau rangkaian pembacanya mengalami drift",
      4
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi melakukan kalibrasi baby incubator pada setting 35°C. Setelah stabil 30 menit, pengukuran standar di lima titik chamber adalah 35,2°C; 35,4°C; 35,3°C; 36,4°C; dan 35,1°C. Hal yang perlu dicermati dari hasil ini adalah...",
    gambar: "A. Suhu yang lebih tinggi selalu baik untuk neonatus",
    pilihan: [
      "B. Perlu evaluasi uniformitas suhu dan sirkulasi udara chamber",
      "C. Kalibrasi inkubator tidak perlu menunggu stabil",
      "D. Semua hasil otomatis lulus karena tidak ada nilai di bawah 35°C",
      "E. Kalibrasi hanya perlu satu titik sehingga empat titik lain diabaikan",
      1
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Mesin hemodialisa baru akan dipasang di unit HD. Teknisi harus memastikan prasyarat instalasi sebelum alat digunakan. Prasyarat paling penting adalah...",
    gambar: "A. Pastikan air RO, drainase, grounding, konsentrat, flow, uji fungsi",
    pilihan: [
      "B. Menggunakan air sumur langsung karena akan bercampur dengan konsentrat",
      "C. Mesin cukup disambungkan ke listrik tanpa memerlukan air khusus",
      "D. Mengabaikan grounding karena pasien tidak menyentuh mesin secara langsung",
      "E. Menempatkan mesin di ruangan tanpa drainase agar lebih steril",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: " Setelah beberapa sesi HD, teknisi melihat riwayat disinfeksi mesin sering terlewat pada shift malam. Risiko utama jika pemeliharaan disinfeksi jalur hidrolik diabaikan adalah...",
    gambar: "A. Tidak ada risiko karena darah tidak menyentuh jalur dialisat",
    pilihan: [
      "B. Biofilm meningkat dan pasien berisiko reaksi pirogenik",
      "C. Hanya layar mesin menjadi buram",
      "D. Konsentrat dialysate menjadi lebih hemat",
      "E. Tekanan darah pasien otomatis lebih stabil",
      1
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Laboratory incubator akan dipasang di laboratorium mikrobiologi untuk inkubasi kultur pada 35-37 derajat Celsius. Ruangan memiliki beberapa alat panas dan rak yang menempel rapat ke dinding.\nSyarat instalasi yang paling tepat adalah...",
    gambar: "A. Menempelkan sisi belakang ke dinding",
    pilihan: [
      "B. Memberi jarak ventilasi yang cukup",
      "C. Menempatkan di dekat autoklaf panas",
      "D. Membuka pintu saat pemanasan awal",
      "E. Memasang di bawah sinar matahari",
      1
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi melakukan pemeliharaan berkala incubator. Pada chamber ditemukan tumpahan media kultur yang mengering, rak berdebu, dan gasket pintu mulai kotor sehingga pintu terasa kurang rapat.\nTindakan pemeliharaan yang paling tepat adalah...",
    gambar: "A. Meningkatkan setpoint agar kuman mati",
    pilihan: [
      "B. Menutup tumpahan dengan aluminium foil",
      "C. Membersihkan chamber, rak, dan gasket",
      "D. Melepas kipas sirkulasi permanen",
      "E. Mengunci pintu agar tidak dibuka",
      2
    ],
    jawaban: NaN
  },
  {
    pertanyaan: " Incubator menampilkan 37 derajat Celsius pada panel, tetapi thermometer acuan di chamber menunjukkan 33 derajat Celsius. Pintu tertutup rapat dan beban sampel normal. Kipas terdengar lemah.\nPemeriksaan teknis yang paling tepat adalah...",
    gambar: "A. Sensor suhu, heater, dan kipas",
    pilihan: [
      "B. Volume media kultur tiap tabung",
      "C. Warna indikator pada tabung sampel",
      "D. Jenis label pada cawan petri",
      "E. Ketinggian rak laboratorium",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Untuk menjamin validitas inkubasi kultur, teknisi diminta melakukan kalibrasi dan pemetaan suhu incubator pada setpoint kerja 37 derajat Celsius.\nPendekatan kalibrasi yang paling benar adalah...",
    gambar: "A. Mengukur hanya satu titik dekat pintu",
    pilihan: [
      "B. Mengecek suhu saat pintu masih terbuka",
      "C. Menaruh sensor di luar chamber",
      "D. Melakukan mapping beberapa titik stabil",
      "E. Menggunakan rasa hangat sebagai acuan",
      3
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Spektrofotometer UV-Vis baru dipasang di laboratorium kimia klinik. Teknisi harus memastikan kondisi lingkungan dan persiapan awal sebelum alat dipakai untuk pemeriksaan absorbansi.\nLangkah instalasi awal yang paling tepat adalah...",
    gambar: "A. Menempatkan alat dekat wastafel terbuka",
    pilihan: [
      "B. Menggunakan stopkontak tanpa grounding",
      "C. Memakai kuvet basah dari luar",
      "D. Menyalakan alat tanpa warm-up",
      "E. Meletakkan pada meja stabil dan warm-up",
      4
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Hasil absorbansi beberapa sampel tiba-tiba tidak konsisten. Teknisi menemukan bekas sidik jari pada dinding kuvet dan debu pada area cuvette holder.\nPemeliharaan yang paling tepat adalah...",
    gambar: "A. Mengganti semua reagen pemeriksaan",
    pilihan: [
      "B. Membersihkan kuvet dan holder optik",
      "C. Menurunkan panjang gelombang acak",
      "D. Menambah volume sampel berlebihan",
      "E. Mematikan fungsi blanking alat",
      1
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada mode UV, alat menampilkan pesan low energy dan baseline sangat bising. Pada mode visible, pembacaan masih relatif normal. Alat menggunakan lampu deuterium untuk UV dan tungsten-halogen untuk visible.\nKomponen yang paling mungkin bermasalah adalah...",
    gambar: "A. Motor centrifuge laboratorium",
    pilihan: [
      "B. Gasket pintu incubator",
      "C. Lampu deuterium atau jalurnya",
      "D. Rotor bucket stainless steel",
      "E. Heater pada water bath",
      2
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi melakukan kalibrasi spektrofotometer. Selain akurasi absorbansi, dosen meminta pengujian apakah panjang gelombang yang dipilih pada panel benar-benar sesuai dengan panjang gelombang keluaran alat.\nStandar yang paling tepat untuk uji panjang gelombang adalah...",
    gambar: "A. Filter holmium oxide tersertifikasi",
    pilihan: [
      "B. Air suling pada tabung reaksi",
      "C. Kertas lakmus merah dan biru",
      "D. Anak timbang kelas F1",
      "E. Thermometer digital acuan",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Blood warmer akan dipasang di ruang operasi untuk menghangatkan darah sebelum transfusi. Teknisi diminta menyiapkan alat dan memastikan disposable set terpasang sesuai jalur aliran.\nLangkah instalasi yang paling penting adalah...",
    gambar: "A. Memasang selang tanpa priming awal",
    pilihan: [
      "B. Menutup alarm suhu agar tidak berbunyi",
      "C. Mengatur suhu setinggi mungkin",
      "D. Memakai set kompatibel dan priming",
      "E. Meletakkan alat di lantai basah",
      3
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Setelah digunakan pada kasus perdarahan besar, permukaan blood warmer terkena sisa cairan. Perawat meminta teknisi membersihkan alat sebelum disimpan kembali.\nTindakan pemeliharaan yang paling tepat adalah...",
    gambar: "A. Merendam seluruh unit dalam disinfektan",
    pilihan: [
      "B. Menyemprot cairan langsung ke ventilasi",
      "C. Mencuci bagian listrik dengan air",
      "D. Mengeringkan tanpa proses pembersihan",
      "E. Membersihkan luar alat sesuai SOP",
      4
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Microwave diathermy dipasang di ruang fisioterapi untuk terapi pemanasan jaringan dengan frekuensi gelombang mikro. Teknisi harus menyiapkan lingkungan terapi sebelum alat digunakan.\nPersyaratan instalasi yang paling penting adalah...",
    gambar: "A. Memastikan area bebas logam, applicator stabil, dan ventilasi baik",
    pilihan: [
      "B. Menempatkan alat menempel pada dinding agar radiasi terpantul",
      "C. Menggunakan meja logam agar posisi pasien lebih kuat",
      "D. Menutup lubang ventilasi agar suara kipas tidak mengganggu",
      "E. Mengoperasikan alat dekat alat monitor agar mudah diamati",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada jadwal pemeliharaan, teknisi menemukan kabel koaksial microwave diathermy sering tertekuk tajam karena posisi penyimpanan yang salah. Konektor applicator juga tampak longgar.\nTindakan pemeliharaan yang paling tepat adalah...",
    gambar: "A. Meluruskan paksa kabel hingga tidak terlihat bengkok",
    pilihan: [
      "B. Memeriksa kabel koaksial, konektor, kipas, dan kebocoran radiasi",
      "C. Mengganti panel kontrol karena kabel luar tampak bermasalah",
      "D. Menaikkan output daya untuk mengompensasi konektor longgar",
      "E. Mengikat kabel kuat-kuat agar tidak mudah bergerak saat terapi",
      1
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Terapis melaporkan output microwave diathermy kadang muncul, kadang hilang. Saat applicator digerakkan sedikit, indikator output berubah-ubah dan terdengar bunyi kecil dari konektor.\nBagian yang paling perlu diperiksa terlebih dahulu adalah...",
    gambar: "A. Kabel koaksial dan konektor applicator yang mungkin longgar",
    pilihan: [
      "B. Kasur pasien karena dapat menyerap seluruh gelombang mikro",
      "C. Tombol timer karena selalu menjadi penyebab output hilang",
      "D. Kabel ground gedung tanpa melihat kondisi applicator",
      "E. Lampu ruangan karena cahaya dapat mengganggu indikator output",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Setelah servis, microwave diathermy harus diuji sebelum kembali digunakan. Teknisi perlu memastikan daya keluaran dan kebocoran radiasi berada dalam batas aman.\nMetode kalibrasi yang paling tepat adalah...",
    gambar: "A. Mengukur output dengan power meter/dummy load dan survey meter",
    pilihan: [
      "B. Menyentuh applicator untuk merasakan panas yang keluar",
      "C. Mengukur resistansi applicator dengan multimeter DC biasa",
      "D. Menilai intensitas berdasarkan suara kipas saat alat menyala",
      "E. Membandingkan ukuran applicator dengan unit lain sejenis",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Mesin hemodialisa baru akan dipasang di unit dialisis. Teknisi harus memastikan kebutuhan listrik, air RO, drainase, konsentrat, dan keselamatan pasien sudah sesuai sebelum commissioning.\nPemeriksaan instalasi yang paling kritis adalah...",
    gambar: "A. Memastikan suplai RO, drainase, listrik, ground, dan disinfeksi awal",
    pilihan: [
      "B. Menyalakan blood pump tanpa cairan untuk menguji putaran maksimum",
      "C. Menghubungkan konsentrat secara acak karena sensor akan menyesuaikan",
      "D. Menutup saluran drain agar dialisat tidak cepat terbuang",
      "E. Memakai air kran langsung untuk melihat reaksi sensor kualitas air",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Setelah sesi dialisis selesai, teknisi unit diminta memastikan mesin siap untuk pasien berikutnya. Jalur hidrolik mesin telah dialiri dialisat selama empat jam dan terpapar lingkungan hangat.\nPemeliharaan wajib yang paling tepat dilakukan adalah...",
    gambar: "A. Melakukan cleaning/disinfeksi jalur sesuai SOP pabrikan",
    pilihan: [
      "B. Membiarkan mesin standby agar sisa dialisat mengering sendiri",
      "C. Mengganti seluruh casing mesin setiap selesai satu pasien",
      "D. Menurunkan suhu dialisat tanpa prosedur disinfeksi tambahan",
      "E. Menghapus log alarm agar mesin tampak siap digunakan kembali",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Saat persiapan tindakan, mesin hemodialisa menampilkan alarm conductivity high setelah teknisi mengganti jeriken konsentrat. Selang konsentrat baru tampak terhubung, tetapi nilai conductivity tetap di atas batas.\nLangkah troubleshooting paling tepat adalah...",
    gambar: "A. Memeriksa jenis konsentrat, sambungan selang, mixing, dan sensor",
    pilihan: [
      "B. Menonaktifkan alarm conductivity agar tindakan dapat dimulai",
      "C. Menambah kecepatan blood pump untuk menurunkan conductivity",
      "D. Mengganti dialyzer karena dialyzer mengatur konsentrasi dialisat",
      "E. Mengurangi durasi terapi tanpa memperbaiki alarm utama",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi melakukan kalibrasi berkala mesin hemodialisa. Parameter yang diperiksa meliputi suhu dialisat, conductivity, tekanan, laju aliran dialisat, blood pump, dan ultrafiltration.\nMetode kalibrasi yang paling sesuai adalah...",
    gambar: "A. Menggunakan alat standar untuk conductivity, suhu, tekanan, dan flow",
    pilihan: [
      "B. Membandingkan suara pompa dengan mesin lain di ruang dialisis",
      "C. Menilai warna dialisat karena warna menunjukkan konsentrasi benar",
      "D. Menggunakan perasaan pasien untuk menentukan suhu dialisat",
      "E. Mengukur tegangan stop kontak saja karena mesin sudah digital",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "NICU menerima infant radiant warmer baru untuk stabilisasi suhu bayi baru lahir. Teknisi harus menyiapkan alat di area resusitasi neonatal sebelum digunakan oleh tim klinis.\nPemeriksaan instalasi yang paling tepat adalah...",
    gambar: "A. Memastikan heater, skin probe, alarm, kasur, dan ground berfungsi",
    pilihan: [
      "B. Menempatkan alat tepat di bawah AC agar bayi cepat kering",
      "C. Menyalakan heater maksimum tanpa memeriksa sensor suhu",
      "D. Melepas pengaman samping agar akses petugas lebih luas",
      "E. Menggunakan stop kontak bertumpuk bersama alat nonmedis lain",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada pemeliharaan bulanan, teknisi menemukan reflektor radiant warmer berdebu, kabel skin probe mulai retak, dan alarm probe disconnect tidak berbunyi saat probe dilepas dari simulator.\nTindakan pemeliharaan yang paling tepat adalah...",
    gambar: "A. Membersihkan reflektor dan memperbaiki probe serta alarm sebelum pakai",
    pilihan: [
      "B. Menutup alarm karena perawat dapat melihat bayi secara langsung",
      "C. Menggunakan mode manual terus-menerus tanpa sensor kulit bayi",
      "D. Mengganti kasur bayi saja karena masalah utama ada di alas",
      "E. Menaikkan setpoint agar debu reflektor tidak memengaruhi panas",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Unit hypo/hyperthermia dipasang di kamar operasi untuk pengaturan suhu pasien melalui blanket berisi air. Sebelum digunakan, teknisi mengisi reservoir dan memasang selang. Pemeriksaan instalasi utama adalah...",
    gambar: "A. Memastikan air sesuai spesifikasi, tidak bocor, flow lancar, dan sensor suhu terbaca.",
    pilihan: [
      "B. Menggunakan air keran tanpa memperhatikan instruksi pabrikan.",
      "C. Menutup alarm suhu agar pasien tidak terganggu.",
      "D. Melepas probe suhu pasien karena blanket sudah hangat.",
      "E. Mengisi reservoir melewati batas maksimum agar panas stabil.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada pemeliharaan berkala, teknisi menemukan endapan dan warna air reservoir berubah keruh. Tindakan pemeliharaan yang paling tepat adalah...",
    gambar: "A. Menguras, membersihkan reservoir, mengganti cairan, dan menjalankan disinfeksi sesuai IFU.",
    pilihan: [
      "B. Menambah pewangi agar bau cairan hilang.",
      "C. Menaikkan suhu maksimum untuk membunuh semua mikroba.",
      "D. Membiarkan karena sistem tertutup dan tidak kontak pasien.",
      "E. Menutup selang return agar sirkulasi lebih lambat.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Unit menampilkan alarm low flow saat blanket sudah terpasang. Level cairan cukup dan pompa terdengar bekerja. Penyebab paling mungkin yang harus diperiksa adalah...",
    gambar: "A. Selang tertekuk, filter tersumbat, atau blanket mengalami hambatan aliran.",
    pilihan: [
      "B. Display terlalu terang sehingga sensor salah baca.",
      "C. Kabel power terlalu panjang dan menurunkan suhu.",
      "D. Probe suhu pasien terlalu dekat dengan kulit.",
      "E. Roda alat tidak terkunci saat digunakan.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi menguji akurasi suhu hypo/hyperthermia unit menggunakan thermometer standar pada reservoir dan outlet. Setting 37,0°C, hasil pembacaan standar 38,1°C. Tindakan yang tepat adalah...",
    gambar: "A. Mencatat error dan melakukan adjustment/servis bila melewati toleransi.",
    pilihan: [
      "B. Menggunakan alat karena selisih 1°C tidak berpengaruh.",
      "C. Menurunkan setting secara manual tanpa dokumentasi.",
      "D. Mengganti blanket sebagai satu-satunya tindakan.",
      "E. Mengukur suhu dengan tangan operator saja.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Mesin anestesi baru dipasang di kamar operasi. Teknisi menghubungkan O2, N2O, udara tekan, vaporizer, breathing circuit, dan scavenging. Pemeriksaan instalasi yang paling kritis sebelum digunakan adalah...",
    gambar: "A. Pipeline gas benar, leak test lulus, ventilator dan alarm O2 berfungsi.",
    pilihan: [
      "B. Mengisi vaporizer dengan semua jenis agen anestesi sekaligus.",
      "C. Menutup scavenging agar gas anestesi tidak keluar.",
      "D. Menghubungkan N2O ke inlet O2 jika tekanannya sama.",
      "E. Melepas sensor O2 karena gas berasal dari sentral.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada pemeriksaan harian, teknisi menemukan soda lime pada absorber CO2 berubah warna dan sebagian mengeras. Tindakan pemeliharaan yang tepat adalah...",
    gambar: "A. Mengganti soda lime dan memastikan canister terpasang rapat.",
    pilihan: [
      "B. Mengaduk soda lime lama agar warna kembali merata.",
      "C. Menutup alarm CO2 supaya tidak sering berbunyi.",
      "D. Mencuci soda lime dengan air lalu digunakan ulang.",
      "E. Mengurangi flow O2 agar absorber lebih awet.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Saat pre-use check, mesin anestesi gagal low pressure leak test. Vaporizer terpasang, breathing circuit baru, dan APL valve tertutup. Langkah perbaikan awal yang tepat adalah...",
    gambar: "A. Memeriksa sambungan circuit, canister, vaporizer seating, dan seal.",
    pilihan: [
      "B. Menaikkan tekanan pipeline O2 agar kebocoran tertutup.",
      "C. Mengabaikan hasil test jika ventilator masih bergerak.",
      "D. Menggunakan mesin pada pasien risiko rendah saja.",
      "E. Menutup ventilator exhaust secara permanen.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi memverifikasi analyzer O2 pada mesin anestesi. Saat sensor diberi udara ruangan, pembacaan menunjukkan 26% O2. Saat diberi 100% O2, pembacaan 96%. Tindakan yang tepat adalah...",
    gambar: "A. Melakukan kalibrasi dua titik atau mengganti sensor bila gagal stabil.",
    pilihan: [
      "B. Menggunakan pembacaan karena selisih masih terlihat kecil.",
      "C. Mematikan alarm O2 agar tidak mengganggu induksi.",
      "D. Mengganti flowmeter N2O sebagai penyebab utama.",
      "E. Mengatur vaporizer agar angka O2 menjadi benar.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Laser surgical unit akan digunakan di kamar operasi THT. Teknisi menyiapkan laser warning sign, kacamata pelindung sesuai panjang gelombang, smoke evacuator, dan interlock pintu. Prinsip instalasi keselamatan yang paling tepat adalah...",
    gambar: "A. Mengendalikan area laser, APD wavelength-specific, interlock, dan evakuasi asap.",
    pilihan: [
      "B. Menggunakan kacamata biasa karena sinar laser tidak selalu terlihat.",
      "C. Menyalakan laser tanpa tanda peringatan agar operasi tidak terlambat.",
      "D. Melepas footswitch karena laser dikontrol dari panel.",
      "E. Mengabaikan smoke evacuator bila suction tersedia.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada pemeliharaan laser surgical unit, output terasa tidak stabil dan fiber optik tampak memiliki ujung yang kotor. Tindakan pemeliharaan paling tepat adalah...",
    gambar: "A. Memeriksa, membersihkan, atau mengganti fiber/tip sesuai petunjuk pabrikan.",
    pilihan: [
      "B. Memotong fiber dengan gunting biasa agar ujung tampak rata.",
      "C. Menaikkan output agar kotoran pada tip terbakar sendiri.",
      "D. Menggunakan fiber sekali pakai berulang tanpa inspeksi.",
      "E. Menutup port output dengan plester bening.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi menguji suction pump dengan vacuum gauge standar. Setting -300 mmHg menghasilkan pembacaan -255 mmHg. Jika toleransi yang digunakan adalah ±10% dari nilai setting, hasil tersebut adalah...",
    gambar: "A. Gagal karena batas toleransi ±30 mmHg, sedangkan selisih 45 mmHg",
    pilihan: [
      "B. Lulus karena tekanan vakum tidak perlu akurat",
      "C. Gagal hanya jika tekanan lebih dari -300 mmHg",
      "D. Tidak dapat diuji dengan vacuum gauge",
      "E. Lulus karena selisih 45 mmHg masih di bawah 100 mmHg",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Lima bed pasien elektrik baru akan digunakan di ICU. Setelah perakitan, teknisi menghubungkan bed ke listrik dan mencoba remote. Sebelum bed dipakai pasien, pengujian instalasi yang wajib dilakukan adalah...",
    gambar: "A. Menggunakan kabel ekstensi bertumpuk agar semua bed bisa menyala bersamaan",
    pilihan: [
      "B. Menonaktifkan side rail karena menghambat akses perawat",
      "C. Periksa mekanik, aktuator, rem, side rail, baterai, dan safety listrik",
      "D. Hanya memastikan remote dapat menaikkan dan menurunkan sandaran kepala",
      "E. Melepas ground pin agar bed mudah dipindahkan antar stop kontak",
      3
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada pemeliharaan bulanan bed pasien elektrik, gerakan segmen kepala terdengar berdecit dan sedikit tersendat. Tidak ada alarm listrik. Tindakan pemeliharaan yang tepat adalah...",
    gambar: "A. Periksa engsel, pivot, aktuator, bersihkan, lumasi, dan uji beban",
    pilihan: [
      "B. Menyemprot air sabun ke semua bagian motor",
      "C. Menghapus label kapasitas beban agar bed dapat dipakai semua pasien",
      "D. Menaikkan tegangan suplai agar motor lebih kuat",
      "E. Membiarkan sampai aktuator berhenti total agar kerusakan mudah terlihat",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Bed pasien elektrik tidak dapat menaikkan segmen kaki, tetapi segmen kepala dan naik-turun bed berfungsi normal. Remote sudah diuji pada bed lain dan berfungsi. Langkah perbaikan yang paling sistematis adalah...",
    gambar: "A. Periksa konektor, kabel, limit switch, aktuator kaki, dan control box",
    pilihan: [
      "B. Mengganti seluruh bed karena satu segmen tidak bergerak",
      "C. Mengganti semua roda karena bed tidak bisa bergerak",
      "D. Mematikan semua fungsi bed agar kerusakan tidak menyebar",
      "E. Mengganti kasur karena memengaruhi gerak aktuator",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Setelah penggantian aktuator linear pada bed pasien elektrik, posisi sandaran kepala yang ditampilkan pada panel tidak sesuai dengan sudut aktual. Panel menunjukkan 30°, tetapi inclinometer standar menunjukkan 20°. Tindakan kalibrasi yang tepat adalah...",
    gambar: "A. Kalibrasi posisi/limit aktuator dan verifikasi dengan inclinometer",
    pilihan: [
      "B. Mengabaikan karena sudut bed tidak memengaruhi keselamatan pasien",
      "C. Meninggikan bed sampai sudut kepala berubah sendiri",
      "D. Mengganjal kasur agar sudut terlihat sesuai panel",
      "E. Menonaktifkan semua pembacaan sudut agar tidak ada selisih",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Pada awal sesi tindakan, warna gambar endoscopy tampak kekuningan. Dokter meminta teknisi memperbaiki tampilan warna sebelum prosedur. Prosedur kalibrasi/penyetelan yang tepat adalah...",
    gambar: "A. Melakukan white balance pada kamera menggunakan target putih.",
    pilihan: [
      "B. Mengganti insufflator karena warna dipengaruhi CO2.",
      "C. Menurunkan suction agar warna jaringan normal.",
      "D. Mengatur rem meja operasi agar kamera stabil.",
      "E. Mengganti semua trokar sebelum evaluasi gambar.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Sistem laparoscopy akan digunakan untuk kolesistektomi. Teknisi memasang insufflator CO2, kamera, light source, monitor, electrosurgical unit, dan suction-irrigation. Langkah instalasi kritis pada insufflator adalah...",
    gambar: "A. Memastikan tabung/pipeline CO2, filter, tubing, tekanan, dan alarm bekerja.",
    pilihan: [
      "B. Menggunakan oksigen sebagai gas insuflasi agar pasien lebih aman.",
      "C. Melepas filter tubing agar aliran CO2 lebih cepat.",
      "D. Mengatur tekanan intraabdomen setinggi mungkin sejak awal.",
      "E. Menghubungkan CO2 ke port suction untuk uji aliran.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Trokar dan instrumen laparoscopy reusable selesai digunakan. Ditemukan sisa jaringan pada celah mekanik dan insulation sheath terlihat terkelupas sebagian. Tindakan pemeliharaan paling tepat adalah...",
    gambar: "A. Membersihkan lumen/celah, inspeksi isolasi, dan menarik alat rusak dari layanan.",
    pilihan: [
      "B. Menyterilkan langsung karena panas autoklaf memperbaiki isolasi.",
      "C. Menutup isolasi terkelupas dengan plester operasi.",
      "D. Menggunakan alat selama ujung logam masih tajam.",
      "E. Mengabaikan sisa jaringan jika tindakan berikutnya singkat.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Saat prosedur, insufflator menunjukkan tekanan intraabdomen tinggi, tetapi abdomen pasien tidak mengembang adekuat. Flow tampak rendah. Troubleshooting teknis yang tepat adalah...",
    gambar: "A. Memeriksa tubing tertekuk, filter tersumbat, posisi Veress/trokar, dan koneksi.",
    pilihan: [
      "B. Menaikkan tekanan maksimum tanpa batas.",
      "C. Mengganti monitor karena tampilan abdomen tidak luas.",
      "D. Menutup alarm overpressure agar flow meningkat.",
      "E. Menggunakan udara ruangan sebagai pengganti CO2.",
      0
    ],
    jawaban: NaN
  },
  {
    pertanyaan: "Teknisi menguji insufflator laparoscopy dengan pressure meter dan flow analyzer. Setting tekanan 12 mmHg, alat menunjukkan 12 mmHg, tetapi standar membaca 15 mmHg. Tindakan yang tepat adalah...",
    gambar: "A. Mencatat selisih tekanan dan melakukan kalibrasi/servis bila di luar toleransi.",
    pilihan: [
      "B. Menggunakan alat karena selisih 3 mmHg tidak pernah bermakna.",
      "C. Menaikkan flow sampai tekanan standar turun sendiri.",
      "D. Mengubah brightness monitor untuk mengoreksi tekanan.",
      "E. Mengganti tabung CO2 tanpa pemeriksaan regulator.",
      0
    ],
    jawaban: NaN
  }
];