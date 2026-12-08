import "./globals.css";
import { NAMA_TOKO } from "../lib/identitas";

export const metadata = { title: NAMA_TOKO };

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
