import { supabase } from './supabase';

export interface Destino {
  id: number;
  slug: string;
  titulo: string;
  pais: string;
  categoria_slug: string;
  categoria_nombre: string;
  precio_estimado: number;
  duracion: string;
  dificultad: string;
  resumen: string;
  descripcion: string;
  destacado: boolean;
  gradiente: string;
  created_at: string;
}

export async function getAllDestinos(): Promise<Destino[]> {
  const { data, error } = await supabase
    .from('destinos')
    .select('*')
    .order('destacado', { ascending: false })
    .order('id', { ascending: true });

  if (error) {
    throw new Error(`Error al cargar destinos desde Supabase: ${error.message}`);
  }

  return (data ?? []) as Destino[];
}

export async function getDestinoBySlug(slug: string): Promise<Destino | null> {
  const { data, error } = await supabase
    .from('destinos')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    throw new Error(`Error al cargar el destino: ${error.message}`);
  }

  return data as Destino | null;
}

export async function getDestinosByCategoria(categoriaSlug: string): Promise<Destino[]> {
  const { data, error } = await supabase
    .from('destinos')
    .select('*')
    .eq('categoria_slug', categoriaSlug)
    .order('precio_estimado', { ascending: true });

  if (error) {
    throw new Error(`Error al filtrar destinos por categoría: ${error.message}`);
  }

  return (data ?? []) as Destino[];
}

export async function getCategorias(): Promise<{ slug: string; nombre: string }[]> {
  const destinos = await getAllDestinos();
  const map = new Map<string, string>();

  for (const item of destinos) {
    map.set(item.categoria_slug, item.categoria_nombre);
  }

  return Array.from(map.entries()).map(([slug, nombre]) => ({ slug, nombre }));
}