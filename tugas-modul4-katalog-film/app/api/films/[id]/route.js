import { NextResponse } from "next/server";
import {
  cariFilmById,
  getSemuaFilm,
  setSemuaFilm,
  validasiPayloadFilm,
} from "@/lib/filmStore";

// GET /api/films/:id
export async function GET(request, { params }) {
  const { id } = await params;
  const film = cariFilmById(id);

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: film }, { status: 200 });
}

// PATCH /api/films/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const film = cariFilmById(id);

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON pada body request tidak valid." },
      { status: 400 }
    );
  }

  const hasilValidasi = validasiPayloadFilm(body, { partial: true });
  if (!hasilValidasi.valid) {
    return NextResponse.json(
      {
        pesan: hasilValidasi.errors[0],
        errors: hasilValidasi.errors,
      },
      { status: 400 }
    );
  }

  Object.assign(film, hasilValidasi.data);

  return NextResponse.json(
    { pesan: "Data film berhasil diperbarui.", data: film },
    { status: 200 }
  );
}

// DELETE /api/films/:id
export async function DELETE(request, { params }) {
  const { id } = await params;
  const film = cariFilmById(id);

  if (!film) {
    return NextResponse.json(
      { pesan: `Film dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  const daftarBaru = getSemuaFilm().filter((f) => f.id !== film.id);
  setSemuaFilm(daftarBaru);

  return NextResponse.json(
    { pesan: `Film "${film.judul}" (ID ${id}) berhasil dihapus.`, data: film },
    { status: 200 }
  );
}
