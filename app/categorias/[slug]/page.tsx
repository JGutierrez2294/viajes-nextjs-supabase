import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDestinosByCategoria } from '@/lib/destinos';

interface CategoriaPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoriaPage({ params }: CategoriaPageProps) {
  const { slug } = await params;
  const destinos = await getDestinosByCategoria(slug);

  if (destinos.length === 0) {
    notFound();
  }

  const categoriaNombre = destinos[0].categoria_nombre;

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-sm font-medium text-sky-400 hover:underline">
          ← Volver al inicio
        </Link>
        <h1 className="mt-3 text-3xl font-extrabold text-white">{categoriaNombre}</h1>
        <p className="mt-1 text-sm text-slate-400">
          Mostrando {destinos.length} destino(s) ordenados por presupuesto desde Supabase
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {destinos.map((destino) => (
          <article
            key={destino.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70"
          >
            <div className={`bg-gradient-to-br ${destino.gradiente} p-6`}>
              <span className="text-xs font-semibold text-white/85">{destino.pais}</span>
              <h2 className="mt-4 text-xl font-bold text-white">{destino.titulo}</h2>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6">
              <p className="text-sm text-slate-300">{destino.resumen}</p>
              <div className="mt-6 flex items-center justify-between border-t border-slate-800 pt-4">
                <span className="font-bold text-white">${destino.precio_estimado} USD</span>
                <Link
                  href={`/destinos/${destino.slug}`}
                  className="rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400"
                >
                  Ver detalle
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}