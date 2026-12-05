# RutaViva — Explorador de Destinos (Next.js 16+ App Router + Supabase)

Landing page moderna de viajes y aventura desarrollada con **Next.js 16+ (App Router)**, **TypeScript**, **Tailwind CSS** y **Supabase** como base de datos serverless con políticas **Row Level Security (RLS)**.

## Funcionalidades implementadas

- **Server Components:** Lectura directa desde Supabase en el servidor (`app/page.tsx`, `app/destinos/[slug]/page.tsx`, `app/categorias/[slug]/page.tsx`).
- **2 Rutas dinámicas:**
  - `/destinos/[slug]` — Ficha detallada de cada destino.
  - `/categorias/[slug]` — Catálogo filtrado por categoría (`volcanes`, `playas`, `cultura`).
- **Estados de carga y manejo de errores:** `app/loading.tsx`, `app/error.tsx` y `app/not-found.tsx`.
- **Seguridad RLS:** Políticas de lectura pública (`SELECT`) configuradas en Supabase sobre la tabla `destinos`.

## Instalación local

1. Clona el repositorio:

   git clone https://github.com/JGutierrez2294/viajes-nextjs-supabase.git
   cd viajes-nextjs-supabase

2. Instala las dependencias:
   npm install

3. Crea tu archivo .env.local tomando como base .env.example:
    
    cp .env.example .env.local

4. Completa las variables de entorno con los datos de tu proyecto de Supabase (sin exponer credenciales en el repositorio):

    NEXT_PUBLIC_SUPABASE_URL

    NEXT_PUBLIC_SUPABASE_ANON_KEY

5. Ejecuta el servidor local:

    npm run dev

6. Abre http://localhost:3000.

text

> 💡 **Nota:** el bloque de código original tenía un problema de formato (el punto 1 quedó fuera del bloque). Arriba ya está corregido y bien indentado para que GitHub lo renderice correctamente.

---

## 🔹 Parte 3: Crear el repositorio en GitHub y subir el código

### Etapa 3.1 — Crear el repositorio vacío

1. Entra a [github.com/new](https://github.com/new)
2. Configura:
   - **Repository name:** `viajes-nextjs-supabase`
   - **Visibility:** **Public**
   - ❌ **NO marques** "Add a README file"
   - ❌ **NO marques** "Add .gitignore"
   - ❌ **NO marques** "Choose a license"
3. Haz clic en **"Create repository"**

> ⚠️ **Importante:** el repo debe crearse **vacío**. Si marcas README o `.gitignore`, el `git push` fallará por conflictos.

### Etapa 3.2 — Subir el código desde la terminal

En VS Code, con la terminal abierta en la raíz del proyecto, ejecuta **en orden**:

```bash
git init
git branch -M main
git add .
git commit -m "feat: crear landing page con Next.js App Router, rutas dinamicas y Supabase"
git remote add origin https://github.com/JGutierrez2294/viajes-nextjs-supabase.git
git push -u origin main