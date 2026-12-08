"use server";
import { revalidatePath } from "next/cache";
import { db, siapkanTabel } from "../lib/db";

export async function tambahProduk(formData) {
  const nama = String(formData.get("nama") || "").trim().slice(0, 100);
  const harga = Number(formData.get("harga"));
  const deskripsi = String(formData.get("deskripsi") || "").trim().slice(0, 300);
  if (!nama || !Number.isInteger(harga) || harga < 0 || harga > 100000000) return;

  const sql = db();
  await siapkanTabel(sql);
  await sql`INSERT INTO produk (nama, harga, deskripsi) VALUES (${nama}, ${harga}, ${deskripsi})`;
  revalidatePath("/");
}
