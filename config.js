/* ============================================================
   KONFIGURASI: ubah teks dan media di file ini saja.
   Media boleh berupa GIF/PNG/WEBP/SVG (gambar) atau MP4/WEBM (video).
   Taruh file di folder "assets/" lalu tulis path-nya, contoh: "assets/bunga.mp4".
   Kosongkan ("") untuk memakai gambar bawaan (emoji / SVG).
   ============================================================ */
window.CONFIG = {
  penerima: "sayang",
  pengirim: "albinn",
  musik: "",                       // contoh: "assets/lagu.mp3" (mulai saat tombol ✓ ditekan)

  gate: {                          // Layar 1
    media: "assets/2.gif",         // contoh: "assets/hai.gif"
    judul: "hi, my sweetieee",      // {penerima} otomatis diganti
    sub: "maafin aku yaa udah bikin kamu ga mood dan kesell sama aku sayang:("
  },

  please: {                        // Layar 2 (muncul kalau menekan ✕)
    media: "assets/1.gif",         // contoh: "assets/please.gif"
    judul: "pleasee sayang",
    sub: "aku udah nyesell tadi bikin kamu ga mood sayangg:( huhuhu."
  },

  bunga: {                         // Layar 3 (animasi bunga)
    media: "assets/3.gif",                     // contoh: "assets/bunga.mp4" atau "assets/bunga.gif"
    judul: "inii bungaaa buat kamuuu, karena kamu mauu maafin akuu hehehe",
    sub: "suratnya di klik ya sayanggg."
  },

  surat: {                         // Layar 4 (isi surat)
    judul: "maafin aku, sayang:(",
    paragraf: [
      "aku benar-benar minta maaf sudah bikin kamu kesel dan ga mood. aku tahu kata maaf engga bisa bikin kamu mood lagii, tapi aku mau kamu tahu kalo aku benner-bener bilang dari hati aku yang paling dalam.",
      "aku engga mau kamu ngerasa sedih, engga mood ke aku, atau kesel ke aku lama-lama. soalnya kalo kamu lama kesel dan ga mood nya. aku sedih sekali sayang:(.",
      "aku sadar aku salah tadi sayang sudah gitu dan alhasil bikin kamu kesel dan ga mood. aku bakal berusaha ga bikin kamu ga mood dan kesel lagi karena hal tadi.",
      "sekali lagi maafin aku ya sayang."
    ],
    penutup: "love youu",
    tombolTutup: "tutup surat"
  }
};
