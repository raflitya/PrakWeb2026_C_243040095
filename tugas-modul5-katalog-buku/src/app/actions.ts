"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type ActionState = {
  status: "idle" | "success" | "error";
  message: string;
  timestamp?: number;
};

type ParsedBookPayload =
  | {
      ok: true;
      data: {
        title: string;
        author: string;
        category: string;
        year: number;
        available: boolean;
      };
    }
  | { ok: false; error: string };

/**
 * Validasi input form buku agar kolom wajib tidak kosong dan tahun terbit valid.
 */
function parseBookFormData(formData: FormData): ParsedBookPayload {
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() || "Umum";
  const yearRaw = String(formData.get("year") ?? "").trim();
  const availableRaw = String(formData.get("available") ?? "true");

  if (!title) {
    return { ok: false, error: "Judul buku tidak boleh kosong." };
  }
  if (!author) {
    return { ok: false, error: "Nama penulis tidak boleh kosong." };
  }
  if (!yearRaw) {
    return { ok: false, error: "Tahun terbit tidak boleh kosong." };
  }

  const year = Number.parseInt(yearRaw, 10);
  if (!Number.isInteger(year) || year < 1000 || year > 2100) {
    return {
      ok: false,
      error: "Tahun terbit harus berupa angka valid (1000 - 2100).",
    };
  }

  const available = availableRaw === "true" || availableRaw === "on";

  return {
    ok: true,
    data: { title, author, category, year, available },
  };
}

export async function createBook(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = parseBookFormData(formData);
  if (!parsed.ok) {
    return { status: "error", message: parsed.error, timestamp: Date.now() };
  }

  try {
    await prisma.book.create({
      data: parsed.data,
    });
    revalidatePath("/");
    return {
      status: "success",
      message: `Buku "${parsed.data.title}" berhasil ditambahkan ke katalog.`,
      timestamp: Date.now(),
    };
  } catch (err) {
    console.error("createBook error:", err);
    return {
      status: "error",
      message: "Gagal menyimpan buku ke database. Periksa koneksi Supabase.",
      timestamp: Date.now(),
    };
  }
}

export async function updateBook(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const idRaw = String(formData.get("id") ?? "").trim();
  const id = Number.parseInt(idRaw, 10);
  if (!Number.isInteger(id) || id <= 0) {
    return {
      status: "error",
      message: "ID buku tidak valid.",
      timestamp: Date.now(),
    };
  }

  const parsed = parseBookFormData(formData);
  if (!parsed.ok) {
    return { status: "error", message: parsed.error, timestamp: Date.now() };
  }

  try {
    await prisma.book.update({
      where: { id },
      data: parsed.data,
    });
    revalidatePath("/");
    return {
      status: "success",
      message: `Data buku "${parsed.data.title}" berhasil diperbarui.`,
      timestamp: Date.now(),
    };
  } catch (err) {
    console.error("updateBook error:", err);
    return {
      status: "error",
      message: "Gagal memperbarui data buku.",
      timestamp: Date.now(),
    };
  }
}

export async function toggleBookAvailability(
  id: number,
  currentAvailable: boolean
): Promise<ActionState> {
  if (!Number.isInteger(id) || id <= 0) {
    return { status: "error", message: "ID buku tidak valid." };
  }

  try {
    await prisma.book.update({
      where: { id },
      data: { available: !currentAvailable },
    });
    revalidatePath("/");
    return {
      status: "success",
      message: !currentAvailable
        ? "Status buku diubah menjadi Tersedia."
        : "Status buku diubah menjadi Dipinjam.",
    };
  } catch (err) {
    console.error("toggleBookAvailability error:", err);
    return { status: "error", message: "Gagal mengubah status ketersediaan." };
  }
}

export async function deleteBook(id: number): Promise<ActionState> {
  if (!Number.isInteger(id) || id <= 0) {
    return { status: "error", message: "ID buku tidak valid." };
  }

  try {
    await prisma.book.delete({
      where: { id },
    });
    revalidatePath("/");
    return {
      status: "success",
      message: "Buku berhasil dihapus dari katalog.",
    };
  } catch (err) {
    console.error("deleteBook error:", err);
    return { status: "error", message: "Gagal menghapus buku." };
  }
}
