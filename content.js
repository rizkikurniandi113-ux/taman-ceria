/* =========================================================
   TAMAN CERIA — KONTEN
   Format halaman cerita: [ilustrasi emoji, teks, 'pertanyaan||jawaban' (opsional)]
   Format halaman Arab:   [teks Arab, latin, arti]
   CATATAN: sosok nabi & sahabat TIDAK digambarkan. Naskah Islami & teks Arab
   sebaiknya ditinjau ustadz/dicocokkan dengan mushaf sebelum publikasi.
   ========================================================= */

// ======================= DONGENG =======================
const DONGENG = [
 // ---- Dongeng Islami ----
 {id:'bismillah', g:'islami', title:`Bismillah, Ayo Makan!`, e:`🍚`, cc:`#FFF1D6`, pages:[
  [`👧🍚`,`Nana lapar sekali. Di meja ada nasi, ayam, dan sayur.`],
  [`🍗✋`,`Nana langsung mau makan. Eh, tunggu dulu! Kita baca apa sebelum makan?`,`Sebelum makan kita baca apa?||Bismillah!`],
  [`🤲`,`Nana berdoa: Allaahumma baarik lanaa fiimaa razaqtanaa wa qinaa 'adzaaban naar.`],
  [`✋🍚`,`Nana makan dengan tangan kanan, sambil duduk yang manis.`,`Kita makan pakai tangan apa?||Tangan kanan!`],
  [`😋🍽️`,`Nyam, nyam! Piring Nana bersih, tidak ada nasi yang tersisa.`],
  [`💛`,`Selesai makan, Nana bilang: Alhamdulillah. Terima kasih, ya Allah!`]
 ]},
 {id:'lebah', g:'islami', title:`Lebah Rajin dan Madu`, e:`🐝`, cc:`#FFF6CC`, pages:[
  [`🐝🌼`,`Bzzz, bzzz! Ini Lulu, lebah kecil yang rajin.`,`Lebah bunyinya bagaimana?||Bzzz, bzzz!`],
  [`🌸🌻🌷`,`Setiap pagi, Lulu terbang dari bunga ke bunga mengambil sari bunga.`],
  [`🐝🏠`,`Lulu membawanya pulang ke sarang. Lebah-lebah bekerja sama.`],
  [`🍯✨`,`Dari sari bunga, jadilah madu yang manis dan sehat.`],
  [`📖💛`,`Di dalam Al-Qur'an ada surat bernama An-Nahl, artinya lebah. Allah menyebut madu sebagai obat bagi manusia.`],
  [`🐝💚`,`Yuk jadi anak yang rajin dan bermanfaat, seperti lebah!`]
 ]},
 {id:'pipit', g:'islami', title:`Burung Pipit yang Bertawakal`, e:`🐦`, cc:`#E0F2FF`, pages:[
  [`🌅🐦`,`Pagi-pagi, burung pipit bangun. Perutnya kosong. Kruuuk!`],
  [`🐦🌳`,`Pipit tidak sedih. Ia terbang mencari makan sambil berkata: Allah pasti memberi rezeki.`],
  [`🐦🌾`,`Di sawah, pipit menemukan biji padi. Alhamdulillah!`],
  [`🐦💧`,`Di sungai, pipit minum air yang segar.`],
  [`🌇🐦😊`,`Sore hari, pipit pulang ke sarang dengan perut kenyang.`],
  [`💬`,`Rasulullah bersabda, kalau kita benar-benar bertawakal kepada Allah, Allah akan memberi rezeki seperti burung: pergi pagi dalam keadaan lapar, pulang sore dalam keadaan kenyang.`],
  [`💛`,`Pesan: Berusaha dan berdoa, lalu serahkan kepada Allah.`]
 ]},
 {id:'kucinghaus', g:'islami', title:`Kucing yang Kehausan`, e:`🐈`, cc:`#FFE6F2`, pages:[
  [`☀️🥵`,`Siang itu panas sekali. Dika melihat seekor kucing kecil di depan rumah.`],
  [`🐈💧`,`Kucing itu lemas. Lidahnya terjulur. Meong... kucing kehausan.`,`Kucing bilang apa?||Meong, meong!`],
  [`👦🥣`,`Dika mengambil mangkuk, lalu mengisinya dengan air bersih.`],
  [`🐈🥣`,`Slurp, slurp! Kucing minum sampai puas.`],
  [`🐈💛`,`Kucing itu mendekat dan menggosokkan kepalanya ke kaki Dika. Terima kasih, Dika!`],
  [`💬`,`Rasulullah pernah bercerita tentang orang yang memberi minum anjing yang kehausan, lalu Allah mengampuni dosanya.`],
  [`💚`,`Pesan: Allah sayang kepada orang yang menyayangi hewan.`]
 ]},
 {id:'jumat', g:'islami', title:`Hari Jumat ke Masjid`, e:`🕌`, cc:`#E6F6EA`, pages:[
  [`📅✨`,`Hari ini hari Jumat. Adi senang sekali, karena mau ke masjid bersama Ayah.`],
  [`🚿👕`,`Adi mandi, memakai baju bersih, dan memakai wewangian.`],
  [`💧`,`Sampai di masjid, Adi berwudhu dulu.`,`Sebelum shalat kita harus apa?||Berwudhu!`],
  [`🕌📢`,`Terdengar azan. Allahu Akbar, Allahu Akbar!`],
  [`🤫`,`Adi duduk tenang mendengarkan khutbah. Tidak berbicara, tidak bermain.`],
  [`🤝💛`,`Selesai shalat, Adi bersalaman dan tersenyum kepada teman-temannya.`]
 ]},
 {id:'puasa', g:'islami', title:`Puasa Pertama Rara`, e:`🌙`, cc:`#EDE9FE`, pages:[
  [`🌙⭐`,`Bulan Ramadhan datang! Rara mau belajar puasa.`],
  [`⏰🍚`,`Dini hari, Rara bangun untuk sahur bersama Ayah dan Bunda.`],
  [`☀️💪`,`Siang hari Rara haus. Tapi Rara sabar. Rara puasa sampai waktu zuhur.`,`Kalau puasa, kita harus apa?||Sabar!`],
  [`🌇🕌`,`Sore hari, Rara menunggu azan maghrib.`],
  [`🌴🥛`,`Azan berkumandang! Rara berbuka dengan kurma dan air putih.`],
  [`🎉💛`,`Rara bisa puasa setengah hari. MasyaAllah, hebat! Besok Rara mau coba lagi.`]
 ]},
 {id:'tetangga', g:'islami', title:`Kue untuk Tetangga`, e:`🍪`, cc:`#FFE9D6`, pages:[
  [`👩‍🍳🍪`,`Bunda membuat kue. Wanginya harum sekali!`],
  [`🏠🏠`,`"Ayo kita antar kue untuk tetangga," kata Bunda kepada Sasa.`],
  [`🚪✊`,`Tok, tok, tok! Sasa mengetuk pintu tetangga.`,`Kalau bertamu, kita ucapkan apa?||Assalamu'alaikum!`],
  [`😊🍪`,`"Wa'alaikumussalam," jawab Nenek tetangga. Sasa memberikan kuenya.`],
  [`💛`,`Nenek tersenyum senang. "Terima kasih, Sasa. Kamu baik sekali."`],
  [`💬`,`Rasulullah bersabda: Saling memberi hadiahlah, niscaya kalian akan saling mencintai.`]
 ]},
 {id:'jujur', g:'islami', title:`Jujur Itu Hebat`, e:`🥛`, cc:`#DDF7F4`, pages:[
  [`👦⚽`,`Dimas bermain bola di dalam rumah.`],
  [`💥🥛`,`Prang! Bola mengenai gelas. Gelasnya pecah!`],
  [`😟`,`Dimas takut. Haruskah ia bersembunyi?`],
  [`👦💬`,`Tidak! Dimas mendatangi Bunda. "Bunda, maaf. Dimas memecahkan gelas."`,`Kalau berbuat salah, kita bilang apa?||Maaf!`],
  [`🤗💛`,`Bunda memeluk Dimas. "Terima kasih sudah jujur, Nak. Lain kali main bola di luar, ya."`],
  [`⭐`,`Jujur membuat hati tenang. Allah sayang anak yang jujur.`]
 ]},
 // ---- Dongeng Seru ----
 {id:'kelinci', g:'umum', title:`Kelinci Kecil Suka Berbagi`, e:`🐰`, cc:`#FFE6F2`, pages:[
  [`🐰🌼🌷`,`Di sebuah kebun yang indah, tinggal seekor kelinci kecil bernama Cici.`,`Kelinci telinganya panjang atau pendek?||Panjaaang!`],
  [`🥕🥕🥕`,`Suatu pagi, Cici menemukan wortel besar. Wah, senangnya!`,`Ada berapa wortel? Ayo kita hitung!||Satu... dua... tiga! Ada tiga wortel!`],
  [`🐿️💭`,`Lalu Cici melihat Tupai duduk sendirian. Perut Tupai berbunyi, kruuuk... Tupai lapar.`],
  [`🐰🥕🐿️`,`"Ini untukmu, Tupai," kata Cici sambil memberikan satu wortelnya.`],
  [`🐿️😊🐰`,`Tupai tersenyum lebar. "Terima kasih, Cici!" Mereka makan bersama.`,`Kalau diberi sesuatu, kita bilang apa?||Terima kasih!`],
  [`💛✨`,`Berbagi membuat hati jadi gembira. Kamu juga suka berbagi, kan?`]
 ]},
 {id:'semut', g:'umum', title:`Semut Kecil dan Hujan`, e:`🐜`, cc:`#E6F6EA`, pages:[
  [`🐜🍞`,`Semut kecil bernama Momo membawa remah roti pulang ke sarang.`],
  [`☁️🌧️`,`Tiba-tiba langit gelap. Hujan turun!`,`Bunyi hujan bagaimana ya?||Tik, tik, tik!`],
  [`🐜😟`,`Momo kebingungan. Rotinya berat, sarangnya masih jauh.`],
  [`🐜🐜🐜`,`Teman-teman Momo datang. "Ayo kita angkat bersama!"`],
  [`🍃☂️`,`Mereka berlindung di bawah daun lebar seperti payung. Hore, tidak kehujanan!`],
  [`🏠🐜💚`,`Akhirnya semua sampai di sarang. Kalau kita saling membantu, semua jadi mudah.`]
 ]},
 {id:'gajah', g:'umum', title:`Dodo Gajah Takut Air`, e:`🐘`, cc:`#E0F2FF`, pages:[
  [`🐘🌳`,`Ini Dodo, anak gajah yang lucu.`,`Hidung gajah yang panjang namanya apa ya?||Belalai!`],
  [`🏞️🐘🐘`,`Semua gajah bermain di sungai. Byur, byur! Tapi Dodo diam saja di pinggir.`],
  [`🐘💧😟`,`"Aku takut air," kata Dodo pelan.`],
  [`🐘💞`,`Ibu gajah memeluk Dodo. "Tidak apa-apa. Kita coba pelan-pelan, ya. Ibu temani."`],
  [`🦶💧`,`Dodo mencelupkan satu kaki. Dingin! Lalu dua kaki... lalu tiga kaki...`],
  [`🐘💦✨`,`Dodo menyemprotkan air dengan belalainya. Psssh! "Ternyata seru!"`,`Kamu berani mandi juga, kan?||Hebat, kamu pemberani!`]
 ]},
 {id:'bebek', g:'umum', title:`Bebek Kecil Mencari Ibu`, e:`🦆`, cc:`#FFF6CC`, pages:[
  [`🥚🐣`,`Krak, krak! Seekor anak bebek menetas. Tapi ibunya tidak ada.`],
  [`🐣🐮`,`Anak bebek bertanya kepada sapi, "Apakah kamu ibuku?"`,`Sapi bilang apa ya?||Mooo! Bukan, aku sapi.`],
  [`🐣🐔`,`Anak bebek bertanya kepada ayam, "Apakah kamu ibuku?"`,`Ayam bilang apa ya?||Petok petok! Bukan, aku ayam.`],
  [`🐣🐸`,`Anak bebek bertanya kepada katak, "Apakah kamu ibuku?"`,`Katak bilang apa ya?||Kwok kwok! Bukan, aku katak.`],
  [`🦆💛🐣`,`Tiba-tiba terdengar suara, "Kwek, kwek!" Itu ibu bebek! "Ibu!" seru anak bebek.`],
  [`🦆🐣🐣🌊`,`Mereka berenang bersama di kolam. Anak bebek senang sekali.`]
 ]},
 {id:'gigi', g:'umum', title:`Ayo Gosok Gigi, Kiki!`, e:`🪥`, cc:`#E9FBFF`, pages:[
  [`🐱🌅`,`Selamat pagi! Kiki si kucing baru bangun tidur.`],
  [`🪥🦷`,`"Ayo gosok gigi dulu, Kiki," kata Ibu.`],
  [`🪥⬆️⬇️`,`Sikat ke atas, sikat ke bawah. Srek, srek, srek!`,`Ayo ikut gosok gigi! Srek, srek!||Pintar! Gigimu jadi bersih.`],
  [`💧😁`,`Kumur-kumur, lalu buang airnya. Gigi Kiki jadi bersih dan putih.`],
  [`🌙🪥`,`Malam hari sebelum tidur, Kiki gosok gigi lagi.`],
  [`😁✨`,`Gigi bersih, badan sehat! Kamu sudah gosok gigi hari ini?`]
 ]},
 {id:'bulan', g:'umum', title:`Bulan yang Mengantuk`, e:`🌙`, cc:`#E9E6FF`, pages:[
  [`🌅`,`Matahari pulang. Langit berubah jingga, lalu perlahan menjadi gelap.`],
  [`🌙⭐⭐`,`Bulan muncul dan menguap. Hoaaam... "Sudah waktunya tidur," kata Bulan.`],
  [`🐔💤`,`"Selamat tidur, Ayam," bisik Bulan. Ayam memejamkan matanya.`],
  [`🐱💤`,`"Selamat tidur, Kucing." Kucing meringkuk di atas bantal.`],
  [`🧸🛏️`,`Sekarang giliranmu. Peluk bonekamu, tarik selimut sampai hangat.`],
  [`🌙✨`,`Jangan lupa berdoa: Bismika Allahumma ahya wa amut. Selamat tidur, Sayang.`]
 ]}
];

// ======================= KISAH ISLAMI =======================
const ISLAMI = [
 // ---- Kisah Nabi ----
 {id:'adam', g:'nabi', title:`Nabi Adam, Manusia Pertama`, e:`🌍`, cc:`#E6F6EA`, pages:[
  [`🌍✨`,`Allah menciptakan Nabi Adam 'alaihissalam dari tanah. Beliau adalah manusia pertama.`],
  [`🐘🌳⭐`,`Allah mengajarkan kepada Nabi Adam nama-nama semua benda.`,`Ini namanya apa? Gajah! Pohon! Bintang!||Pintar! Kamu juga tahu namanya.`],
  [`🏞️🍎`,`Nabi Adam dan istrinya tinggal di surga. Allah melarang mereka mendekati satu pohon.`],
  [`🍃😟`,`Setan menggoda mereka, sampai akhirnya mereka memakan buah dari pohon itu.`],
  [`🌙✨`,`Nabi Adam dan istrinya menyesal, lalu berdoa: Rabbanaa zhalamnaa anfusanaa. Ya Tuhan kami, kami telah berbuat salah.`],
  [`💚`,`Allah Maha Pengampun. Allah menerima taubat mereka.`],
  [`💛`,`Pesan: Kalau berbuat salah, segera minta maaf dan minta ampun kepada Allah.`]
 ]},
 {id:'nuh', g:'nabi', title:`Nabi Nuh dan Kapal Besar`, e:`🚢`, cc:`#E0F2FF`, pages:[
  [`🌄`,`Dahulu kala, ada Nabi Nuh 'alaihissalam. Beliau mengajak kaumnya untuk menyembah Allah saja.`],
  [`⏳💚`,`Nabi Nuh berdakwah dengan sabar, bertahun-tahun lamanya. Tapi hanya sedikit yang mau beriman.`],
  [`🪵🔨`,`Allah memerintahkan Nabi Nuh membuat kapal yang sangat besar.`],
  [`🐘🐘🦒🦒`,`Orang-orang beriman naik ke kapal, bersama hewan-hewan yang berpasang-pasangan.`,`Ada hewan apa saja ya?||Ada gajah, ada jerapah!`],
  [`🌧️🌊🌊`,`Lalu hujan turun sangat deras, dan banjir besar menutupi bumi.`],
  [`🚢⛰️`,`Dengan izin Allah, kapal berlayar dengan selamat dan berlabuh di Bukit Judi.`],
  [`💚`,`Pesan: Nabi Nuh selalu sabar dan taat kepada Allah. Kita juga, yuk!`]
 ]},
 {id:'saleh', g:'nabi', title:`Nabi Saleh dan Unta`, e:`🐪`, cc:`#FFF1D6`, pages:[
  [`⛰️🏠`,`Kaum Tsamud pandai memahat gunung menjadi rumah-rumah yang megah.`],
  [`🌄`,`Allah mengutus Nabi Saleh 'alaihissalam untuk mengajak mereka menyembah Allah.`],
  [`🐪✨`,`Allah memberikan seekor unta betina sebagai tanda kebesaran-Nya.`,`Unta punya punuk di mana?||Di punggungnya!`],
  [`💧🐪`,`Nabi Saleh berpesan: Biarkan unta ini minum pada gilirannya, dan jangan menyakitinya.`],
  [`😠`,`Tapi orang-orang yang ingkar tidak mau mendengar. Mereka menyakiti unta itu.`],
  [`🌍💥`,`Allah pun menghukum mereka. Nabi Saleh dan orang-orang beriman diselamatkan.`],
  [`💚`,`Pesan: Taatlah kepada Allah dan sayangi hewan.`]
 ]},
 {id:'ibrahim', g:'nabi', title:`Nabi Ibrahim dan Api`, e:`🔥`, cc:`#FFE9D6`, pages:[
  [`⭐🌙☀️`,`Nabi Ibrahim 'alaihissalam memandang bintang, bulan, dan matahari. Semuanya terbenam dan menghilang.`,`Bintang ada di mana ya?||Di langit!`],
  [`🌍✨`,`Nabi Ibrahim yakin, Tuhannya adalah Allah, yang menciptakan langit dan bumi.`],
  [`🗿🚫`,`Kaumnya menyembah patung. Nabi Ibrahim mengajak mereka menyembah Allah saja.`],
  [`🔥🔥🔥`,`Kaumnya marah, lalu melemparkan Nabi Ibrahim ke dalam api yang sangat besar.`],
  [`❄️🌸`,`Allah berfirman: Wahai api, jadilah dingin dan keselamatan bagi Ibrahim!`],
  [`🌿💚`,`Api tidak membakar Nabi Ibrahim sedikit pun. Allah melindungi beliau.`],
  [`💚`,`Pesan: Allah selalu menjaga orang yang beriman.`]
 ]},
 {id:'ismail', g:'nabi', title:`Nabi Ismail dan Air Zamzam`, e:`💧`, cc:`#DDF7F4`, pages:[
  [`🏜️`,`Atas perintah Allah, Nabi Ibrahim mengantar istrinya, Hajar, dan bayi Ismail ke lembah yang kering di Makkah.`],
  [`💬💚`,`Hajar bertanya, "Apakah Allah yang memerintahkan ini?" "Ya," jawab Nabi Ibrahim. "Kalau begitu, Allah tidak akan menelantarkan kami."`],
  [`☀️🍼`,`Lama-lama bekal air habis. Bayi Ismail menangis kehausan.`],
  [`⛰️🏃⛰️`,`Hajar berlari-lari kecil di antara bukit Shafa dan Marwah, mencari air. Tujuh kali bolak-balik!`,`Ayo hitung sampai tujuh!||Satu, dua, tiga, empat, lima, enam, tujuh!`],
  [`💧✨`,`Dengan izin Allah, air memancar dari tanah di dekat bayi Ismail. Itulah air Zamzam!`],
  [`🕋💧`,`Sampai sekarang, air Zamzam masih mengalir di Makkah.`],
  [`💛`,`Pesan: Berusaha sekuat tenaga dan percaya kepada Allah.`]
 ]},
 {id:'yusuf', g:'nabi', title:`Nabi Yusuf yang Pemaaf`, e:`🌟`, cc:`#FFF6CC`, pages:[
  [`⭐⭐⭐☀️🌙`,`Waktu kecil, Nabi Yusuf 'alaihissalam bermimpi melihat sebelas bintang, matahari, dan bulan bersujud kepadanya.`,`Berapa bintang dalam mimpi Nabi Yusuf?||Sebelas bintang!`],
  [`🕳️`,`Saudara-saudaranya iri. Mereka memasukkan Yusuf ke dalam sumur.`],
  [`🐪🐪`,`Allah menolong. Rombongan pedagang menemukan Yusuf dan membawanya ke Mesir.`],
  [`🌾🏛️`,`Nabi Yusuf tumbuh menjadi orang yang jujur dan bijaksana. Beliau dipercaya mengurus persediaan makanan negeri Mesir.`],
  [`🌾🐪`,`Suatu hari, saudara-saudaranya datang meminta makanan. Mereka tidak mengenali Yusuf.`],
  [`💞`,`Nabi Yusuf memaafkan mereka semua. Keluarganya pun berkumpul kembali.`],
  [`💛`,`Pesan: Memaafkan itu mulia. Yuk jadi anak pemaaf!`]
 ]},
 {id:'ayyub', g:'nabi', title:`Nabi Ayyub yang Sabar`, e:`🌱`, cc:`#E6F6EA`, pages:[
  [`🏡🐑🌾`,`Nabi Ayyub 'alaihissalam dulu kaya. Beliau punya banyak ternak, kebun, dan keluarga.`],
  [`🍂`,`Lalu Allah mengujinya. Hartanya hilang, dan beliau sakit sangat lama.`],
  [`💚`,`Nabi Ayyub tetap sabar. Beliau tidak mengeluh dan terus bersyukur kepada Allah.`],
  [`🌙✨`,`Nabi Ayyub berdoa: Ya Allah, aku ditimpa penyakit, dan Engkau Maha Penyayang di antara semua penyayang.`],
  [`🦶💧`,`Allah memerintahkan beliau menghentakkan kakinya ke tanah. Keluarlah mata air yang sejuk untuk mandi dan minum.`],
  [`🌸😊`,`Nabi Ayyub pun sembuh. Allah mengembalikan keluarga dan hartanya, bahkan lebih banyak.`],
  [`💛`,`Pesan: Kalau sedang sakit atau sedih, sabar dan berdoa kepada Allah.`]
 ]},
 {id:'musa', g:'nabi', title:`Bayi Musa di Sungai Nil`, e:`🧺`, cc:`#DDF7F4`, pages:[
  [`🏛️`,`Dahulu, negeri Mesir dipimpin raja yang zalim bernama Firaun.`],
  [`🧺💛`,`Allah mengilhamkan kepada ibu Nabi Musa agar meletakkan bayinya di dalam peti.`],
  [`🌊🧺`,`Peti itu dihanyutkan di Sungai Nil. Kakak Musa mengikutinya diam-diam dari tepi sungai.`,`Peti itu mengapung di mana ya?||Di sungai!`],
  [`🏛️🧺`,`Peti itu ditemukan keluarga Firaun. Istri Firaun menyayangi bayi itu.`],
  [`🍼🚫`,`Bayi Musa tidak mau menyusu kepada siapa pun. Kakaknya berkata, "Aku tahu siapa yang bisa merawatnya."`],
  [`🏠💞`,`Akhirnya bayi Musa kembali kepada ibunya sendiri, sesuai janji Allah.`],
  [`💙`,`Pesan: Janji Allah selalu benar.`]
 ]},
 {id:'daud', g:'nabi', title:`Nabi Daud yang Bersuara Merdu`, e:`🎵`, cc:`#EDE9FE`, pages:[
  [`💪`,`Waktu muda, Daud berani melawan Jalut yang besar dan sombong. Dengan izin Allah, Daud menang.`],
  [`👑`,`Kemudian Allah menjadikan Daud 'alaihissalam seorang nabi dan raja.`],
  [`🎵✨`,`Suara Nabi Daud sangat merdu ketika memuji Allah.`],
  [`⛰️🐦🐦`,`Gunung-gunung dan burung-burung ikut bertasbih bersama Nabi Daud. Subhanallah!`,`Ayo kita ucapkan: Subhanallah!||Subhanallah! Maha Suci Allah.`],
  [`⚙️🔥`,`Allah juga melunakkan besi untuk Nabi Daud, sehingga beliau bisa membuat baju besi.`],
  [`💛`,`Pesan: Gunakan suara kita untuk memuji Allah dan berkata baik.`]
 ]},
 {id:'sulaiman', g:'nabi', title:`Nabi Sulaiman dan Semut`, e:`🐜`, cc:`#E6F6EA`, pages:[
  [`🐦🐜✨`,`Nabi Sulaiman 'alaihissalam adalah raja yang diberi kelebihan oleh Allah: beliau memahami bahasa hewan.`],
  [`⛰️🚶`,`Suatu hari, Nabi Sulaiman dan pasukannya berjalan melewati lembah semut.`],
  [`🐜📣`,`Seekor semut berseru: "Hai semut-semut, masuklah ke sarang kalian, agar tidak terinjak tanpa mereka sadari!"`,`Semut itu kecil atau besar?||Kecil sekali!`],
  [`🐜🐜🐜🕳️`,`Semua semut cepat-cepat masuk ke sarangnya.`],
  [`💛✨`,`Nabi Sulaiman mendengarnya dan tersenyum. Beliau bersyukur kepada Allah atas nikmat-Nya.`],
  [`🐜💚`,`Pesan: Sayangi hewan, sekecil apa pun.`]
 ]},
 {id:'yunus', g:'nabi', title:`Nabi Yunus dan Ikan Besar`, e:`🐋`, cc:`#DDF7F4`, pages:[
  [`🏘️`,`Nabi Yunus 'alaihissalam diutus kepada sebuah kaum, tapi mereka tidak mau beriman.`],
  [`⛵🌊`,`Nabi Yunus pun pergi meninggalkan mereka dan naik sebuah kapal.`],
  [`🌊🐋`,`Di tengah laut, Nabi Yunus jatuh ke laut dan ditelan oleh ikan yang sangat besar.`,`Ikannya besar atau kecil?||Besaaar sekali!`],
  [`🌑✨`,`Di dalam perut ikan yang gelap, Nabi Yunus berdoa: Laa ilaaha illaa anta, subhaanaka, innii kuntu minazh zhaalimiin.`],
  [`🏝️☀️`,`Allah mendengar doanya. Ikan besar mengeluarkan Nabi Yunus ke tepi pantai.`],
  [`🌿🍃`,`Allah menumbuhkan pohon labu untuk menaungi beliau.`],
  [`💙`,`Pesan: Kalau kita berbuat salah, segera minta ampun kepada Allah.`]
 ]},
 {id:'isa', g:'nabi', title:`Nabi Isa Berbicara Saat Bayi`, e:`⭐`, cc:`#E0F2FF`, pages:[
  [`🌴⭐`,`Maryam adalah perempuan salehah yang rajin beribadah. Dengan kehendak Allah, beliau melahirkan bayi bernama Isa.`],
  [`🏘️❓`,`Orang-orang heran dan bertanya-tanya kepada Maryam.`],
  [`👉🍼`,`Maryam tidak menjawab. Beliau hanya menunjuk ke arah bayinya.`],
  [`✨💬`,`Dengan izin Allah, bayi Isa berbicara: "Sesungguhnya aku hamba Allah. Dia memberiku Kitab dan menjadikanku seorang nabi."`,`Bayi biasanya bisa bicara tidak?||Tidak! Ini mukjizat dari Allah.`],
  [`🌟`,`Ketika dewasa, Nabi Isa 'alaihissalam menyembuhkan orang sakit, dengan izin Allah.`],
  [`💛`,`Pesan: Semua keajaiban terjadi karena izin Allah.`]
 ]},
 {id:'lahir', g:'nabi', title:`Kelahiran Nabi Muhammad`, e:`🌙`, cc:`#FFF1D6`, pages:[
  [`🏜️🌙`,`Nabi Muhammad shallallahu 'alaihi wa sallam lahir di kota Makkah, pada bulan Rabiul Awal, di Tahun Gajah.`],
  [`💐`,`Ayah beliau, Abdullah, sudah wafat sebelum beliau lahir. Ibunya bernama Aminah.`],
  [`🏕️🐑`,`Waktu bayi, beliau disusui oleh Halimah di sebuah desa yang udaranya segar.`],
  [`🐑🐑`,`Di sana Muhammad kecil tumbuh sehat dan ikut menggembalakan kambing.`,`Kambing bilang apa?||Mbeeek!`],
  [`🏠💞`,`Setelah ibunya wafat, beliau diasuh kakeknya, Abdul Muthalib, lalu pamannya, Abu Thalib.`],
  [`💛`,`Pesan: Sayangi anak yatim, seperti Allah menyayangi Nabi Muhammad.`]
 ]},
 {id:'alamin', g:'nabi', title:`Al-Amin, yang Bisa Dipercaya`, e:`🕋`, cc:`#FFF1D6`, pages:[
  [`🏜️🌙`,`Sejak muda, Nabi Muhammad shallallahu 'alaihi wa sallam dikenal sangat jujur.`],
  [`🤝`,`Penduduk Makkah memanggil beliau Al-Amin, artinya orang yang bisa dipercaya.`],
  [`🕋🪨`,`Suatu hari Ka'bah diperbaiki. Para pemimpin suku berebut ingin meletakkan Hajar Aswad.`],
  [`🚪`,`Mereka sepakat, orang pertama yang datang akan menjadi penengah. Ternyata yang datang adalah Muhammad!`],
  [`🟫🪨`,`Beliau membentangkan kain, meletakkan batu di tengahnya, lalu setiap pemimpin memegang ujung kain.`],
  [`🕋✨`,`Semua mengangkat bersama-sama. Tidak ada lagi yang bertengkar.`],
  [`💛`,`Pesan: Jadilah anak yang jujur dan suka mendamaikan.`]
 ]},
 {id:'sayanganak', g:'nabi', title:`Rasulullah Sayang Anak-anak`, e:`💞`, cc:`#FFE6F2`, pages:[
  [`💞`,`Nabi Muhammad shallallahu 'alaihi wa sallam sangat menyayangi anak-anak.`],
  [`🌷🌷`,`Beliau suka mencium dan memeluk cucunya, Hasan dan Husain.`],
  [`❓`,`Seorang laki-laki heran. Ia berkata, "Aku punya sepuluh anak, tapi belum pernah mencium satu pun."`],
  [`💬`,`Rasulullah bersabda: "Siapa yang tidak menyayangi, tidak akan disayangi."`],
  [`🤗💛`,`Pesan: Yuk saling menyayangi!`,`Sudah peluk Ayah dan Bunda hari ini?||Ayo peluk sekarang!`]
 ]},
 // ---- Kisah Sahabat ----
 {id:'khadijah', g:'sahabat', title:`Khadijah, Istri yang Setia`, e:`🌹`, cc:`#FFE6F2`, pages:[
  [`🐪💰`,`Khadijah radhiyallahu 'anha adalah pedagang yang jujur dan dermawan di kota Makkah.`],
  [`💍`,`Beliau menikah dengan Nabi Muhammad, dan mereka hidup penuh kasih sayang.`],
  [`⛰️🌙`,`Suatu malam, Rasulullah pulang dari Gua Hira dalam keadaan gemetar setelah menerima wahyu pertama.`],
  [`🧣💛`,`Khadijah menyelimuti beliau dan berkata: "Allah tidak akan menghinakanmu. Engkau selalu menyambung silaturahim dan menolong orang."`],
  [`⭐`,`Khadijah adalah orang pertama yang beriman kepada Rasulullah.`],
  [`💛`,`Pesan: Selalu dukung dan hibur keluarga yang sedang kesusahan.`]
 ]},
 {id:'abubakar', g:'sahabat', title:`Abu Bakar yang Dermawan`, e:`🎁`, cc:`#FFE9D6`, pages:[
  [`🌴`,`Abu Bakar Ash-Shiddiq radhiyallahu 'anhu adalah sahabat terdekat Rasulullah.`],
  [`💬✅`,`Beliau selalu membenarkan Rasulullah, karena itu beliau dijuluki Ash-Shiddiq.`],
  [`📣`,`Suatu hari, Rasulullah mengajak para sahabat untuk bersedekah.`],
  [`👜`,`Umar bin Khattab datang membawa setengah dari hartanya.`],
  [`👜👜👜`,`Lalu Abu Bakar datang membawa seluruh hartanya!`],
  [`❓`,`Rasulullah bertanya, "Apa yang kau tinggalkan untuk keluargamu?" Abu Bakar menjawab, "Aku tinggalkan untuk mereka Allah dan Rasul-Nya."`],
  [`🎁💚`,`Pesan: Yuk, gemar bersedekah dan berbagi dengan ikhlas.`]
 ]},
 {id:'umar', g:'sahabat', title:`Umar dan Gadis Penjual Susu`, e:`🥛`, cc:`#F5F5F5`, pages:[
  [`🌙🏘️`,`Umar bin Khattab radhiyallahu 'anhu adalah khalifah yang suka berkeliling kota pada malam hari, melihat keadaan rakyatnya.`],
  [`🏠👂`,`Suatu malam, beliau mendengar percakapan seorang ibu dan anak gadisnya, penjual susu.`],
  [`🥛💧`,`Sang ibu berkata, "Campurlah susu itu dengan air, supaya lebih banyak."`],
  [`🙅‍♀️`,`Gadis itu menjawab, "Khalifah Umar melarang mencampur susu dengan air."`],
  [`👀✨`,`"Khalifah tidak melihat kita," kata ibunya. Gadis itu menjawab, "Tapi Allah Maha Melihat."`,`Allah melihat kita di mana saja?||Iya! Allah Maha Melihat.`],
  [`💛`,`Umar sangat kagum dengan kejujuran gadis itu.`],
  [`⭐`,`Pesan: Tetap jujur walaupun tidak ada orang yang melihat.`]
 ]},
 {id:'ali', g:'sahabat', title:`Ali yang Pemberani`, e:`🛏️`, cc:`#E0F2FF`, pages:[
  [`👦⭐`,`Ali bin Abi Thalib radhiyallahu 'anhu sudah beriman kepada Rasulullah sejak kecil.`],
  [`🌙😠`,`Suatu malam, orang-orang jahat berencana mencelakai Rasulullah.`],
  [`🕋➡️🌴`,`Allah memerintahkan Rasulullah berhijrah ke Madinah malam itu.`],
  [`🛏️🧣`,`Ali dengan berani tidur di tempat tidur Rasulullah, memakai selimut beliau.`,`Ali berani atau takut?||Berani!`],
  [`📦🤝`,`Esok harinya, Ali mengembalikan barang-barang titipan orang kepada pemiliknya, sesuai amanah Rasulullah.`],
  [`💛`,`Pesan: Jadilah pemberani dan selalu menjaga amanah.`]
 ]},
 {id:'bilal', g:'sahabat', title:`Bilal, Sang Muazin`, e:`📢`, cc:`#E0F2FF`, pages:[
  [`💪💚`,`Bilal bin Rabah radhiyallahu 'anhu adalah sahabat yang sangat kuat imannya.`],
  [`🎵`,`Suara Bilal lantang dan indah sekali.`],
  [`🕌`,`Rasulullah memilih Bilal untuk mengumandangkan azan, memanggil orang-orang untuk shalat.`],
  [`🕌📢`,`Allahu Akbar, Allahu Akbar!`,`Kalau mendengar azan, kita mau ke mana?||Ke masjid, shalat!`],
  [`⭐`,`Bilal menjadi muazin pertama dalam Islam.`],
  [`💚`,`Pesan: Kalau mendengar azan, yuk diam dan siap-siap shalat.`]
 ]},
 {id:'utsman', g:'sahabat', title:`Utsman dan Sumur Rumah`, e:`💧`, cc:`#DDF7F4`, pages:[
  [`🏜️💧`,`Di kota Madinah ada sebuah sumur bernama Rumah. Airnya jernih dan segar.`],
  [`💰😟`,`Tapi pemiliknya menjual airnya, dan banyak orang kesulitan mendapatkan air.`],
  [`💬`,`Rasulullah bersabda, siapa yang membeli sumur Rumah untuk kaum muslimin, baginya surga.`],
  [`🤝💧`,`Utsman bin Affan radhiyallahu 'anhu pun membeli sumur itu.`],
  [`💧😊`,`Sejak itu, semua orang boleh mengambil airnya dengan gratis.`,`Air itu untuk apa saja ya?||Untuk minum, untuk mandi, untuk wudhu!`],
  [`💚`,`Pesan: Yuk berbagi untuk kebaikan banyak orang.`]
 ]},
 {id:'anas', g:'sahabat', title:`Anas, Pembantu Kecil Rasulullah`, e:`👦`, cc:`#FFF6CC`, pages:[
  [`👦💛`,`Anas bin Malik radhiyallahu 'anhu masih kecil ketika ibunya membawanya kepada Rasulullah.`],
  [`🤲`,`"Ya Rasulullah, ini Anas. Ia akan membantumu," kata ibunya.`],
  [`🏃‍♂️📦`,`Anas membantu Rasulullah setiap hari, selama sepuluh tahun.`,`Berapa tahun Anas membantu Rasulullah?||Sepuluh tahun!`],
  [`😊`,`Anas bercerita: Rasulullah tidak pernah berkata "ah" kepadaku.`],
  [`💬`,`Rasulullah juga tidak pernah memarahi Anas dengan berkata, "Kenapa kamu melakukan itu?"`],
  [`💛`,`Pesan: Bersikap lembutlah kepada orang lain, seperti Rasulullah.`]
 ]},
 {id:'abuhurairah', g:'sahabat', title:`Abu Hurairah dan Kucing Kecil`, e:`🐈`, cc:`#FFE6F2`, pages:[
  [`🐈💛`,`Ada seorang sahabat yang sangat sayang kepada kucing kecilnya.`],
  [`🐈🌙`,`Ia sering bermain dengan kucing kecil itu, bahkan membawanya ke mana-mana.`],
  [`😊`,`Karena itu, ia dipanggil Abu Hurairah, artinya bapak kucing kecil!`,`Kucing kecil bilang apa?||Meong, meong!`],
  [`📚`,`Abu Hurairah radhiyallahu 'anhu rajin sekali menemani Rasulullah dan menghafal sabda-sabda beliau.`],
  [`⭐`,`Beliau menjadi sahabat yang paling banyak meriwayatkan hadits.`],
  [`💛`,`Pesan: Sayangi hewan dan rajinlah belajar.`]
 ]}
];

// ======================= BUKU =======================
const BUKU = [
 // ---- Buku Islami ----
 {id:'doa', g:'islami', title:`Doa Sehari-hari`, e:`🤲`, cc:`#E6F6EA`, pages:[
  [`بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ`,`Bismillaahir rahmaanir rahiim.`,`Dengan nama Allah Yang Maha Pengasih lagi Maha Penyayang. Dibaca sebelum memulai sesuatu.`],
  [`اَلْحَمْدُ لِلّٰهِ الَّذِيْٓ اَحْيَانَا بَعْدَ مَآ اَمَاتَنَا وَاِلَيْهِ النُّشُوْرُ`,`Alhamdulillaahil ladzii ahyaanaa ba'da maa amaatanaa wa ilaihin nusyuur.`,`Doa bangun tidur: Segala puji bagi Allah yang menghidupkan kami setelah menidurkan kami, dan kepada-Nya kami kembali.`],
  [`اَللّٰهُمَّ اِنِّيْٓ اَعُوْذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ`,`Allaahumma innii a'uudzu bika minal khubutsi wal khabaa-its.`,`Doa masuk kamar mandi: Ya Allah, aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan.`],
  [`اَللّٰهُمَّ بَارِكْ لَنَا فِيْمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ`,`Allaahumma baarik lanaa fiimaa razaqtanaa wa qinaa 'adzaaban naar.`,`Doa sebelum makan: Ya Allah, berkahilah rezeki yang Engkau berikan kepada kami, dan lindungilah kami dari siksa api neraka.`],
  [`اَلْحَمْدُ لِلّٰهِ`,`Alhamdulillaah.`,`Segala puji bagi Allah. Dibaca setelah makan dan saat bersyukur.`],
  [`رَبِّ زِدْنِيْ عِلْمًا`,`Rabbi zidnii 'ilmaa.`,`Doa sebelum belajar: Ya Tuhanku, tambahkanlah ilmu kepadaku.`],
  [`بِسْمِ اللّٰهِ تَوَكَّلْتُ عَلَى اللّٰهِ لَا حَوْلَ وَلَا قُوَّةَ اِلَّا بِاللّٰهِ`,`Bismillaahi tawakkaltu 'alallaah, laa haula wa laa quwwata illaa billaah.`,`Doa keluar rumah: Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.`],
  [`سُبْحَانَ الَّذِيْ سَخَّرَ لَنَا هٰذَا وَمَا كُنَّا لَهٗ مُقْرِنِيْنَ وَاِنَّآ اِلٰى رَبِّنَا لَمُنْقَلِبُوْنَ`,`Subhaanal ladzii sakhkhara lanaa haadzaa wa maa kunnaa lahuu muqriniin, wa innaa ilaa rabbinaa lamunqalibuun.`,`Doa naik kendaraan: Maha Suci Allah yang menundukkan kendaraan ini untuk kami, padahal kami tidak mampu menguasainya. Dan kepada Tuhan kami, kami akan kembali.`],
  [`رَبِّ اغْفِرْ لِيْ وَلِوَالِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِيْ صَغِيْرًا`,`Rabbighfir lii wa liwaalidayya warhamhumaa kamaa rabbayaanii shaghiiraa.`,`Doa untuk Ayah dan Bunda: Ya Tuhanku, ampunilah aku dan kedua orang tuaku, dan sayangilah mereka sebagaimana mereka menyayangiku di waktu kecil.`],
  [`رَبَّنَآ اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَّفِى الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ`,`Rabbanaa aatinaa fid dun-yaa hasanah, wa fil aakhirati hasanah, wa qinaa 'adzaaban naar.`,`Doa kebaikan: Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari siksa neraka.`],
  [`بِاسْمِكَ اللّٰهُمَّ أَحْيَا وَأَمُوْتُ`,`Bismikallaahumma ahyaa wa amuut.`,`Doa sebelum tidur: Dengan nama-Mu ya Allah, aku hidup dan aku mati.`]
 ]},
 {id:'ikhlas', g:'islami', title:`Surat Al-Ikhlas`, e:`📖`, cc:`#E0F2FF`, pages:[
  [`📖✨`,`Ayo belajar Surat Al-Ikhlas! Surat ke-112 dalam Al-Qur'an, ada empat ayat.`],
  [`قُلْ هُوَ اللّٰهُ اَحَدٌ`,`Qul huwallaahu ahad.`,`Katakanlah: Dialah Allah, Yang Maha Esa.`],
  [`اَللّٰهُ الصَّمَدُ`,`Allaahush shamad.`,`Allah tempat meminta segala sesuatu.`],
  [`لَمْ يَلِدْ وَلَمْ يُوْلَدْ`,`Lam yalid wa lam yuulad.`,`Allah tidak beranak dan tidak pula diperanakkan.`],
  [`وَلَمْ يَكُنْ لَّهٗ كُفُوًا اَحَدٌ`,`Wa lam yakul lahuu kufuwan ahad.`,`Dan tidak ada sesuatu pun yang setara dengan Dia.`]
 ]},
 {id:'kautsar', g:'islami', title:`Surat Al-Kautsar`, e:`📖`, cc:`#DDF7F4`, pages:[
  [`📖✨`,`Ayo belajar Surat Al-Kautsar! Surat terpendek dalam Al-Qur'an, ada tiga ayat.`],
  [`اِنَّآ اَعْطَيْنٰكَ الْكَوْثَرَ`,`Innaa a'thainaakal kautsar.`,`Sungguh, Kami telah memberimu nikmat yang banyak.`],
  [`فَصَلِّ لِرَبِّكَ وَانْحَرْ`,`Fashalli lirabbika wanhar.`,`Maka laksanakanlah shalat karena Tuhanmu, dan berkurbanlah.`],
  [`اِنَّ شَانِئَكَ هُوَ الْاَبْتَرُ`,`Inna syaani-aka huwal abtar.`,`Sungguh, orang yang membencimu, dialah yang terputus.`]
 ]},
 {id:'ashr', g:'islami', title:`Surat Al-'Ashr`, e:`📖`, cc:`#FFF6CC`, pages:[
  [`📖⏳`,`Ayo belajar Surat Al-'Ashr! Artinya "masa" atau "waktu". Ada tiga ayat.`],
  [`وَالْعَصْرِ`,`Wal 'ashr.`,`Demi masa.`],
  [`اِنَّ الْاِنْسَانَ لَفِيْ خُسْرٍ`,`Innal insaana lafii khusr.`,`Sungguh, manusia berada dalam kerugian,`],
  [`اِلَّا الَّذِيْنَ اٰمَنُوْا وَعَمِلُوا الصّٰلِحٰتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ`,`Illalladziina aamanuu wa 'amilush shaalihaati wa tawaashau bil haqqi wa tawaashau bish shabr.`,`kecuali orang-orang yang beriman dan beramal saleh, serta saling menasihati untuk kebenaran dan kesabaran.`]
 ]},
 {id:'ucapan', g:'islami', title:`Kalimat Thayyibah`, e:`💬`, cc:`#FFE6F2`, pages:[
  [`السَّلَامُ عَلَيْكُمْ`,`Assalaamu 'alaikum.`,`Semoga keselamatan untukmu. Diucapkan saat bertemu dan masuk rumah.`],
  [`سُبْحَانَ اللّٰهِ`,`Subhaanallaah.`,`Maha Suci Allah. Diucapkan saat melihat sesuatu yang menakjubkan.`],
  [`مَا شَاءَ اللّٰهُ`,`Maa syaa-allaah.`,`Atas kehendak Allah. Diucapkan saat melihat sesuatu yang indah.`],
  [`اِنْ شَاءَ اللّٰهُ`,`In syaa-allaah.`,`Jika Allah menghendaki. Diucapkan saat berjanji akan melakukan sesuatu.`],
  [`اَللّٰهُ اَكْبَرُ`,`Allaahu akbar.`,`Allah Maha Besar.`],
  [`اَسْتَغْفِرُ اللّٰهَ`,`Astaghfirullaah.`,`Aku memohon ampun kepada Allah. Diucapkan saat berbuat salah.`],
  [`جَزَاكَ اللّٰهُ خَيْرًا`,`Jazaakallaahu khairaa.`,`Semoga Allah membalasmu dengan kebaikan. Ucapan terima kasih.`]
 ]},
 {id:'asmaulhusna', g:'islami', title:`Asmaul Husna`, e:`✨`, cc:`#EDE9FE`, pages:[
  [`✨💛`,`Asmaul Husna adalah nama-nama Allah yang indah. Ayo kita kenal sepuluh di antaranya!`],
  [`اَلرَّحْمٰنُ`,`Ar-Rahmaan.`,`Allah Maha Pengasih.`],
  [`اَلرَّحِيْمُ`,`Ar-Rahiim.`,`Allah Maha Penyayang.`],
  [`اَلْمَلِكُ`,`Al-Malik.`,`Allah Maha Merajai.`],
  [`اَلْقُدُّوْسُ`,`Al-Qudduus.`,`Allah Maha Suci.`],
  [`اَلسَّلَامُ`,`As-Salaam.`,`Allah Maha Memberi Keselamatan.`],
  [`اَلْخَالِقُ`,`Al-Khaaliq.`,`Allah Maha Pencipta.`],
  [`اَلرَّزَّاقُ`,`Ar-Razzaaq.`,`Allah Maha Pemberi Rezeki.`],
  [`اَلْعَلِيْمُ`,`Al-'Aliim.`,`Allah Maha Mengetahui.`],
  [`اَلسَّمِيْعُ`,`As-Samii'.`,`Allah Maha Mendengar.`],
  [`اَلْبَصِيْرُ`,`Al-Bashiir.`,`Allah Maha Melihat.`]
 ]},
 {id:'rukunislam', g:'islami', title:`Rukun Islam`, e:`🕋`, cc:`#E6F6EA`, pages:[
  [`🕋✋`,`Rukun Islam ada lima. Ayo hitung dengan jarimu!`,`Ada berapa rukun Islam?||Lima!`],
  [`1️⃣☝️`,`Satu: Mengucapkan dua kalimat syahadat.`],
  [`2️⃣🕌`,`Dua: Mendirikan shalat lima waktu.`],
  [`3️⃣🎁`,`Tiga: Membayar zakat.`],
  [`4️⃣🌙`,`Empat: Berpuasa di bulan Ramadhan.`],
  [`5️⃣🕋`,`Lima: Pergi haji ke Baitullah bagi yang mampu.`]
 ]},
 {id:'rukuniman', g:'islami', title:`Rukun Iman`, e:`💚`, cc:`#E0F2FF`, pages:[
  [`💚`,`Rukun Iman ada enam. Ayo kita hafalkan bersama!`,`Ada berapa rukun iman?||Enam!`],
  [`1️⃣✨`,`Satu: Iman kepada Allah.`],
  [`2️⃣🌟`,`Dua: Iman kepada malaikat-malaikat Allah.`],
  [`3️⃣📖`,`Tiga: Iman kepada kitab-kitab Allah.`],
  [`4️⃣🌙`,`Empat: Iman kepada rasul-rasul Allah.`],
  [`5️⃣🌅`,`Lima: Iman kepada hari akhir.`],
  [`6️⃣💫`,`Enam: Iman kepada qadha dan qadar, takdir dari Allah.`]
 ]},
 {id:'wudhu', g:'islami', title:`Ayo Berwudhu!`, e:`💧`, cc:`#DDF7F4`, pages:[
  [`💧✨`,`Sebelum shalat, kita berwudhu dulu supaya bersih dan suci. Ayo ikuti!`],
  [`💭`,`Pertama, niat berwudhu di dalam hati, lalu ucapkan Bismillah.`],
  [`🙌💧`,`Basuh kedua telapak tangan, tiga kali. Satu, dua, tiga!`,`Ayo hitung sampai tiga!||Satu, dua, tiga!`],
  [`👄💧`,`Berkumur-kumur, tiga kali. Kumur, kumur, buang!`],
  [`👃💧`,`Bersihkan hidung dengan air, tiga kali.`],
  [`😊💧`,`Basuh wajah dari dahi sampai dagu, tiga kali.`],
  [`💪💧`,`Basuh tangan kanan, lalu tangan kiri, sampai siku.`],
  [`💆💧`,`Usap kepala dengan tangan yang basah.`],
  [`👂💧`,`Bersihkan kedua telinga.`],
  [`🦶💧`,`Basuh kaki kanan, lalu kaki kiri, sampai mata kaki.`],
  [`🤲✨`,`Selesai! Sekarang kita bersih dan siap shalat. Alhamdulillah!`]
 ]},
 {id:'adabmakan', g:'islami', title:`Adab Makan dan Minum`, e:`🍽️`, cc:`#FFF1D6`, pages:[
  [`🧼🙌`,`Sebelum makan, cuci tangan dulu sampai bersih.`],
  [`🪑`,`Makan dan minum sambil duduk.`],
  [`💬`,`Baca Bismillah sebelum makan.`,`Sebelum makan kita baca apa?||Bismillah!`],
  [`✋`,`Makan dan minum dengan tangan kanan.`],
  [`🍚`,`Ambil makanan yang dekat dulu, dan jangan berlebihan.`],
  [`🍽️✨`,`Habiskan makananmu, jangan dibuang-buang.`],
  [`💛`,`Setelah makan, ucapkan Alhamdulillah.`]
 ]},
 {id:'adabtidur', g:'islami', title:`Adab Sebelum Tidur`, e:`🛏️`, cc:`#EDE9FE`, pages:[
  [`🪥`,`Sebelum tidur, gosok gigi dan buang air kecil dulu.`],
  [`💧`,`Berwudhu supaya tidur dalam keadaan suci.`],
  [`🛏️🧹`,`Rapikan dan kibaskan tempat tidur.`],
  [`➡️😴`,`Berbaring menghadap ke kanan, seperti Rasulullah.`,`Kita tidur menghadap ke mana?||Ke kanan!`],
  [`🤲🌙`,`Baca doa: Bismikallaahumma ahyaa wa amuut.`],
  [`💤💛`,`Selamat tidur. Semoga mimpi indah!`]
 ]},
 {id:'angkaarab', g:'islami', title:`Berhitung Bahasa Arab`, e:`🔢`, cc:`#FFF6CC`, pages:[
  [`١ - وَاحِدٌ`,`Waahid.`,`Satu.`],
  [`٢ - اِثْنَانِ`,`Itsnaan.`,`Dua.`],
  [`٣ - ثَلَاثَةٌ`,`Tsalaatsah.`,`Tiga.`],
  [`٤ - اَرْبَعَةٌ`,`Arba'ah.`,`Empat.`],
  [`٥ - خَمْسَةٌ`,`Khamsah.`,`Lima.`],
  [`٦ - سِتَّةٌ`,`Sittah.`,`Enam.`],
  [`٧ - سَبْعَةٌ`,`Sab'ah.`,`Tujuh.`],
  [`٨ - ثَمَانِيَةٌ`,`Tsamaaniyah.`,`Delapan.`],
  [`٩ - تِسْعَةٌ`,`Tis'ah.`,`Sembilan.`],
  [`١٠ - عَشَرَةٌ`,`'Asyarah.`,`Sepuluh.`]
 ]},
 // ---- Buku Belajar ----
 {id:'hewan', g:'umum', title:`Mengenal Hewan`, e:`🦁`, cc:`#FFF1D6`, pages:[
  [`🐱`,`Ini kucing. Kucing bilang: meong, meong!`],
  [`🐮`,`Ini sapi. Sapi memberi kita susu. Mooo!`],
  [`🐔`,`Ini ayam. Ayam berkokok di pagi hari. Kukuruyuk!`],
  [`🐟`,`Ini ikan. Ikan berenang di air. Blub, blub!`],
  [`🐘`,`Ini gajah. Gajah punya belalai yang panjang.`],
  [`🦋`,`Ini kupu-kupu. Sayapnya cantik warna-warni.`]
 ]},
 {id:'warna', g:'umum', title:`Warna di Sekitarku`, e:`🌈`, cc:`#F0E8FF`, pages:[
  [`🍎`,`Apel ini warnanya merah.`],
  [`🍌`,`Pisang ini warnanya kuning.`],
  [`🌳`,`Daun pohon warnanya hijau.`],
  [`🌊`,`Laut warnanya biru.`],
  [`🍇`,`Anggur ini warnanya ungu.`],
  [`🌈`,`Pelangi punya banyak warna. Indah sekali ciptaan Allah!`]
 ]},
 {id:'tubuh', g:'umum', title:`Anggota Tubuhku`, e:`🙋`, cc:`#FFE6F2`, pages:[
  [`👀`,`Ini mata. Mata untuk melihat.`,`Mana matamu? Tunjuk!||Pintar!`],
  [`👂`,`Ini telinga. Telinga untuk mendengar.`,`Mana telingamu?||Hebat!`],
  [`👃`,`Ini hidung. Hidung untuk mencium bau.`,`Mana hidungmu?||Betul!`],
  [`👄`,`Ini mulut. Mulut untuk makan dan berbicara yang baik.`],
  [`✋`,`Ini tangan. Tangan untuk memegang dan menolong.`,`Ayo tepuk tangan!||Prok, prok, prok!`],
  [`🦶`,`Ini kaki. Kaki untuk berjalan dan berlari.`],
  [`💛`,`Semua anggota tubuh adalah nikmat dari Allah. Alhamdulillah!`]
 ]},
 {id:'kendaraanbuku', g:'umum', title:`Naik Kendaraan`, e:`🚗`, cc:`#E0F2FF`, pages:[
  [`🚗`,`Ini mobil. Tin, tin! Mobil berjalan di jalan raya.`],
  [`🚌`,`Ini bus. Bus bisa membawa banyak orang.`],
  [`🚆`,`Ini kereta api. Tut, tut, tut! Kereta berjalan di atas rel.`],
  [`✈️`,`Ini pesawat. Pesawat terbang tinggi di langit.`],
  [`🚢`,`Ini kapal. Kapal berlayar di laut.`],
  [`🚲`,`Ini sepeda. Kring, kring! Sepeda dikayuh dengan kaki.`],
  [`🤲`,`Kalau naik kendaraan, jangan lupa berdoa ya!`]
 ]},
 {id:'buahbuku', g:'umum', title:`Buah-buahan`, e:`🍉`, cc:`#E6F6EA`, pages:[
  [`🍌`,`Pisang. Kuning dan manis. Kulitnya dikupas dulu.`],
  [`🍉`,`Semangka. Hijau di luar, merah di dalam. Segar!`],
  [`🥭`,`Mangga. Manis dan harum.`],
  [`🍊`,`Jeruk. Asam manis, banyak vitamin C.`],
  [`🍇`,`Anggur. Kecil-kecil dan bulat.`],
  [`🍓`,`Stroberi. Merah dan ada bintik-bintiknya.`],
  [`💛`,`Buah-buahan membuat tubuh sehat. Terima kasih, ya Allah!`]
 ]}
];

// ======================= DATA GAMES =======================
const ABJAD = [['A','Ayam','🐔'],['B','Bola','⚽'],['C','Cicak','🦎'],['D','Domba','🐑'],['E','Elang','🦅'],['F','Flamingo','🦩'],['G','Gajah','🐘'],['H','Harimau','🐯'],['I','Ikan','🐟'],['J','Jerapah','🦒'],['K','Kucing','🐱'],['L','Lebah','🐝'],['M','Monyet','🐒'],['N','Nanas','🍍'],['O','Ombak','🌊'],['P','Pisang','🍌'],['Q','Quran','📖'],['R','Rusa','🦌'],['S','Sapi','🐮'],['T','Tomat','🍅'],['U','Ular','🐍'],['V','Vas','🏺'],['W','Wortel','🥕'],['X','Xilofon','🎶'],['Y','Yoyo','🪀'],['Z','Zebra','🦓']];

const HIJAIYAH = [['ا','Alif'],['ب','Ba'],['ت','Ta'],['ث','Tsa'],['ج','Jim'],['ح','Ha'],['خ','Kho'],['د','Dal'],['ذ','Dzal'],['ر','Ro'],['ز','Zai'],['س','Sin'],['ش','Syin'],['ص','Shod'],['ض','Dhod'],['ط','Tho'],['ظ','Zho'],['ع','Ain'],['غ','Ghoin'],['ف','Fa'],['ق','Qof'],['ك','Kaf'],['ل','Lam'],['م','Mim'],['ن','Nun'],['و','Wau'],['ه','Ha'],['ء','Hamzah'],['ي','Ya']];

// Suku kata untuk Belajar Membaca
const KATA = [['bo','la','⚽'],['ku','da','🐴'],['sa','pi','🐮'],['bu','ku','📖'],['ba','ju','👕'],['to','pi','🧢'],['ma','du','🍯'],['ro','ti','🍞'],['su','su','🥛'],['ku','e','🍰'],['ba','tu','🪨'],['ma','ta','👀'],['ka','ki','🦶'],['gu','ru','🧑‍🏫'],['pa','di','🌾'],['ja','ri','☝️'],['ra','sa','😋'],['ka','pal','🚢'],['i','kan','🐟'],['a','yam','🐔'],['bu','lan','🌙'],['ja','gung','🌽'],['na','nas','🍍'],['pi','sang','🍌']];

const ANGKA = ['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh'];

// Kumpulan "jelajah": [emoji, nama, keterangan/suara]
const JELAJAH = {
 hewan:{title:'Suara Hewan', color:'var(--orange)', items:[['🐱','Kucing','meong, meong'],['🐶','Anjing','guk, guk'],['🐮','Sapi','mooo'],['🐔','Ayam','kukuruyuk'],['🐐','Kambing','mbeeek'],['🦆','Bebek','kwek, kwek'],['🐸','Katak','kwok, kwok'],['🦁','Singa','aauum'],['🐝','Lebah','nguuung'],['🐴','Kuda','hiiieee'],['🐑','Domba','mbeee'],['🐦','Burung','cit, cit, cuit'],['🐘','Gajah','prruuut'],['🐒','Monyet','uk, uk, aak'],['🐊','Buaya','hap, hap'],['🦉','Burung hantu','hu, huu'],['🐍','Ular','ssshh'],['🐭','Tikus','cit, cit']], mode:'suara'},
 tumbuhan:{title:'Tumbuhan & Buah', color:'var(--green)', items:[['🌳','Pohon','Pohon memberi kita udara segar dan tempat berteduh'],['🌻','Bunga matahari','Bunga matahari selalu menghadap ke arah matahari'],['🌹','Mawar','Bunga mawar harum, tapi batangnya berduri'],['🌵','Kaktus','Kaktus hidup di tempat yang panas dan kering'],['🌾','Padi','Padi diolah menjadi beras, lalu dimasak jadi nasi'],['🥥','Kelapa','Air kelapa segar diminum'],['🌴','Pohon kurma','Buah kurma manis, enak untuk berbuka puasa'],['🍌','Pisang','Pisang warnanya kuning dan manis'],['🍎','Apel','Apel bisa merah atau hijau'],['🍊','Jeruk','Jeruk asam manis dan banyak vitamin'],['🍉','Semangka','Semangka besar dan banyak airnya'],['🥭','Mangga','Mangga manis dan harum'],['🍇','Anggur','Anggur bulat kecil dan bergerombol'],['🥕','Wortel','Wortel bagus untuk mata'],['🌽','Jagung','Jagung bijinya kuning kecil-kecil'],['🍅','Tomat','Tomat merah dan segar'],['🍄','Jamur','Jamur tumbuh di tempat yang lembap'],['🍃','Daun','Daun berwarna hijau']], mode:'info'},
 kendaraan:{title:'Kendaraan', color:'var(--blue)', items:[['🚗','Mobil','tin, tin'],['🛵','Motor','brem, brem'],['🚆','Kereta api','tut, tut, tut'],['✈️','Pesawat','nguuuung'],['🚢','Kapal','tuuuut'],['🚑','Ambulans','nguing, nguing'],['🚒','Mobil pemadam','niu, niu, niu'],['🚓','Mobil polisi','wiu, wiu'],['🚲','Sepeda','kring, kring'],['🚌','Bus','tin, tin, tiiin'],['🚁','Helikopter','dug, dug, dug'],['🚜','Traktor','grung, grung']], mode:'suara'},
 alam:{title:'Alam & Cuaca', color:'var(--blue)', items:[['☀️','Matahari','Matahari bersinar terang di siang hari'],['🌙','Bulan','Bulan muncul di malam hari'],['⭐','Bintang','Bintang berkelip di langit malam'],['☁️','Awan','Awan putih di langit biru'],['🌧️','Hujan','Hujan turun, tik, tik, tik'],['⚡','Petir','Petir bunyinya duar!'],['🌈','Pelangi','Pelangi muncul setelah hujan'],['🌬️','Angin','Angin bertiup, wuuusshh'],['🌊','Laut','Laut luas dan airnya asin'],['⛰️','Gunung','Gunung tinggi sekali'],['🏞️','Sungai','Air sungai mengalir'],['❄️','Salju','Salju dingin dan putih']], mode:'info'},
 rumah:{title:'Di Rumahku', color:'var(--pink)', items:[['🛏️','Kasur','Kasur untuk tidur'],['🪑','Kursi','Kursi untuk duduk'],['🚪','Pintu','Ketuk pintu, tok, tok, tok'],['🪟','Jendela','Dari jendela kita melihat ke luar'],['⏰','Jam','Jam berbunyi tik, tok, tik, tok'],['💡','Lampu','Lampu membuat ruangan terang'],['🥄','Sendok','Sendok untuk makan'],['🥛','Gelas','Gelas untuk minum'],['🧸','Boneka','Boneka teman bermain'],['🛁','Bak mandi','Mandi biar bersih'],['🪥','Sikat gigi','Gosok gigi pagi dan malam'],['📺','Televisi','Menonton bersama Ayah dan Bunda']], mode:'info'},
 tubuh:{title:'Anggota Tubuh', color:'var(--pink)', items:[['👀','Mata','Mata untuk melihat'],['👂','Telinga','Telinga untuk mendengar'],['👃','Hidung','Hidung untuk mencium bau'],['👄','Mulut','Mulut untuk makan dan berbicara'],['🦷','Gigi','Gigi untuk mengunyah'],['👅','Lidah','Lidah untuk merasakan makanan'],['✋','Tangan','Tangan untuk memegang'],['🦶','Kaki','Kaki untuk berjalan'],['💪','Lengan','Lengan yang kuat'],['💇','Rambut','Rambut di kepala']], mode:'info'},
 masjid:{title:'Mengenal Islam', color:'var(--green)', items:[['🕌','Masjid','Masjid adalah rumah Allah, tempat kita shalat'],['🕋','Ka\'bah','Ka\'bah ada di kota Makkah, arah kiblat kita'],['📖','Al-Qur\'an','Al-Qur\'an adalah kitab suci umat Islam'],['📿','Tasbih','Tasbih untuk berzikir: Subhanallah'],['🌙','Bulan sabit','Bulan sabit menandai awal bulan Ramadhan'],['💧','Air wudhu','Kita berwudhu sebelum shalat'],['🤲','Berdoa','Kita berdoa kepada Allah dengan mengangkat tangan'],['🌴','Kurma','Rasulullah suka berbuka puasa dengan kurma'],['🎁','Sedekah','Sedekah artinya berbagi kepada yang membutuhkan'],['📢','Azan','Azan memanggil kita untuk shalat']], mode:'info'}
};

// ======================= MUROTTAL =======================
// [nomor, nama, arti, jumlah ayat] — Al-Fatihah + Juz 'Amma
const SURAH = [[1,'Al-Fatihah','Pembukaan',7],[114,'An-Nas','Manusia',6],[113,'Al-Falaq','Waktu Subuh',5],[112,'Al-Ikhlas','Memurnikan Keesaan Allah',4],[111,'Al-Lahab','Gejolak Api',5],[110,'An-Nashr','Pertolongan',3],[109,'Al-Kafirun','Orang-orang Kafir',6],[108,'Al-Kautsar','Nikmat yang Banyak',3],[107,"Al-Ma'un",'Barang yang Berguna',7],[106,'Quraisy','Suku Quraisy',4],[105,'Al-Fil','Gajah',5],[104,'Al-Humazah','Pengumpat',9],[103,"Al-'Ashr",'Masa',3],[102,'At-Takatsur','Bermegah-megahan',8],[101,"Al-Qari'ah",'Hari Kiamat',11],[100,"Al-'Adiyat",'Kuda yang Berlari Kencang',11],[99,'Az-Zalzalah','Guncangan',8],[98,'Al-Bayyinah','Bukti Nyata',8],[97,'Al-Qadr','Kemuliaan',5],[96,"Al-'Alaq",'Segumpal Darah',19],[95,'At-Tin','Buah Tin',8],[94,'Al-Insyirah','Kelapangan',8],[93,'Adh-Dhuha','Waktu Duha',11],[92,'Al-Lail','Malam',21],[91,'Asy-Syams','Matahari',15],[90,'Al-Balad','Negeri',20],[89,'Al-Fajr','Fajar',30],[88,'Al-Ghasyiyah','Hari Pembalasan',26],[87,"Al-A'la",'Yang Paling Tinggi',19],[86,'Ath-Thariq','Yang Datang di Malam Hari',17],[85,'Al-Buruj','Gugusan Bintang',22],[84,'Al-Insyiqaq','Terbelah',25],[83,'Al-Muthaffifin','Orang-orang Curang',36],[82,'Al-Infithar','Terbelah',19],[81,'At-Takwir','Menggulung',29],[80,"'Abasa",'Bermuka Masam',42],[79,"An-Nazi'at",'Malaikat yang Mencabut',46],[78,"An-Naba'",'Berita Besar',40]];

// ======================= JUMLAH AYAT (114 surat, untuk nomor ayat global) =======================
const AYAH_COUNTS=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];

// ======================= AYO BICARA =======================
// [emoji, kata, kalimat pendek]
const BICARA=[['⚽','bola','Bola bundar, bisa ditendang!'],['🐱','kucing','Kucing bilang meong!'],['🥛','susu','Susu putih, enak!'],['🚗','mobil','Mobil bunyinya tin tin!'],['🐟','ikan','Ikan berenang di air.'],['🦆','bebek','Bebek bilang kwek kwek!'],['🍌','pisang','Pisang warnanya kuning.'],['🍎','apel','Apel merah, manis.'],['💧','air','Air untuk minum.'],['🌙','bulan','Bulan di langit malam.'],['🌸','bunga','Bunga cantik dan harum.'],['🐮','sapi','Sapi bilang mooo!'],['🐔','ayam','Ayam bilang kukuruyuk!'],['🧢','topi','Topi dipakai di kepala.'],['📖','buku','Ayo baca buku!'],['🍰','kue','Kue manis.'],['😴','tidur','Ayo tidur, hoaaam.'],['🛁','mandi','Mandi biar bersih.'],['🍚','makan','Nyam nyam, makan!'],['👋','dadah','Dadah, sampai jumpa!'],['🤲','bismillah','Bismillah sebelum makan.'],['💛','alhamdulillah','Alhamdulillah, terima kasih ya Allah.'],['🐐','kambing','Kambing bilang mbeek!'],['⭐','bintang','Bintang berkelip.']];

// ======================= RUTINITAS HARIAN =======================
const RUTIN={
 pagi:[['🌅','Bangun tidur','Alhamdulillah, sudah bangun!'],['🤲','Baca doa bangun tidur','Alhamdulillahil ladzii ahyaanaa.'],['🚽','Ke kamar mandi','Pipis dulu, ya.'],['🪥','Gosok gigi','Srek, srek, srek!'],['🛁','Mandi','Byur, byur, segar!'],['👕','Pakai baju','Wah, bajunya bagus!'],['🍚','Sarapan','Bismillah, ayo makan!']],
 malam:[['🍽️','Makan malam','Makan pakai tangan kanan.'],['🧸','Rapikan mainan','Mainan pulang ke rumahnya.'],['🛁','Mandi atau cuci kaki','Bersih sebelum tidur.'],['🪥','Gosok gigi','Gigi bersih, badan sehat.'],['💧','Berwudhu','Supaya tidur dalam keadaan suci.'],['📖','Dengar cerita','Ayah atau Bunda bacakan cerita.'],['🤲','Doa sebelum tidur','Bismikallaahumma ahyaa wa amuut.']]
};

// ======================= KARTU KEGIATAN TANPA LAYAR =======================
// u: rentang usia (bulan) · Selalu dampingi anak.
const KEGIATAN=[
 {u:[9,24],e:'🙈',t:'Cilukba dengan Kain',bahan:'Kain atau selimut kecil',cara:['Tutup wajah Anda dengan kain.','Tanya "Ayah/Bunda di mana ya?"','Buka kain sambil berkata "Cilukba!"','Gantian: tutupi mainan, biarkan anak mencarinya.'],manfaat:'Melatih pemahaman bahwa benda tetap ada walau tak terlihat, dan mempererat ikatan.'},
 {u:[12,30],e:'🥣',t:'Masukkan dan Keluarkan',bahan:'Wadah plastik, bola atau balok besar',cara:['Beri anak wadah dan beberapa benda besar.','Contohkan memasukkan satu per satu sambil menghitung.','Tuang keluar, lalu ulangi.'],manfaat:'Melatih motorik halus dan mengenalkan konsep berhitung.',aman:'Gunakan benda yang lebih besar dari mulut anak agar tidak tertelan.'},
 {u:[12,36],e:'🥤',t:'Menara Gelas Plastik',bahan:'4–6 gelas plastik',cara:['Susun gelas menjadi menara bersama.','Biarkan anak merobohkannya.','Hitung gelas sambil menyusun lagi.'],manfaat:'Melatih koordinasi mata-tangan dan memahami sebab-akibat.'},
 {u:[12,48],e:'💧',t:'Main Air di Baskom',bahan:'Baskom berisi sedikit air, gelas, sendok, spons',cara:['Letakkan baskom di lantai beralas handuk.','Ajak anak menuang, menciduk, dan memeras spons.','Sebutkan kata: basah, penuh, kosong.'],manfaat:'Stimulasi sensorik dan kosakata.',aman:'Jangan tinggalkan anak sedetik pun di dekat air, walau airnya sedikit.'},
 {u:[9,60],e:'📚',t:'Membaca Buku Bergambar',bahan:'Buku bergambar',cara:['Pangku anak, buka buku bersama.','Tunjuk gambar dan sebut namanya.','Tanya "Mana kucing?" dan beri waktu anak menunjuk.'],manfaat:'Cara terbaik menambah kosakata dan minat baca.'},
 {u:[12,36],e:'🥁',t:'Musik dari Dapur',bahan:'Panci, mangkuk plastik, sendok kayu',cara:['Balik panci dan mangkuk menjadi "drum".','Ketuk pelan dan keras bergantian.','Bernyanyi lagu anak sambil mengetuk.'],manfaat:'Mengenalkan ritme, keras-pelan, dan sebab-akibat.'},
 {u:[12,60],e:'🌳',t:'Jalan Pagi Tunjuk Benda',bahan:'Tidak perlu apa-apa',cara:['Jalan-jalan di sekitar rumah di pagi hari.','Tunjuk dan sebut: pohon, kucing, motor, bunga.','Ajak anak menirukan bunyinya.'],manfaat:'Menambah kosakata, gerak tubuh, dan sinar matahari pagi.'},
 {u:[12,36],e:'🧺',t:'Lempar Bola ke Keranjang',bahan:'Bola lembut, keranjang cucian',cara:['Letakkan keranjang dekat anak.','Contohkan memasukkan bola.','Jauhkan keranjang sedikit demi sedikit.'],manfaat:'Melatih motorik kasar dan koordinasi.'},
 {u:[12,30],e:'📰',t:'Sobek dan Remas Kertas',bahan:'Kertas bekas atau koran',cara:['Contohkan merobek kertas menjadi potongan.','Remas menjadi bola-bola kertas.','Lempar bola kertas ke kardus.'],manfaat:'Menguatkan otot jari untuk persiapan menulis.',aman:'Awasi agar kertas tidak dimasukkan ke mulut.'},
 {u:[12,36],e:'🐮',t:'Tebak Suara Hewan',bahan:'Buku atau mainan hewan',cara:['Tunjuk gambar hewan.','Tirukan suaranya: mooo, meong, kwek.','Gantian anak yang menirukan.'],manfaat:'Melatih bicara dan pendengaran.'},
 {u:[9,24],e:'📦',t:'Kotak Aneka Tekstur',bahan:'Kardus, kain lembut, spons, kain handuk, kertas',cara:['Masukkan benda bertekstur berbeda ke kardus.','Ajak anak meraba satu per satu.','Sebut: lembut, kasar, halus.'],manfaat:'Stimulasi indra peraba.',aman:'Pastikan tidak ada benda kecil yang bisa tertelan.'},
 {u:[12,60],e:'💃',t:'Menari dan Bernyanyi',bahan:'Suara Anda sendiri',cara:['Nyanyikan lagu anak yang menyebut anggota tubuh.','Pegang bagian tubuh yang disebut.','Percepat dan perlambat temponya.'],manfaat:'Motorik kasar, mengenal anggota tubuh, dan bonding.'},
 {u:[24,48],e:'🧦',t:'Menyortir Warna',bahan:'Kaus kaki atau mainan warna-warni, 3 wadah',cara:['Taruh satu contoh warna di tiap wadah.','Ajak anak memasukkan benda ke wadah yang warnanya sama.','Sebut nama warnanya.'],manfaat:'Mengenal warna dan melatih mengelompokkan.'},
 {u:[24,60],e:'🍪',t:'Playdough Buatan Sendiri',bahan:'1 gelas tepung terigu, ½ gelas garam, ½ gelas air, 1 sdm minyak, pewarna makanan',cara:['Campur semua bahan, uleni sampai kalis.','Buat bola, ular, atau cetak dengan tutup botol.','Simpan di wadah tertutup.'],manfaat:'Melatih kekuatan jari dan kreativitas.',aman:'Kadar garamnya tinggi: awasi agar tidak dimakan.'},
 {u:[24,60],e:'🧹',t:'Membantu Pekerjaan Rumah',bahan:'Lap kecil, penyiram tanaman',cara:['Ajak anak menyiram tanaman atau mengelap meja.','Beri tugas kecil: memasukkan baju ke keranjang.','Ucapkan terima kasih atas bantuannya.'],manfaat:'Melatih kemandirian dan rasa tanggung jawab.'},
 {u:[24,60],e:'👩‍🍳',t:'Main Masak-masakan',bahan:'Panci mainan atau peralatan plastik',cara:['Pura-pura memasak sayur bersama.','Sebut nama bahan makanan.','Sajikan dan pura-pura makan bersama.'],manfaat:'Melatih imajinasi, bahasa, dan keterampilan sosial.'},
 {u:[18,48],e:'🛋️',t:'Halang Rintang Bantal',bahan:'Bantal, guling, kardus besar',cara:['Susun bantal dan guling di lantai.','Ajak anak merangkak, memanjat, dan melewati terowongan kardus.','Beri tepuk tangan saat berhasil.'],manfaat:'Melatih keseimbangan dan kekuatan otot.'},
 {u:[24,48],e:'🧦',t:'Cari Pasangan Kaus Kaki',bahan:'Beberapa pasang kaus kaki',cara:['Acak kaus kaki di lantai.','Ajak anak mencari pasangan yang sama.','Lipat bersama setelah ketemu.'],manfaat:'Melatih pengamatan dan mencocokkan.'},
 {u:[18,60],e:'🖍️',t:'Menggambar dengan Krayon Besar',bahan:'Krayon besar, kertas lebar',cara:['Tempel kertas di lantai atau meja.','Biarkan anak mencoret bebas.','Tanyakan "Ini gambar apa?" dan dengarkan ceritanya.'],manfaat:'Persiapan menulis dan ekspresi diri.'},
 {u:[30,72],e:'🔍',t:'Berburu Benda Berwarna',bahan:'Tidak perlu apa-apa',cara:['Minta anak mencari 3 benda berwarna merah di rumah.','Ganti warna lain.','Hitung bersama benda yang ditemukan.'],manfaat:'Mengenal warna, berhitung, dan fokus.'},
 {u:[30,72],e:'🌱',t:'Menanam Kacang Hijau',bahan:'Gelas plastik, kapas, kacang hijau, air',cara:['Letakkan kapas basah di gelas.','Taruh beberapa biji kacang hijau di atasnya.','Siram sedikit tiap hari dan amati tumbuhnya.'],manfaat:'Mengenal proses tumbuh dan belajar sabar.'},
 {u:[24,60],e:'🔢',t:'Menghitung Anak Tangga',bahan:'Tangga di rumah atau taman',cara:['Naik tangga sambil berpegangan tangan.','Hitung setiap anak tangga bersama.','Turun sambil hitung mundur.'],manfaat:'Berhitung sambil bergerak.',aman:'Selalu pegang tangan anak di tangga.'},
 {u:[30,72],e:'🖼️',t:'Bercerita dari Gambar',bahan:'Buku atau foto keluarga',cara:['Tunjuk satu gambar atau foto.','Tanya "Sedang apa dia?" atau "Ini di mana?"','Bantu anak menyusun cerita pendek.'],manfaat:'Melatih bahasa dan daya ingat.'},
 {u:[30,72],e:'🧩',t:'Puzzle Kardus Buatan Sendiri',bahan:'Gambar dari kardus kemasan, gunting',cara:['Potong gambar kardus menjadi 2–4 bagian besar.','Acak potongannya.','Ajak anak menyusun kembali.'],manfaat:'Melatih pemecahan masalah.'},
 {u:[24,72],e:'💧',t:'Latihan Wudhu Bersama',bahan:'Keran atau gayung',cara:['Contohkan urutan wudhu dengan pelan.','Ajak anak menirukan satu per satu.','Ucapkan doa setelah wudhu bersama.'],manfaat:'Mengenalkan ibadah sejak dini lewat contoh.'},
 {u:[18,72],e:'🕌',t:'Ikut Shalat di Samping Ayah/Bunda',bahan:'Sajadah kecil',cara:['Gelar sajadah kecil di samping Anda.','Biarkan anak menirukan gerakan semampunya.','Puji setelah selesai, tanpa memaksa.'],manfaat:'Anak belajar ibadah dari meniru orang tuanya.'}
];

// ======================= KOSAKATA 3 BAHASA =======================
// nama Indonesia → [Inggris, Arab, latin Arab]. Mohon dicek guru bahasa Arab sebelum publikasi.
const VOCAB={
 'Kucing':['cat','قِطَّة','qiththah'],'Anjing':['dog','كَلْب','kalb'],'Sapi':['cow','بَقَرَة','baqarah'],'Ayam':['chicken','دَجَاجَة','dajaajah'],'Kambing':['goat','مَاعِز',"maa'iz"],'Bebek':['duck','بَطَّة','baththah'],'Katak':['frog','ضِفْدَع',"dhifda'"],'Singa':['lion','أَسَد','asad'],'Lebah':['bee','نَحْلَة','nahlah'],'Kuda':['horse','حِصَان','hishaan'],'Domba':['sheep','خَرُوف','kharuuf'],'Burung':['bird','طَائِر',"thaa-ir"],'Gajah':['elephant','فِيل','fiil'],'Monyet':['monkey','قِرْد','qird'],'Buaya':['crocodile','تِمْسَاح','timsaah'],'Burung hantu':['owl','بُومَة','buumah'],'Ular':['snake','ثُعْبَان',"tsu'baan"],'Tikus':['mouse','فَأْر',"fa'r"],
 'Pohon':['tree','شَجَرَة','syajarah'],'Bunga matahari':['sunflower','عَبَّاد الشَّمْس',"'abbaad asy-syams"],'Mawar':['rose','وَرْدَة','wardah'],'Kaktus':['cactus','صَبَّار','shabbaar'],'Padi':['rice','أَرُزّ','aruzz'],'Kelapa':['coconut','جَوْز الْهِنْد','jauz al-hind'],'Pohon kurma':['palm tree','نَخْلَة','nakhlah'],'Pisang':['banana','مَوْز','mauz'],'Apel':['apple','تُفَّاحَة','tuffaahah'],'Jeruk':['orange','بُرْتُقَالَة','burtuqaalah'],'Semangka':['watermelon','بِطِّيخ','biththiikh'],'Mangga':['mango','مَانْجُو','maanjuu'],'Anggur':['grapes','عِنَب',"'inab"],'Wortel':['carrot','جَزَر','jazar'],'Jagung':['corn','ذُرَة','dzurah'],'Tomat':['tomato','طَمَاطِم','thamaathim'],'Jamur':['mushroom','فُطْر','futhr'],'Daun':['leaf','وَرَقَة','waraqah'],
 'Mobil':['car','سَيَّارَة','sayyaarah'],'Motor':['motorbike','دَرَّاجَة نَارِيَّة','darraajah naariyyah'],'Kereta api':['train','قِطَار','qithaar'],'Pesawat':['airplane','طَائِرَة','thaa-irah'],'Kapal':['ship','سَفِينَة','safiinah'],'Ambulans':['ambulance','سَيَّارَة إِسْعَاف',"sayyaarat is'aaf"],'Mobil pemadam':['fire truck','سَيَّارَة إِطْفَاء',"sayyaarat ithfaa'"],'Mobil polisi':['police car','سَيَّارَة شُرْطَة','sayyaarat syurthah'],'Sepeda':['bicycle','دَرَّاجَة','darraajah'],'Bus':['bus','حَافِلَة','haafilah'],'Helikopter':['helicopter','مِرْوَحِيَّة','mirwahiyyah'],'Traktor':['tractor','جَرَّار','jarraar'],
 'Matahari':['sun','شَمْس','syams'],'Bulan':['moon','قَمَر','qamar'],'Bintang':['star','نَجْمَة','najmah'],'Awan':['cloud','سَحَابَة','sahaabah'],'Hujan':['rain','مَطَر','mathar'],'Petir':['lightning','بَرْق','barq'],'Pelangi':['rainbow','قَوْس قُزَح','qaus quzah'],'Angin':['wind','رِيح','riih'],'Laut':['sea','بَحْر','bahr'],'Gunung':['mountain','جَبَل','jabal'],'Sungai':['river','نَهْر','nahr'],'Salju':['snow','ثَلْج','tsalj'],
 'Kasur':['bed','سَرِير','sariir'],'Kursi':['chair','كُرْسِيّ','kursiy'],'Pintu':['door','بَاب','baab'],'Jendela':['window','نَافِذَة','naafidzah'],'Jam':['clock','سَاعَة',"saa'ah"],'Lampu':['lamp','مِصْبَاح','mishbaah'],'Sendok':['spoon','مِلْعَقَة',"mil'aqah"],'Gelas':['glass','كُوب','kuub'],'Boneka':['doll','دُمْيَة','dumyah'],'Bak mandi':['bathtub','حَوْض','haudh'],'Sikat gigi':['toothbrush','فُرْشَاة أَسْنَان','fursyaat asnaan'],'Televisi':['television','تِلْفَاز','tilfaaz'],
 'Mata':['eye','عَيْن',"'ain"],'Telinga':['ear','أُذُن','udzun'],'Hidung':['nose','أَنْف','anf'],'Mulut':['mouth','فَم','fam'],'Gigi':['teeth','أَسْنَان','asnaan'],'Lidah':['tongue','لِسَان','lisaan'],'Tangan':['hand','يَد','yad'],'Kaki':['foot','قَدَم','qadam'],'Lengan':['arm','ذِرَاع',"dziraa'"],'Rambut':['hair','شَعْر',"sya'r"],
 'Masjid':['mosque','مَسْجِد','masjid'],"Ka'bah":['Kaaba','الْكَعْبَة',"al-ka'bah"],"Al-Qur'an":['the Quran','الْقُرْآن',"al-qur'aan"],'Tasbih':['prayer beads','مِسْبَحَة','misbahah'],'Bulan sabit':['crescent moon','هِلَال','hilaal'],'Air wudhu':['ablution water','مَاء الْوُضُوء',"maa' al-wudhuu'"],'Berdoa':['praying','دُعَاء',"du'aa'"],'Kurma':['dates','تَمْر','tamr'],'Sedekah':['charity','صَدَقَة','shadaqah'],'Azan':['call to prayer','أَذَان','adzaan']
};

// ======================= KISAH HARI BESAR =======================
DONGENG.push(
 {id:'idulfitri', g:'islami', title:`Hari Raya Idul Fitri`, e:`🕌`, cc:`#E6F6EA`, pages:[
  [`🌙✨`,`Sebulan penuh kita berpuasa di bulan Ramadhan. Sekarang datang hari kemenangan: Idul Fitri!`],
  [`📢🕌`,`Malam takbiran, terdengar suara takbir: Allahu Akbar, Allahu Akbar, Allahu Akbar, laa ilaaha illallaahu wallaahu akbar!`,`Ayo ikut bertakbir: Allahu Akbar!||Allahu Akbar! Pintar!`],
  [`🎁🌾`,`Sebelum shalat Id, Ayah membayar zakat fitrah untuk berbagi dengan orang yang membutuhkan.`],
  [`👕✨`,`Pagi hari, Rara memakai baju terbaik dan makan sedikit sebelum berangkat shalat Id.`],
  [`🕌🤝`,`Setelah shalat, semua bersalaman dan saling memaafkan. Taqabbalallahu minna wa minkum!`],
  [`🏠💞`,`Lalu Rara bersilaturahim ke rumah Kakek, Nenek, dan tetangga. Hari yang penuh kasih sayang!`]
 ]}
);
ISLAMI.push(
 {id:'kurban', g:'nabi', title:`Nabi Ibrahim, Ismail, dan Kurban`, e:`🐑`, cc:`#FFF1D6`, pages:[
  [`🌙💭`,`Nabi Ibrahim 'alaihissalam bermimpi mendapat perintah dari Allah untuk menyembelih putranya, Ismail.`],
  [`💬💚`,`Nabi Ibrahim bertanya kepada Ismail. Ismail menjawab dengan sabar: "Wahai ayahku, lakukanlah apa yang diperintahkan kepadamu. InsyaAllah engkau akan mendapatiku termasuk orang yang sabar."`],
  [`🤍`,`Keduanya taat dan berserah diri kepada Allah.`],
  [`🐑✨`,`Allah sangat sayang kepada mereka. Allah mengganti Ismail dengan seekor hewan sembelihan yang besar.`,`Hewan apa yang menggantikan Ismail?||Hewan sembelihan yang besar, seperti domba!`],
  [`🕋🐄`,`Sejak itu, setiap Idul Adha umat Islam berkurban dan membagikan dagingnya kepada orang lain.`],
  [`💛`,`Pesan: Taat kepada Allah dan suka berbagi.`]
 ]},
 {id:'isramiraj', g:'nabi', title:`Isra Mi'raj`, e:`✨`, cc:`#EDE9FE`, pages:[
  [`🌙🕋`,`Pada suatu malam, Allah memperjalankan Nabi Muhammad shallallahu 'alaihi wa sallam dari Masjidil Haram di Makkah.`],
  [`✨🕌`,`Beliau sampai di Masjidil Aqsa di Palestina, dalam waktu satu malam saja. Perjalanan ini disebut Isra.`,`Isra itu perjalanan siang atau malam?||Malam hari!`],
  [`☁️⭐⭐`,`Lalu beliau naik ke langit yang tinggi. Perjalanan ini disebut Mi'raj.`],
  [`🤲`,`Di sana Allah memberikan perintah shalat lima waktu untuk umat Islam.`],
  [`🖐️`,`Shalat lima waktu: Subuh, Zuhur, Ashar, Maghrib, dan Isya. Ayo hitung dengan jari: satu, dua, tiga, empat, lima!`],
  [`💛`,`Pesan: Shalat adalah hadiah dari Allah. Yuk belajar shalat!`]
 ]}
);

// ======================= KEBUN HAFALAN =======================
// Hadits pendek pilihan. Mohon ditinjau ustadz sebelum publikasi.
const HADITS=[
 ['amal','إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ','Innamal a\'maalu bin-niyyaat.','Sesungguhnya amal itu tergantung niatnya.','HR. Bukhari & Muslim','🌱'],
 ['marah','لَا تَغْضَبْ','Laa taghdhab.','Jangan marah.','HR. Bukhari','😌'],
 ['malu','الْحَيَاءُ مِنَ الْإِيْمَانِ','Al-hayaa-u minal iimaan.','Malu itu sebagian dari iman.','HR. Bukhari & Muslim','🌷'],
 ['senyum','تَبَسُّمُكَ فِيْ وَجْهِ أَخِيْكَ لَكَ صَدَقَةٌ','Tabassumuka fii wajhi akhiika laka shadaqah.','Senyummu di hadapan saudaramu adalah sedekah.','HR. Tirmidzi','😊'],
 ['salam','أَفْشُوا السَّلَامَ بَيْنَكُمْ','Afsyus salaama bainakum.','Sebarkan salam di antara kalian.','HR. Muslim','👋'],
 ['hadiah','تَهَادَوْا تَحَابُّوْا','Tahaadau tahaabbuu.','Saling memberi hadiahlah, niscaya kalian saling mencintai.','HR. Bukhari (Al-Adab Al-Mufrad)','🎁'],
 ['bersih','الطُّهُوْرُ شَطْرُ الْإِيْمَانِ','Ath-thuhuuru syathrul iimaan.','Bersuci itu separuh dari iman.','HR. Muslim','💧'],
 ['quran','خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ','Khairukum man ta\'allamal qur\'aana wa \'allamah.','Sebaik-baik kalian adalah yang belajar Al-Qur\'an dan mengajarkannya.','HR. Bukhari','📖'],
 ['diam','مَنْ كَانَ يُؤْمِنُ بِاللّٰهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ','Man kaana yu\'minu billaahi wal yaumil aakhiri falyaqul khairan au liyashmut.','Siapa yang beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam.','HR. Bukhari & Muslim','🤫'],
 ['nasihat','الدِّيْنُ النَّصِيْحَةُ','Ad-diinun nashiihah.','Agama itu nasihat.','HR. Muslim','💬'],
 ['saudara','لَا يُؤْمِنُ أَحَدُكُمْ حَتّٰى يُحِبَّ لِأَخِيْهِ مَا يُحِبُّ لِنَفْسِهِ','Laa yu\'minu ahadukum hattaa yuhibba li akhiihi maa yuhibbu linafsih.','Tidak sempurna iman seseorang sampai ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya sendiri.','HR. Bukhari & Muslim','🤝'],
 ['lisan','الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُوْنَ مِنْ لِسَانِهِ وَيَدِهِ','Al-muslimu man salimal muslimuuna min lisaanihi wa yadih.','Muslim sejati adalah yang membuat muslim lainnya selamat dari lisan dan tangannya.','HR. Bukhari & Muslim','🕊️']
];

// 99 Asmaul Husna: [latin, Arab, arti]
const ASMA=[
 ['Ar-Rahmaan','الرحمن','Maha Pengasih'],['Ar-Rahiim','الرحيم','Maha Penyayang'],['Al-Malik','الملك','Maha Merajai'],['Al-Qudduus','القدوس','Maha Suci'],['As-Salaam','السلام','Maha Memberi Kesejahteraan'],
 ["Al-Mu'min",'المؤمن','Maha Memberi Keamanan'],['Al-Muhaimin','المهيمن','Maha Memelihara'],["Al-'Aziiz",'العزيز','Maha Perkasa'],['Al-Jabbaar','الجبار','Maha Kuasa'],['Al-Mutakabbir','المتكبر','Maha Memiliki Kebesaran'],
 ['Al-Khaaliq','الخالق','Maha Pencipta'],["Al-Baari'",'البارئ','Maha Mengadakan'],['Al-Mushawwir','المصور','Maha Membentuk Rupa'],['Al-Ghaffaar','الغفار','Maha Pengampun'],['Al-Qahhaar','القهار','Maha Menundukkan'],
 ['Al-Wahhaab','الوهاب','Maha Pemberi Karunia'],['Ar-Razzaaq','الرزاق','Maha Pemberi Rezeki'],['Al-Fattaah','الفتاح','Maha Pembuka Rahmat'],["Al-'Aliim",'العليم','Maha Mengetahui'],['Al-Qaabidh','القابض','Maha Menyempitkan'],
 ['Al-Baasith','الباسط','Maha Melapangkan'],['Al-Khaafidh','الخافض','Maha Merendahkan'],["Ar-Raafi'",'الرافع','Maha Meninggikan'],["Al-Mu'izz",'المعز','Maha Memuliakan'],['Al-Mudzill','المذل','Maha Menghinakan'],
 ["As-Samii'",'السميع','Maha Mendengar'],['Al-Bashiir','البصير','Maha Melihat'],['Al-Hakam','الحكم','Maha Menetapkan'],["Al-'Adl",'العدل','Maha Adil'],['Al-Lathiif','اللطيف','Maha Lembut'],
 ['Al-Khabiir','الخبير','Maha Mengenal'],['Al-Haliim','الحليم','Maha Penyantun'],["Al-'Azhiim",'العظيم','Maha Agung'],['Al-Ghafuur','الغفور','Maha Memberi Ampunan'],['Asy-Syakuur','الشكور','Maha Pembalas Budi'],
 ["Al-'Aliy",'العلي','Maha Tinggi'],['Al-Kabiir','الكبير','Maha Besar'],['Al-Hafiizh','الحفيظ','Maha Menjaga'],['Al-Muqiit','المقيت','Maha Pemberi Kecukupan'],['Al-Hasiib','الحسيب','Maha Membuat Perhitungan'],
 ['Al-Jaliil','الجليل','Maha Luhur'],['Al-Kariim','الكريم','Maha Pemurah'],['Ar-Raqiib','الرقيب','Maha Mengawasi'],['Al-Mujiib','المجيب','Maha Mengabulkan'],["Al-Waasi'",'الواسع','Maha Luas'],
 ['Al-Hakiim','الحكيم','Maha Bijaksana'],['Al-Waduud','الودود','Maha Mengasihi'],['Al-Majiid','المجيد','Maha Mulia'],["Al-Baa'its",'الباعث','Maha Membangkitkan'],['Asy-Syahiid','الشهيد','Maha Menyaksikan'],
 ['Al-Haqq','الحق','Maha Benar'],['Al-Wakiil','الوكيل','Maha Mewakili'],['Al-Qawiy','القوي','Maha Kuat'],['Al-Matiin','المتين','Maha Kokoh'],['Al-Waliy','الولي','Maha Melindungi'],
 ['Al-Hamiid','الحميد','Maha Terpuji'],['Al-Muhshii','المحصي','Maha Menghitung'],["Al-Mubdi'",'المبدئ','Maha Memulai'],["Al-Mu'iid",'المعيد','Maha Mengembalikan'],['Al-Muhyii','المحيي','Maha Menghidupkan'],
 ['Al-Mumiit','المميت','Maha Mematikan'],['Al-Hayy','الحي','Maha Hidup'],['Al-Qayyuum','القيوم','Maha Berdiri Sendiri'],['Al-Waajid','الواجد','Maha Penemu'],['Al-Maajid','الماجد','Maha Mulia'],
 ['Al-Waahid','الواحد','Maha Tunggal'],['Al-Ahad','الأحد','Maha Esa'],['Ash-Shamad','الصمد','Maha Dibutuhkan'],['Al-Qaadir','القادر','Maha Kuasa'],['Al-Muqtadir','المقتدر','Maha Berkuasa'],
 ['Al-Muqaddim','المقدم','Maha Mendahulukan'],["Al-Mu'akhkhir",'المؤخر','Maha Mengakhirkan'],['Al-Awwal','الأول','Maha Awal'],['Al-Aakhir','الآخر','Maha Akhir'],['Azh-Zhaahir','الظاهر','Maha Nyata'],
 ['Al-Baathin','الباطن','Maha Tersembunyi'],['Al-Waalii','الوالي','Maha Memerintah'],["Al-Muta'aalii",'المتعالي','Maha Tinggi'],['Al-Barr','البر','Maha Penderma'],['At-Tawwaab','التواب','Maha Penerima Taubat'],
 ['Al-Muntaqim','المنتقم','Maha Pemberi Balasan'],["Al-'Afuww",'العفو','Maha Pemaaf'],["Ar-Ra'uuf",'الرءوف','Maha Pengasih'],['Maalikul Mulk','مالك الملك','Pemilik Kerajaan'],['Dzul Jalaali wal Ikraam','ذو الجلال والإكرام','Pemilik Kebesaran dan Kemuliaan'],
 ['Al-Muqsith','المقسط','Maha Pemberi Keadilan'],["Al-Jaami'",'الجامع','Maha Mengumpulkan'],['Al-Ghaniy','الغني','Maha Kaya'],['Al-Mughnii','المغني','Maha Pemberi Kekayaan'],["Al-Maani'",'المانع','Maha Mencegah'],
 ['Adh-Dhaarr','الضار','Maha Pemberi Mudarat'],["An-Naafi'",'النافع','Maha Pemberi Manfaat'],['An-Nuur','النور','Maha Bercahaya'],['Al-Haadii','الهادي','Maha Pemberi Petunjuk'],["Al-Badii'",'البديع','Maha Pencipta yang Tiada Bandingnya'],
 ['Al-Baaqii','الباقي','Maha Kekal'],['Al-Waarits','الوارث','Maha Pewaris'],['Ar-Rasyiid','الرشيد','Maha Pandai'],['Ash-Shabuur','الصبور','Maha Sabar']
];

// Ikon untuk doa (urut sesuai buku Doa Sehari-hari)
const DOA_IKON=['✨','🌅','🚽','🍚','💛','📚','🏠','🚗','👨‍👩‍👧','🌍','🌙'];
const DOA_NAMA=['Basmalah','Doa Bangun Tidur','Doa Masuk Kamar Mandi','Doa Sebelum Makan','Doa Setelah Makan (Hamdalah)','Doa Sebelum Belajar','Doa Keluar Rumah','Doa Naik Kendaraan','Doa untuk Orang Tua','Doa Kebaikan Dunia Akhirat','Doa Sebelum Tidur'];

// Urutan perjalanan di Peta (peti harta setiap 4 hafalan)
const HAF_PATH=['doa-0','doa-3','doa-4','doa-10','doa-1','surat-1','surat-112','hadits-senyum','doa-6','surat-114','hadits-marah','asma-0','surat-113','doa-5','hadits-salam','asma-1','surat-108','doa-7','hadits-malu','asma-10','surat-110','doa-8','hadits-bersih','asma-16','surat-103','doa-2','hadits-hadiah','asma-18','surat-111','doa-9','hadits-quran','asma-25'];

// ======================= KEGIATAN TAMBAHAN (v1.6) =======================
const KEG_KAT=[['gerak','🏃','Gerak'],['tangan','✋','Motorik halus'],['bahasa','🗣️','Bahasa'],['hitung','🔢','Berhitung & logika'],['sains','🔬','Sains & alam'],['seni','🎨','Seni & musik'],['mandiri','🧼','Kemandirian'],['indra','🖐️','Sensorik'],['islami','🕌','Islami']];
['indra','tangan','tangan','indra','bahasa','seni','bahasa','gerak','tangan','bahasa','indra','seni','hitung','tangan','mandiri','bahasa','gerak','hitung','seni','hitung','sains','hitung','bahasa','hitung','islami','islami'].forEach((k,i)=>{ if(KEGIATAN[i]) KEGIATAN[i].k=k; });
KEGIATAN.push(
 {k:'tangan',u:[12,30],e:'🧻',t:'Tarik Tisu dari Kotak',bahan:'Kotak tisu bekas, kain perca atau saputangan',cara:['Masukkan kain perca ke kotak tisu bekas.','Biarkan anak menarik kain satu per satu.','Sebutkan warna setiap kain yang keluar.'],manfaat:'Melatih jari menjepit dan menarik, sekaligus mengenal warna.'},
 {k:'tangan',u:[18,48],e:'🫙',t:'Membuka & Menutup Wadah',bahan:'Wadah plastik bertutup ulir dan tutup tekan',cara:['Masukkan mainan kecil ke dalam wadah.','Contohkan cara memutar dan membuka tutup.','Biarkan anak mencoba sampai berhasil.'],manfaat:'Melatih kekuatan pergelangan tangan dan pantang menyerah.'},
 {k:'tangan',u:[24,60],e:'🧷',t:'Jepit Jemuran Warna-warni',bahan:'Jepitan jemuran, karton atau piring kertas',cara:['Beri tanda warna di tepi piring kertas.','Ajak anak menjepitkan jepitan sesuai warna.','Hitung jepitan yang sudah terpasang.'],manfaat:'Menguatkan jari untuk persiapan memegang pensil.'},
 {k:'tangan',u:[24,60],e:'🧵',t:'Meronce Sedotan',bahan:'Sedotan dipotong-potong, tali sepatu',cara:['Ikat ujung tali agar sedotan tidak lepas.','Masukkan potongan sedotan satu per satu.','Buat kalung atau gelang untuk Ayah/Bunda.'],manfaat:'Melatih koordinasi mata-tangan dan konsentrasi.',aman:'Awasi anak agar potongan sedotan tidak dimasukkan ke mulut.'},
 {k:'tangan',u:[36,72],e:'✂️',t:'Menggunting Kertas Bekas',bahan:'Gunting anak (ujung tumpul), kertas koran/brosur',cara:['Ajarkan cara memegang gunting: jempol di atas.','Mulai dengan menggunting pinggiran kertas.','Lanjutkan menggunting garis lurus, lalu tempel jadi kolase.'],manfaat:'Melatih motorik halus dan kemandirian.',aman:'Gunakan gunting khusus anak dan selalu dampingi.'},
 {k:'tangan',u:[30,72],e:'🫘',t:'Memindahkan Kacang dengan Sendok',bahan:'2 mangkuk, sendok, kacang merah atau pompom',cara:['Isi satu mangkuk dengan kacang.','Pindahkan kacang ke mangkuk lain pakai sendok.','Tantang: jangan sampai ada yang jatuh!'],manfaat:'Melatih kontrol tangan, fokus, dan kesabaran.',aman:'Kacang dapat tertelan. Gunakan pompom besar untuk anak di bawah 3 tahun.'},
 {k:'gerak',u:[18,60],e:'🦘',t:'Lompat Kodok & Jalan Bebek',bahan:'Tidak perlu apa-apa',cara:['Tirukan cara hewan berjalan: kodok melompat, bebek jalan jongkok, kepiting jalan menyamping.','Anak menebak hewan apa yang Ayah/Bunda tirukan.','Gantian, anak yang menirukan.'],manfaat:'Melatih keseimbangan, kekuatan kaki, dan imajinasi.'},
 {k:'gerak',u:[24,72],e:'🎈',t:'Jangan Biarkan Balon Jatuh',bahan:'1 balon',cara:['Tiup balon dan ikat.','Pukul balon ke atas bergantian.','Jaga agar balon tidak menyentuh lantai.'],manfaat:'Melatih koordinasi, kelincahan, dan kerja sama.',aman:'Buang pecahan balon segera karena berbahaya jika tertelan.'},
 {k:'gerak',u:[24,72],e:'🛣️',t:'Jalan di Atas Garis Selotip',bahan:'Selotip kertas',cara:['Tempel selotip di lantai membentuk garis lurus dan berkelok.','Ajak anak berjalan di atas garis seperti di jembatan.','Coba berjalan mundur atau sambil membawa bantal.'],manfaat:'Melatih keseimbangan dan konsentrasi.'},
 {k:'gerak',u:[30,72],e:'🎵',t:'Patung Musik',bahan:'Musik atau nyanyian',cara:['Putar musik atau bernyanyi, anak menari.','Saat musik berhenti, semua diam seperti patung.','Siapa yang bergerak, gantian menyanyi.'],manfaat:'Melatih kontrol diri, mendengar, dan gerak tubuh.'},
 {k:'bahasa',u:[18,48],e:'🧸',t:'Boneka Bercerita',bahan:'Boneka atau kaus kaki bergambar mata',cara:['Gerakkan boneka seolah sedang bicara.','Boneka bertanya: "Kamu tadi makan apa?"','Biarkan anak menjawab dan bercakap dengan boneka.'],manfaat:'Melatih kosakata, percakapan, dan rasa percaya diri.'},
 {k:'bahasa',u:[30,72],e:'👜',t:'Tebak Benda dalam Tas',bahan:'Tas kain, 5 benda sehari-hari',cara:['Masukkan benda ke tas tanpa dilihat anak.','Anak meraba satu benda dan menebak namanya.','Keluarkan dan ceritakan kegunaannya.'],manfaat:'Melatih indra peraba, kosakata, dan menjelaskan.'},
 {k:'bahasa',u:[36,72],e:'🔤',t:'Berburu Huruf di Rumah',bahan:'Kartu huruf atau kemasan makanan',cara:['Pilih satu huruf hari ini, misalnya B.','Cari benda berawalan B: bola, buku, bantal.','Tulis atau tempel huruf B di setiap benda.'],manfaat:'Mengenalkan bunyi huruf awal dengan cara menyenangkan.'},
 {k:'bahasa',u:[48,84],e:'🗞️',t:'Cari Kata di Kemasan',bahan:'Kemasan susu, sabun, atau brosur',cara:['Tunjukkan tulisan besar di kemasan.','Ajak anak membaca suku kata bersama.','Cari kata yang sama di kemasan lain.'],manfaat:'Melatih membaca awal dari benda sehari-hari.'},
 {k:'hitung',u:[24,60],e:'🍽️',t:'Menata Meja Makan',bahan:'Piring, sendok, gelas plastik',cara:['Tanya: "Kita makan berapa orang?"','Anak meletakkan satu piring untuk setiap orang.','Hitung sendok dan gelas yang dibutuhkan.'],manfaat:'Belajar korespondensi satu-satu dan membantu keluarga.'},
 {k:'hitung',u:[30,72],e:'🧺',t:'Mengelompokkan Cucian',bahan:'Pakaian bersih',cara:['Pisahkan pakaian Ayah, Bunda, dan anak.','Kelompokkan: baju, celana, kaus kaki.','Hitung berapa kaus kaki yang berpasangan.'],manfaat:'Melatih klasifikasi, berhitung, dan tanggung jawab.'},
 {k:'hitung',u:[36,72],e:'🛒',t:'Belanja Pura-pura',bahan:'Kemasan bekas, uang mainan atau tutup botol',cara:['Tata kemasan bekas seperti warung.','Beri harga sederhana: 1, 2, atau 3 tutup botol.','Anak menjadi pembeli, lalu gantian menjadi penjual.'],manfaat:'Mengenal angka, transaksi, dan sopan santun.'},
 {k:'hitung',u:[48,84],e:'⬅️',t:'Coding Tanpa Layar',bahan:'Kertas panah (→ ← ↑ ↓), mainan sebagai "robot"',cara:['Buat petak di lantai dengan selotip.','Letakkan mainan dan tujuan (misalnya kue).','Anak menyusun kartu panah, lalu jalankan "robot" sesuai panah.'],manfaat:'Melatih berpikir logis, urutan langkah, dan pemecahan masalah.'},
 {k:'hitung',u:[30,72],e:'📏',t:'Mengukur dengan Langkah',bahan:'Tidak perlu apa-apa',cara:['Ukur panjang kamar dengan langkah kaki anak.','Ukur lagi dengan langkah Ayah.','Bandingkan: mana yang lebih banyak, mengapa?'],manfaat:'Mengenal konsep panjang-pendek dan perbandingan.'},
 {k:'sains',u:[24,72],e:'🧊',t:'Es Batu Mencair',bahan:'Es batu, piring, mainan kecil yang dibekukan',cara:['Bekukan mainan kecil di dalam es.','Ajak anak mengamati es yang mencair.','Coba percepat dengan air hangat atau garam.'],manfaat:'Mengenal benda cair-padat dan sebab-akibat.'},
 {k:'sains',u:[24,72],e:'⛵',t:'Tenggelam atau Terapung?',bahan:'Baskom air, benda: sendok, daun, bola, batu, tutup botol',cara:['Tanya dulu: "Menurutmu tenggelam atau terapung?"','Masukkan benda satu per satu.','Kelompokkan hasilnya bersama.'],manfaat:'Melatih menebak, mengamati, dan berpikir ilmiah.',aman:'Selalu dampingi anak saat bermain air.'},
 {k:'sains',u:[30,72],e:'🌦️',t:'Mengamati Cuaca',bahan:'Kertas dan krayon',cara:['Setiap pagi lihat langit bersama.','Gambar cuacanya: cerah, berawan, atau hujan.','Di akhir pekan, hitung hari cerah dan hujan.'],manfaat:'Mengenal cuaca, mengamati, dan mencatat.'},
 {k:'sains',u:[36,84],e:'🐜',t:'Detektif Semut',bahan:'Remah roti, kaca pembesar (bila ada)',cara:['Letakkan remah roti di halaman.','Amati semut yang datang dan ke mana ia pergi.','Hitung semut dan ceritakan kerja sama mereka.'],manfaat:'Mengenal hewan, mengamati, dan belajar kerja sama.'},
 {k:'sains',u:[36,84],e:'🌑',t:'Main Bayangan Senter',bahan:'Senter, dinding putih',cara:['Matikan lampu, nyalakan senter ke dinding.','Buat bayangan hewan dengan tangan: burung, anjing, kelinci.','Dekatkan dan jauhkan tangan, lihat ukurannya berubah.'],manfaat:'Mengenal cahaya-bayangan dan melatih imajinasi.'},
 {k:'sains',u:[24,72],e:'🍌',t:'Kenali Buah dengan Indra',bahan:'Beberapa buah: pisang, jeruk, apel',cara:['Tutup mata anak dengan lembut.','Anak mencium dan meraba buah, lalu menebak.','Cicipi bersama dan sebut rasanya: manis, asam.'],manfaat:'Melatih indra dan kosakata rasa.',aman:'Perhatikan alergi makanan anak.'},
 {k:'seni',u:[18,60],e:'🖐️',t:'Cap Tangan & Kaki',bahan:'Cat air atau pewarna makanan, kertas besar',cara:['Oleskan cat ke telapak tangan anak.','Tempelkan di kertas, jadikan pohon, burung, atau ikan.','Tulis tanggal sebagai kenang-kenangan.'],manfaat:'Stimulasi sensorik dan kreativitas.',aman:'Gunakan cat yang aman untuk anak dan cuci tangan sesudahnya.'},
 {k:'seni',u:[30,72],e:'🍂',t:'Kolase Daun Kering',bahan:'Daun kering, lem, kertas',cara:['Kumpulkan daun di halaman bersama.','Susun daun menjadi gambar: ikan, pohon, atau kupu-kupu.','Tempel dan beri nama karyanya.'],manfaat:'Mengenal alam dan melatih kreativitas.'},
 {k:'seni',u:[24,60],e:'🥁',t:'Marching Band Botol',bahan:'Botol berisi beras, sendok, panci',cara:['Buat marakas dari botol berisi beras (tutup rapat).','Berbaris keliling rumah sambil bermain musik.','Ikuti irama: pelan, cepat, berhenti.'],manfaat:'Mengenal irama dan melatih kerja sama.'},
 {k:'mandiri',u:[24,60],e:'👕',t:'Latihan Memakai Baju',bahan:'Baju longgar, celana berkaret',cara:['Letakkan baju menghadap ke bawah.','Ajarkan: masukkan kepala dulu, lalu tangan.','Beri pujian walau belum rapi.'],manfaat:'Melatih kemandirian dan rasa percaya diri.'},
 {k:'mandiri',u:[24,60],e:'🦷',t:'Gosok Gigi Sambil Bernyanyi',bahan:'Sikat dan pasta gigi anak',cara:['Nyanyikan lagu pendek selama menggosok gigi.','Gosok atas, bawah, depan, belakang.','Biarkan anak menggosok, lalu Ayah/Bunda merapikan.'],manfaat:'Membiasakan kebersihan gigi dengan gembira.'},
 {k:'mandiri',u:[24,72],e:'🧸',t:'Rapikan Mainan Berlomba',bahan:'Kotak mainan',cara:['Hitung mundur dari 10 bersama.','Masukkan mainan ke kotaknya sebelum hitungan habis.','Beri tepuk tangan setelah rapi.'],manfaat:'Membiasakan tanggung jawab dan kerapian.'},
 {k:'mandiri',u:[36,84],e:'🥪',t:'Membuat Roti Isi Sendiri',bahan:'Roti tawar, selai atau meses, pisau oles plastik',cara:['Anak mengoles selai sendiri.','Tutup dengan roti lain dan potong menjadi segitiga.','Berbagi dengan anggota keluarga.'],manfaat:'Melatih kemandirian, motorik halus, dan berbagi.',aman:'Perhatikan alergi makanan anak.'},
 {k:'mandiri',u:[36,84],e:'🌱',t:'Menyiram Tanaman',bahan:'Gelas kecil atau penyiram mini, tanaman pot',cara:['Tentukan satu tanaman milik anak.','Siram setiap pagi bersama.','Amati daun baru setiap minggu.'],manfaat:'Belajar merawat makhluk hidup dan tanggung jawab.'},
 {k:'indra',u:[12,36],e:'🍚',t:'Bak Pasir Beras',bahan:'Wadah besar, beras atau oatmeal, sendok, gelas',cara:['Isi wadah dengan beras.','Sembunyikan mainan besar di dalamnya.','Ajak anak menuang, menciduk, dan mencari mainan.'],manfaat:'Stimulasi sensorik dan motorik halus.',aman:'Awasi agar beras tidak dimasukkan ke hidung atau telinga.'},
 {k:'indra',u:[12,48],e:'🫧',t:'Bermain Gelembung Sabun',bahan:'Air sabun, sedotan atau tutup botol berlubang',cara:['Tiup gelembung dan biarkan anak mengejarnya.','Hitung gelembung yang dipecahkan.','Ajak anak meniup sendiri dengan pelan.'],manfaat:'Melatih pernapasan, gerak, dan menghitung.'},
 {k:'indra',u:[18,48],e:'🔊',t:'Tebak Bunyi di Rumah',bahan:'Benda di rumah: kunci, gelas, kertas',cara:['Anak menutup mata.','Bunyikan benda: gemerincing kunci, ketuk gelas, remas kertas.','Anak menebak bunyi apa itu.'],manfaat:'Melatih pendengaran dan konsentrasi.'},
 {k:'islami',u:[24,72],e:'🤲',t:'Doa Sebelum Kegiatan',bahan:'Tidak perlu apa-apa',cara:['Pilih satu doa hari ini, misalnya doa sebelum makan.','Ucapkan bersama setiap kali melakukan kegiatannya.','Beri stiker bila anak ingat sendiri.'],manfaat:'Menanamkan kebiasaan berdoa sejak dini.'},
 {k:'islami',u:[36,84],e:'💝',t:'Kotak Sedekah Keluarga',bahan:'Kaleng atau kotak bekas',cara:['Hias kotak bersama anak.','Setiap hari anak memasukkan uang koin.','Di akhir bulan, berikan kepada yang membutuhkan bersama anak.'],manfaat:'Mengenalkan sedekah, berbagi, dan empati.'},
 {k:'islami',u:[36,84],e:'🌙',t:'Cerita Nabi Sebelum Tidur',bahan:'Buku kisah nabi atau menu Kisah Islami',cara:['Matikan layar 30 menit sebelum tidur.','Ceritakan satu kisah nabi dengan suara lembut.','Tanya: "Apa yang kamu suka dari Nabi ini?"'],manfaat:'Mengenalkan teladan nabi dan menenangkan sebelum tidur.'}
);
