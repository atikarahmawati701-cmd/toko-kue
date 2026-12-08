import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Kata sandi admin disimpan di environment variable ADMIN_PASSWORD
const token = (kunci) => createHmac("sha256", kunci).update("admin").digest("hex");
const sama = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function sudahLogin() {
  const kunci = process.env.ADMIN_PASSWORD;
  const isi = (await cookies()).get("admin")?.value || "";
  return Boolean(kunci) && sama(isi, token(kunci));
}

export async function masukAdmin(sandi) {
  const kunci = process.env.ADMIN_PASSWORD;
  if (!kunci || !sama(token(sandi), token(kunci))) return false;
  (await cookies()).set("admin", token(kunci), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", maxAge: 60 * 60 * 2,
  });
  return true;
}

export async function keluarAdmin() {
  (await cookies()).delete("admin");
}
