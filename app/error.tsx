'use client';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-red-900/60 bg-red-950/30 p-8 text-center">
      <h2 className="text-2xl font-bold text-red-300">Ocurrió un problema al cargar los datos</h2>
      <p className="mt-2 text-sm text-slate-300">{error.message}</p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-400"
      >
        Reintentar
      </button>
    </div>
  );
}