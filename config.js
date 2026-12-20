/* =====================================================================
   PENGATURAN — ubah isi bagian ini saja.
   FOTO & LAGU memakai LINK LANGSUNG (https://.../foto.jpg , https://.../lagu.mp3):
   - Foto: upload ke ImgBB / Postimages, lalu salin "Direct link" (berakhiran .jpg/.png).
   - Lagu: harus file audio langsung (.mp3). Link YouTube/Spotify TIDAK bisa.
   - Tes: tempel link di browser. Kalau yang muncul hanya gambar / terputar audio, berarti benar.
   Kosongkan "" bila belum punya link: foto tampil sebagai gambar pengganti,
   dan tombol lagu menampilkan pengingat.
   ===================================================================== */
const CONFIG={
 untuk:"Syahira", dari:"Rizqi", tanggal:"19 Des 2026", judul:"BUKU KECIL KITA",
 lagu:{
  latar:"https://files.catbox.moe/5766dl.mp3",     /* link mp3 MUSIK LATAR: mulai otomatis saat tombol Mulai; matikan lewat tombol speaker */
  favorit:"https://files.catbox.moe/5766dl.mp3",   /* link mp3 LAGU FAVORIT: diputar saat piringan hitam diketuk (musik latar berhenti sementara) */
  judul:"laguu kitaa", teks:"setiap lagu ini muter, aku langsung inget kamu"
 },
 foto:{
  koleksi:["https://files.catbox.moe/vi2m3u.jpg","https://files.catbox.moe/3wkqtf.jpg","https://files.catbox.moe/jdbnco.jpg","https://files.catbox.moe/kh6vkm.jpg","https://files.catbox.moe/jdbnco.jpg","https://files.catbox.moe/3dmj99.JPG"],   /* 6 foto: 3 strip biru + 3 polaroid */
  kamera:["https://files.catbox.moe/0em0aa.JPG","https://files.catbox.moe/f51vyy.JPG"],                /* foto yang keluar dari kamera (maks. 3) */
  mabar:"https://files.catbox.moe/itkb74.png"                       /* 1 foto besar */
 },
 surat:{
  judul:"untukkk my bubuuyp tercinta",
  isi:"jujur yaaa, aku lagi pengen nulis ini panjang-panjang buat kamuuu, mumpung lagi kepikiran bangett. dan makin ke sini rasanya malah makin dalammm.\n\nkadang aku sendiri suka kagettt, kok bisa ya ada satu orang yang kehadirannya ngaruh bangett ke mood, ke cara aku mikir, sampai ke hal-hal kecil di hari-hari akuuu.\n\ncinta aku ke kamuuu bukan yang sekadar lewat atau cuma manis di awalll. aku beneran cinta bangett sama kamuu, sama cara kamu ketawa, cara kamu cerita hal-hal random, bahkan sama sisi-sisi kamu yang kadang bikin aku gemes sendirii. kamu udah jadi rumah.",
  penutup:"SAYAANGGGG DEDEE SELAMANYAAA"
 },
 teks:{ koleksi:"My syahira sayaangg", kamera:"My pacarr tercintaaa", sub:"hari yang pengen aku ulang terus", mabar:"mabarr kitaaa",
  daftarJudul:"yang bikinn aku inget terus", penutupKecil:"HALAMAN TERAKHIR, BUAT KAMU", terimaKasih:"MAKASIHH YAA!", cinta:"ILOVEE YOUU" },
 daftar:["kamu ketawaa sampe capee","ngegosip bareunggg","seringg nangisssss","ketawaaa bareunggg"]
};
