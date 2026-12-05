import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDestinoBySlug } from '@/lib/destinos';

interface DestinoPageProps {
  params: Promise<{ slug: string }>;
}

export default async function DestinoDetailPage({ params }: DestinoPageProps) {
  const { slug } = await params;
  const destino = await getDestinoBySlug(slug);

  if (!destino) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-sm font-medium text-sky-400 hover:underline">
          ← Volver a todos los destinos
        </Link>
        <Link
          href={`/categorias/${destino.categoria_slug}`}
          className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300 hover:border-sky-400"
        >
          Más en {destino.categoria_nombre}
        </Link>
      </div>

      <article className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
        <div className={`bg-gradient-to-br ${destino.gradiente} p-8 md:p-12`}>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/80">
            {destino.pais} · {destino.categoria_nombre}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold text-white md:text-5xl">
            {destino.titulo}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/90">{destino.resumen}</p>
        </div>

        <div className="grid gap-8 p-8 md:grid-cols-3 md:p-12">
          <div className="space-y-4 md:col-span-2">
            <h2 className="text-xl font-bold text-white">Sobre esta experiencia</h2>
            <p className="leading-relaxed text-slate-300">{destino.descripcion}</p>
          </div>

          <aside className="space-y-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Ficha del viaje
            </h3>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-400">Presupuesto estimado</dt>
                <dd className="font-bold text-white">${destino.precio_estimado} USD</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Duración recomendada</dt>
                <dd className="font-medium text-slate-200">{destino.duracion}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">Dificultad</dt>
                <dd className="font-medium text-slate-200">{destino.dificultad}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-400">País</dt>
                <dd className="font-medium text-slate-200">{destino.pais}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </article>
    </div>
  );
}
