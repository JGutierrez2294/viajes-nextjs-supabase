import Link from 'next/link';
import { getAllDestinos, getCategorias } from '@/lib/destinos';

export default async function HomePage() {
  const [destinos, categorias] = await Promise.all([
    getAllDestinos(),
    getCategorias(),
  ]);

  return (
    <div className="space-y-14">
      <section className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 p-8 md:p-14">
        <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
          Next.js App Router + Supabase
        </span>
        <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight text-white md:text-5xl">
          Descubre destinos inolvidables en Centroamérica
        </h1>
        <p className="mt-4 max-w-2xl text-base text-slate-300 md:text-lg">
          Explora volcanes activos, playas del Pacífico y pueblos coloniales cargados en tiempo real
          desde una base de datos serverless en Supabase.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {categorias.map((cat) => (
            <Link
              key={cat.slug}
              href={`/categorias/${cat.slug}`}
              className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400 hover:text-white"
            >
              Explorar {cat.nombre} →
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">Catálogo de Destinos</h2>
            <p className="text-sm text-slate-400">
              {destinos.length} experiencias disponibles desde Supabase
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {destinos.map((destino) => (
            <article
              key={destino.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 transition hover:border-slate-700"
            >
              <div className={`bg-gradient-to-br ${destino.gradiente} p-6`}>
                <div className="flex items-center justify-between text-xs font-semibold text-white/90">
                  <Link
                    href={`/categorias/${destino.categoria_slug}`}
                    className="rounded-full bg-black/25 px-3 py-1 backdrop-blur hover:bg-black/40"
                  >
                    {destino.categoria_nombre}
                  </Link>
                  <span>{destino.pais}</span>
                </div>
                <h3 className="mt-8 text-xl font-bold text-white">{destino.titulo}</h3>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <p className="text-sm text-slate-300">{destino.resumen}</p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                  <div>
                    <span className="text-xs text-slate-400">Desde</span>
                    <p className="text-lg font-bold text-white">${destino.precio_estimado} USD</p>
                  </div>
                  <Link
                    href={`/destinos/${destino.slug}`}
                    className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                  >
                    Ver detalle
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
