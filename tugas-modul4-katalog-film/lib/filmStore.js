const DATA_FILM_AWAL = [
  {
    id: 1,
    judul: "Interstellar",
    sutradara: "Christopher Nolan",
    genre: "Sci-Fi",
    tahun: 2014,
    rating: 8.7,
    sudahDitonton: true,
    sinopsis:
      "Sekelompok penjelajah luar angkasa melakukan perjalanan melalui lubang cacing demi mencari planet layak huni bagi umat manusia.",
  },
  {
    id: 2,
    judul: "Spirited Away",
    sutradara: "Hayao Miyazaki",
    genre: "Animasi",
    tahun: 2001,
    rating: 8.6,
    sudahDitonton: true,
    sinopsis:
      "Chihiro tersesat ke dunia roh dan harus bekerja di pemandian gaib untuk menyelamatkan kedua orang tuanya.",
  },
  {
    id: 3,
    judul: "Parasite",
    sutradara: "Bong Joon-ho",
    genre: "Thriller",
    tahun: 2019,
    rating: 8.5,
    sudahDitonton: false,
    sinopsis:
      "Keluarga Kim yang serba kekurangan perlahan menyusup ke dalam kehidupan keluarga Park yang kaya raya.",
  },
  {
    id: 4,
    judul: "Dune: Part Two",
    sutradara: "Denis Villeneuve",
    genre: "Sci-Fi",
    tahun: 2024,
    rating: 8.5,
    sudahDitonton: false,
    sinopsis:
      "Paul Atreides bersatu dengan suku Fremen di gurun Arrakis untuk menuntut balas atas kehancuran keluarganya.",
  },
  {
    id: 5,
    judul: "The Grand Budapest Hotel",
    sutradara: "Wes Anderson",
    genre: "Komedi",
    tahun: 2014,
    rating: 8.1,
    sudahDitonton: true,
    sinopsis:
      "Petualangan penuh gaya seorang concierge legendaris dan pelayan lobi setianya di hotel Eropa klasik.",
  },
  {
    id: 6,
    judul: "Whiplash",
    sutradara: "Damien Chazelle",
    genre: "Drama",
    tahun: 2014,
    rating: 8.5,
    sudahDitonton: false,
    sinopsis:
      "Drummer jazz muda berambisi besar menghadapi metode latihan keras seorang konduktor perfeksionis.",
  },
];

if (!globalThis.katalogFilmStore) {
  globalThis.katalogFilmStore = [...DATA_FILM_AWAL];
}

export function getSemuaFilm() {
  return globalThis.katalogFilmStore;
}

export function setSemuaFilm(daftarBaru) {
  globalThis.katalogFilmStore = daftarBaru;
}

export function cariFilmById(id) {
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return null;
  }
  return getSemuaFilm().find((film) => film.id === numericId) || null;
}

const ALLOWED_FIELDS = [
  "judul",
  "sutradara",
  "genre",
  "tahun",
  "rating",
  "sudahDitonton",
  "sinopsis",
];

/**
 * Validasi payload film untuk POST (partial=false) maupun PATCH (partial=true).
 * Mengembalikan { valid: boolean, data?: object, errors?: string[] }.
 */
export function validasiPayloadFilm(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      valid: false,
      errors: ["Body request harus berupa objek JSON yang valid."],
    };
  }

  const errors = [];
  const data = {};

  if (partial) {
    const hasKnownField = ALLOWED_FIELDS.some((field) =>
      Object.prototype.hasOwnProperty.call(body, field)
    );
    if (!hasKnownField) {
      return {
        valid: false,
        errors: [
          "Minimal satu field valid (judul, sutradara, genre, tahun, rating, sudahDitonton, sinopsis) harus dikirim.",
        ],
      };
    }
  }

  if (!partial || Object.prototype.hasOwnProperty.call(body, "judul")) {
    const judul = typeof body.judul === "string" ? body.judul.trim() : "";
    if (!judul) {
      errors.push("Judul film wajib diisi.");
    } else if (judul.length > 120) {
      errors.push("Judul film maksimal 120 karakter.");
    } else {
      data.judul = judul;
    }
  }

  if (!partial || Object.prototype.hasOwnProperty.call(body, "sutradara")) {
    const sutradara =
      typeof body.sutradara === "string" ? body.sutradara.trim() : "";
    if (!sutradara) {
      errors.push("Nama sutradara wajib diisi.");
    } else if (sutradara.length > 100) {
      errors.push("Nama sutradara maksimal 100 karakter.");
    } else {
      data.sutradara = sutradara;
    }
  }

  if (!partial || Object.prototype.hasOwnProperty.call(body, "genre")) {
    const genre = typeof body.genre === "string" ? body.genre.trim() : "";
    if (!genre) {
      errors.push("Genre film wajib diisi.");
    } else {
      data.genre = genre;
    }
  }

  if (!partial || Object.prototype.hasOwnProperty.call(body, "tahun")) {
    const tahun = Number(body.tahun);
    if (!Number.isInteger(tahun) || tahun < 1888 || tahun > 2030) {
      errors.push("Tahun rilis harus berupa bilangan bulat antara 1888 dan 2030.");
    } else {
      data.tahun = tahun;
    }
  }

  if (!partial || Object.prototype.hasOwnProperty.call(body, "rating")) {
    const rating = Number(body.rating);
    if (
      body.rating === "" ||
      body.rating === null ||
      body.rating === undefined ||
      Number.isNaN(rating) ||
      !Number.isFinite(rating) ||
      rating < 0 ||
      rating > 10
    ) {
      errors.push("Rating harus berupa angka antara 0 hingga 10.");
    } else {
      data.rating = Math.round(rating * 10) / 10;
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, "sudahDitonton")) {
    if (typeof body.sudahDitonton !== "boolean") {
      errors.push("Status sudahDitonton harus berupa boolean (true/false).");
    } else {
      data.sudahDitonton = body.sudahDitonton;
    }
  } else if (!partial) {
    data.sudahDitonton = false;
  }

  if (Object.prototype.hasOwnProperty.call(body, "sinopsis")) {
    if (typeof body.sinopsis !== "string") {
      errors.push("Sinopsis harus berupa teks.");
    } else {
      data.sinopsis = body.sinopsis.trim();
    }
  } else if (!partial) {
    data.sinopsis = "";
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, data };
}
