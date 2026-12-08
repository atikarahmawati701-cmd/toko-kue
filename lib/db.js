import { neon } from "@neondatabase/serverless";

// Kredensial hanya dibaca dari environment variable, tidak ditulis di kode
export function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL belum diatur");
  return neon(process.env.DATABASE_URL);
}

export async function siapkanTabel(sql) {
  await sql`CREATE TABLE IF NOT EXISTS produk (
    id SERIAL PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    harga INTEGER NOT NULL,
    deskripsi VARCHAR(300) NOT NULL DEFAULT '',
    dibuat TIMESTAMPTZ NOT NULL DEFAULT now()
  )`;
}
