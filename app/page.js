import { db, siapkanTabel } from "../lib/db";
import { sudahLogin } from "../lib/auth";
import { NAMA, NIM, NAMA_TOKO, SLOGAN } from "../lib/identitas";
import { login, logout, tambahProduk, hapusProduk, isiContoh } from "./actions";

export const dynamic = "force-dynamic"; // selalu ambil data terbaru

function ikon(nama) {
  const n = nama.toLowerCase();
  if (n.includes("brownie") || n.includes("coklat") || n.includes("cokelat")) return "🍫";
  if (n.includes("donat")) return "🍩";
  if (n.includes("cookie") || n.includes("nastar") || n.includes("kering")) return "🍪";
  if (n.includes("cupcake") || n.includes("muffin")) return "🧁";
  if (n.includes("roti")) return "🍞";
  return "🍰";
}

export default async function Home({ searchParams }) {
  const { gagal, q = "" } = await searchParams;
  const admin = await sudahLogin();
  const sql = db();
  await siapkanTabel(sql);
  const produk = await sql`SELECT * FROM produk ORDER BY id DESC`;

  const kata = String(q).trim().toLowerCase();
  const tampil = produk.filter((p) => p.nama.toLowerCase().includes(kata));

  return (
    <>
      <nav>
        <b>🧁 {NAMA_TOKO}</b>
        <div><a href="#katalog">Katalog</a><a href="#admin">{admin ? "Kelola" : "Login admin"}</a></div>
      </nav>

      <header>
        <div className="hiasan">🍰 🧁 🍩 🍪</div>
        <span className="label">Dipanggang setiap pagi</span>
        <h1>{NAMA_TOKO}</h1>
        <p>{SLOGAN}</p>
        <a className="tombol" href="#katalog">Lihat menu kue</a>
      </header>

      <main>
        <ul className="unggul">
          <li><b>🥚 Bahan segar</b>Dipilih setiap hari</li>
          <li><b>👩‍🍳 Buatan rumahan</b>Resep keluarga</li>
          <li><b>🎁 Cocok untuk hadiah</b>Arisan dan acara</li>
        </ul>

        <section id="katalog">
          <h2>Katalog Produk <span>{produk.length} produk</span></h2>
          <form className="cari" action="/#katalog">
            <input name="q" defaultValue={q} placeholder="Cari kue favoritmu..." aria-label="Cari produk" />
            <button>Cari</button>
          </form>
          {tampil.length === 0 && <p>{kata ? "Produk tidak ditemukan." : "Belum ada produk."}</p>}
          <div className="grid">
            {tampil.map((p) => (
              <article key={p.id} className="kartu">
                <div className="gambar">{ikon(p.nama)}</div>
                <h3>{p.nama}</h3>
                <p>{p.deskripsi}</p>
                <b>Rp{p.harga.toLocaleString("id-ID")}</b>
                {admin && (
                  <form action={hapusProduk}>
                    <input type="hidden" name="id" value={p.id} />
                    <button className="hapus">Hapus</button>
                  </form>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="admin" className="panel">
          {admin ? (
            <>
              <h2>Tambah produk</h2>
              <form action={tambahProduk}>
                <label>Nama produk<input name="nama" required maxLength={100} placeholder="Contoh: Bolu Pandan" /></label>
                <label>Harga (Rp)<input name="harga" type="number" required min="0" max="100000000" placeholder="25000" /></label>
                <label>Deskripsi<textarea name="deskripsi" rows={3} maxLength={300} placeholder="Keterangan singkat" /></label>
                <button>Simpan produk</button>
              </form>
              <form action={isiContoh}><button className="hapus">Isi 8 contoh produk</button></form>
              <form action={logout}><button className="hapus">Keluar</button></form>
            </>
          ) : (
            <>
              <h2>Login admin</h2>
              <p>Masuk untuk menambah atau menghapus produk.</p>
              {gagal && <p className="galat">Kata sandi salah.</p>}
              <form action={login}>
                <label>Kata sandi<input name="sandi" type="password" required /></label>
                <button>Masuk</button>
              </form>
            </>
          )}
        </section>
      </main>

      <footer>Dibuat oleh {NAMA}, NIM {NIM}. Tugas Cloud Computing, di-deploy di Vercel.</footer>
    </>
  );
}
