import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'RutaViva | Explorador de Destinos con Next.js y Supabase',
  description:
    'Landing page moderna de viajes y aventura construida con Next.js App Router, rutas dinámicas y Supabase.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold tracking-tight text-white">
              Ruta<span className="text-sky-400">Viva</span>
            </Link>
            <nav className="flex items-center gap-5 text-sm text-slate-300">
              <Link href="/" className="hover:text-white transition">
                Inicio
              </Link>
              <Link href="/categorias/volcanes" className="hover:text-white transition">
                Volcanes
              </Link>
              <Link href="/categorias/playas" className="hover:text-white transition">
                Playas
              </Link>
              <Link href="/categorias/cultura" className="hover:text-white transition">
                Cultura
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>

        <footer className="mt-16 border-t border-slate-800 py-8 text-center text-sm text-slate-400">
          RutaViva · Next.js App Router + Supabase Serverless · 2026
        </footer>
      </body>
    </html>
  );
}
