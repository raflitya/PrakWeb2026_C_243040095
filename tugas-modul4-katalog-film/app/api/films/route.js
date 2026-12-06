import { NextResponse } from "next/server";
import { getSemuaFilm, validasiPayloadFilm } from "@/lib/filmStore";

// GET /api/films, /api/films?cari=dune, /api/films?genre=Sci-Fi, /api/films?status=watched
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get("cari") || "").trim().toLowerCase();
  const genre = (searchParams.get("genre") || "").trim();
  const status = (searchParams.get("status") || "").trim().toLowerCase();

  let hasil = [...getSemuaFilm()];

  if (kataKunci) {
    hasil = hasil.filter(
      (film) =>
        film.judul.toLowerCase().includes(kataKunci) ||
        film.sutradara.toLowerCase().includes(kataKunci)
    );
  }

  if (genre && genre !== "Semua") {
    hasil = hasil.filter(
      (film) => film.genre.toLowerCase() === genre.toLowerCase()
    );
  }

  if (status === "watched" || status === "sudah") {
    hasil = hasil.filter((film) => film.sudahDitonton === true);
  } else if (status === "watchlist" || status === "belum") {
    hasil = hasil.filter((film) => film.sudahDitonton === false);
  }

  return NextResponse.json(
    { total: hasil.length, data: hasil },
    { status: 200 }
  );
}

// POST /api/films — Tambah film baru dengan validasi input (400 Bad Request)
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON pada body request tidak valid." },
      { status: 400 }
    );
  }

  const hasilValidasi = validasiPayloadFilm(body, { partial: false });
  if (!hasilValidasi.valid) {
    return NextResponse.json(
      {
        pesan: hasilValidasi.errors[0],
        errors: hasilValidasi.errors,
      },
      { status: 400 }
    );
  }

  const daftarFilm = getSemuaFilm();
  const idBaru =
    daftarFilm.length > 0 ? Math.max(...daftarFilm.map((f) => f.id)) + 1 : 1;

  const filmBaru = {
    id: idBaru,
    ...hasilValidasi.data,
  };

  daftarFilm.push(filmBaru);

  return NextResponse.json(
    { pesan: "Film berhasil ditambahkan ke katalog.", data: filmBaru },
    { status: 201 }
  );
}
