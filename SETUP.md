# Vocaly — Setup en 15 minutos

## 1. Supabase (base de datos de la waitlist)

1. Crea cuenta en supabase.com (gratis)
2. Nuevo proyecto → elige nombre y región (West EU si tu audiencia es España)
3. En el SQL Editor, ejecuta esto:

```sql
create table waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  created_at timestamptz default now()
);

-- Solo el servidor puede insertar (el frontend no expone la service key)
alter table waitlist enable row level security;
```

4. En Settings → API copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **service_role key** (en "Service Role", no la anon) → `SUPABASE_SERVICE_ROLE_KEY`

## 2. Variables de entorno locales

```bash
cp .env.example .env.local
# Edita .env.local con tus valores de Supabase
```

## 3. Instalar y correr en local

```bash
npm install
npm run dev
# Abre http://localhost:3000
```

## 4. Deploy en Vercel (gratis)

1. Sube el proyecto a un repo de GitHub
2. Entra en vercel.com → New Project → importa el repo
3. En Environment Variables añade las dos variables de Supabase
4. Deploy → en 2 minutos tienes la URL pública

## 5. Dominio (opcional, gratis con .vercel.app)

Tu landing estará en `vocaly.vercel.app` por defecto.
Si tienes dominio propio, conéctalo en Vercel → Settings → Domains.

## Para ver los emails de la lista

En Supabase → Table Editor → waitlist. O en SQL Editor:

```sql
select email, created_at
from waitlist
order by created_at desc;
```

## Mantener Supabase activo (free tier se pausa tras 7 días sin uso)

Crea una GitHub Action que haga ping cada 5 días:

```yaml
# .github/workflows/keepalive.yml
name: Supabase keepalive
on:
  schedule:
    - cron: "0 9 */5 * *"
jobs:
  ping:
    runs-on: ubuntu-latest
    steps:
      - run: curl -s ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}/rest/v1/ -H "apikey:${{ secrets.SUPABASE_ANON_KEY }}" > /dev/null
```

Añade `SUPABASE_ANON_KEY` (la clave anon pública) como secret en GitHub → Settings → Secrets.
