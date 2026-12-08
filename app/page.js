import { db, siapkanTabel } from "../lib/db";
import { NAMA, NIM, NAMA_TOKO, SLOGAN } from "../lib/identitas";
import { tambahProduk } from "./actions";

export const dynamic = "force-dynamic"; // selalu ambil data terbaru

export default async function Home() {
  const sql = db();
  await siapkanTabel(sql);
  const produk = await sql`SELECT * FROM produk ORDER BY id DESC`;

  return (
    <main>
      <header>
        <small>KATALOG PRODUK</small>
        <h1>{NAMA_TOKO}</h1>
        <p>{SLOGAN}</p>
      </header>

      <div className="grid">
        <form action={tambahProduk} className="kartu">
          <h2>Tambah produk</h2>
          <label>Nama produk<input name="nama" required maxLength={100} placeholder="Contoh: Bolu Pandan" /></label>
          <label>Harga (Rp)<input name="harga" type="number" required min="0" max="100000000" placeholder="25000" /></label>
          <label>Deskripsi<textarea name="deskripsi" rows={3} maxLength={300} placeholder="Keterangan singkat" /></label>
          <button type="submit">Simpan produk</button>
        </form>

        <section>
          <h2>Daftar produk ({produk.length})</h2>
          {produk.length === 0 && <p>Belum ada produk.</p>}
          {produk.map((p) => (
            <article key={p.id} className="kartu produk">
              <div><strong>{p.nama}</strong><p>{p.deskripsi}</p></div>
              <b>Rp{p.harga.toLocaleString("id-ID")}</b>
            </article>
          ))}
        </section>
      </div>

      <footer>Dibuat oleh {NAMA}, NIM {NIM}. Tugas Cloud Computing, di-deploy di Vercel.</footer>
    </main>
  );
}
