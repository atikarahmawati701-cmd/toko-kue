"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db, siapkanTabel } from "../lib/db";
import { sudahLogin, masukAdmin, keluarAdmin } from "../lib/auth";

export async function login(formData) {
  const ok = await masukAdmin(String(formData.get("sandi") || ""));
  redirect(ok ? "/#admin" : "/?gagal=1#admin");
}

export async function logout() {
  await keluarAdmin();
  redirect("/");
}

export async function tambahProduk(formData) {
  if (!(await sudahLogin())) return;
  const nama = String(formData.get("nama") || "").trim().slice(0, 100);
  const harga = Number(formData.get("harga"));
  const deskripsi = String(formData.get("deskripsi") || "").trim().slice(0, 300);
  if (!nama || !Number.isInteger(harga) || harga < 0 || harga > 100000000) return;

  const sql = db();
  await siapkanTabel(sql);
  await sql`INSERT INTO produk (nama, harga, deskripsi) VALUES (${nama}, ${harga}, ${deskripsi})`;
  revalidatePath("/");
}

export async function hapusProduk(formData) {
  if (!(await sudahLogin())) return;
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id)) return;
  await db()`DELETE FROM produk WHERE id = ${id}`;
  revalidatePath("/");
}

const CONTOH = [
  ["Bolu Pandan", 35000, "Bolu lembut dengan wangi pandan asli."],
  ["Brownies Cokelat", 40000, "Fudgy, legit, dan penuh cokelat."],
  ["Kue Lapis Legit", 85000, "Lapisan tipis beraroma mentega."],
  ["Donat Gula", 30000, "Isi 6, empuk bertabur gula halus."],
  ["Nastar Nanas", 65000, "Satu toples nastar dengan selai nanas."],
  ["Cupcake Stroberi", 45000, "Isi 6 dengan krim stroberi."],
  ["Roti Sobek Keju", 28000, "Roti hangat dengan isian keju gurih."],
  ["Cookies Choco Chip", 38000, "Renyah di luar, lembut di dalam."],
];

export async function isiContoh() {
  if (!(await sudahLogin())) return;
  const sql = db();
  await siapkanTabel(sql);
  for (const [nama, harga, deskripsi] of CONTOH) {
    // lewati jika nama sudah ada, agar tidak dobel
    await sql`INSERT INTO produk (nama, harga, deskripsi)
      SELECT ${nama}::varchar, ${harga}::int, ${deskripsi}::varchar
      WHERE NOT EXISTS (SELECT 1 FROM produk WHERE nama = ${nama}::varchar)`;
  }
  revalidatePath("/");
}
