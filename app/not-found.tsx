import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-sky-400">Error 404</p>
      <h2 className="mt-2 text-2xl font-bold text-white">Destino o categoría no encontrada</h2>
      <p className="mt-2 text-sm text-slate-400">
        El recurso que buscas no existe en nuestra base de datos.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
      >
        Volver al inicio
      </Link>
    </div>
  );
}
