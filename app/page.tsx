import WaitlistForm from "@/components/WaitlistForm";
import { getSupabase } from "@/lib/supabase";

async function getWaitlistCount(): Promise<number> {
  const supabase = getSupabase();
  if (!supabase) return 0;
  const { count } = await supabase
    .from("waitlist")
    .select("*", { count: "exact", head: true });
  return count ?? 0;
}

export const revalidate = 60; // Refresca el contador cada 60s

export default async function Home() {
  const count = await getWaitlistCount();

  return (
    <main className="mx-auto max-w-2xl px-6 py-20">

      {/* Logotipo */}
      <p className="mb-16 text-sm font-medium tracking-wide text-gray-400 uppercase">
        Vocaly
      </p>

      {/* Hero */}
      <section className="mb-20">
        <h1 className="mb-6 text-4xl font-semibold leading-tight tracking-tight text-gray-900 sm:text-5xl">
          Escribe en tu voz.
          <br />
          No en la de la IA.
        </h1>

        <p className="mb-10 text-lg leading-relaxed text-gray-600">
          Vocaly aprende tu forma de escribir y genera borradores para LinkedIn
          y newsletter que suenan exactamente como tú —{" "}
          <span className="text-gray-900">no como una plantilla genérica</span>.
        </p>

        <WaitlistForm />

        {count > 0 && (
          <p className="mt-4 text-sm text-gray-400">
            {count} persona{count !== 1 ? "s" : ""} ya en la lista · Sin spam · Acceso gratuito en beta
          </p>
        )}
      </section>

      {/* Separador */}
      <hr className="mb-20 border-gray-100" />

      {/* Problema */}
      <section className="mb-20">
        <h2 className="mb-8 text-sm font-medium uppercase tracking-wide text-gray-400">
          El problema
        </h2>

        <div className="space-y-8">
          <div>
            <p className="mb-2 font-medium text-gray-900">
              La IA no sabe quién eres.
            </p>
            <p className="leading-relaxed text-gray-600">
              Genera texto correcto. Bien estructurado. Sin errores. Pero no es
              tuyo. Y tus lectores lo notan aunque no sepan exactamente por qué.
            </p>
          </div>

          <div>
            <p className="mb-2 font-medium text-gray-900">
              Acabas reescribiendo en vez de editar.
            </p>
            <p className="leading-relaxed text-gray-600">
              El borrador que te da ChatGPT o Claude tiene el tono equivocado,
              el vocabulario que no usas, las muletillas de siempre. Tardas más
              en arreglarlo que en escribirlo desde cero.
            </p>
          </div>

          <div>
            <p className="mb-2 font-medium text-gray-900">
              Tu contenido empieza a parecerse al de todos los demás.
            </p>
            <p className="leading-relaxed text-gray-600">
              Si usas las mismas herramientas con los mismos prompts, produces
              el mismo contenido. LinkedIn en español ya está lleno de posts que
              suenan igual. El tuyo debería sonar como tú.
            </p>
          </div>
        </div>
      </section>

      {/* Separador */}
      <hr className="mb-20 border-gray-100" />

      {/* Cómo funciona */}
      <section className="mb-20">
        <h2 className="mb-8 text-sm font-medium uppercase tracking-wide text-gray-400">
          Cómo funciona
        </h2>

        <ol className="space-y-8">
          <li className="flex gap-4">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-500">
              1
            </span>
            <div>
              <p className="mb-1 font-medium text-gray-900">
                Compartes muestras de tu escritura.
              </p>
              <p className="leading-relaxed text-gray-600">
                Posts publicados, emails, notas. Lo que sea. No hace falta que
                sea perfecto — hace falta que sea tuyo.
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-500">
              2
            </span>
            <div>
              <p className="mb-1 font-medium text-gray-900">
                Vocaly aprende tu estilo.
              </p>
              <p className="leading-relaxed text-gray-600">
                Tu vocabulario habitual. Cómo estructuras las ideas. Qué tan
                largo escribes. Si usas humor o no. La IA entrena en ti, no en
                una plantilla genérica.
              </p>
            </div>
          </li>

          <li className="flex gap-4">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500">
              3
            </span>
            <div>
              <p className="mb-1 font-medium text-gray-900">
                Generas borradores que editas en minutos.
              </p>
              <p className="leading-relaxed text-gray-600">
                No que reescribes desde cero. El 70-80% está listo. Tú añades
                el criterio, la experiencia propia, el dato que solo tú tienes.
              </p>
            </div>
          </li>
        </ol>
      </section>

      {/* Separador */}
      <hr className="mb-20 border-gray-100" />

      {/* Para quién */}
      <section className="mb-20">
        <h2 className="mb-8 text-sm font-medium uppercase tracking-wide text-gray-400">
          Para quién
        </h2>

        <p className="mb-6 leading-relaxed text-gray-600">
          Vocaly es para cualquier persona que publique contenido de forma
          regular en español y quiera que suene como ella, no como la IA:
        </p>

        <ul className="space-y-3 text-gray-600">
          {[
            "Founders y emprendedores que construyen su marca personal en LinkedIn",
            "Consultores y freelancers que publican newsletter semanal",
            "Profesionales técnicos que quieren divulgar sin perder su voz",
            "Creadores de contenido que ya usan IA pero siguen editando demasiado",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-300" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA final */}
      <section className="mb-20 rounded-2xl bg-gray-50 px-8 py-10">
        <p className="mb-2 font-medium text-gray-900">
          Acceso anticipado gratuito
        </p>
        <p className="mb-6 leading-relaxed text-gray-600">
          Estamos en fase de construcción. Los primeros en la lista tendrán
          acceso gratuito durante el beta y podrán influir en el producto.
        </p>
        <WaitlistForm />
        {count > 0 && (
          <p className="mt-4 text-sm text-gray-400">
            {count} persona{count !== 1 ? "s" : ""} ya en la lista
          </p>
        )}
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-400">
        <p>Vocaly · Hecho para creadores en español · 2026</p>
      </footer>
    </main>
  );
}
