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

export const revalidate = 60;

export default async function Home() {
  const count = await getWaitlistCount();

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">

      {/* Logotipo */}
      <p className="mb-20 text-sm font-medium tracking-wide text-gray-400 uppercase">
        Vocaly
      </p>

      {/* Hero */}
      <section className="mb-28">
        <div className="mb-8">
          <span className="inline-block rounded-full bg-gray-100 px-4 py-1.5 text-xs font-medium tracking-wide text-gray-500 uppercase">
            Beta abierta · Gratis para los primeros 100
          </span>
        </div>

        <h1
          className="mb-8 font-semibold leading-tight text-gray-900"
          style={{ fontSize: "52px", letterSpacing: "-2px" }}
        >
          Escribe en tu voz.
          <br />
          <span className="text-gray-400">No en la de la IA.</span>
        </h1>

        <p className="mb-12 text-lg leading-relaxed text-gray-600">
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
      <hr className="mb-28 border-gray-100" />

      {/* Problema */}
      <section className="mb-28">
        <h2 className="mb-10 text-sm font-medium uppercase tracking-wide text-gray-400">
          El problema
        </h2>

        <div className="space-y-10">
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
      <hr className="mb-28 border-gray-100" />

      {/* Antes / Después */}
      <section className="mb-28">
        <h2 className="mb-10 text-sm font-medium uppercase tracking-wide text-gray-400">
          La diferencia
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-100 bg-gray-50 p-6">
            <p className="mb-4 text-xs font-medium uppercase tracking-wide text-gray-400">
              Sin Vocaly
            </p>
            <p className="text-sm leading-relaxed text-gray-400 italic">
              "En el dinámico entorno empresarial actual, la inteligencia artificial
              representa una oportunidad clave para la transformación digital.
              Como profesionales, debemos aprovechar estas herramientas para
              potenciar nuestro impacto..."
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <p className="mb-4 text-xs font-medium uppercase tracking-wide text-gray-700">
              Con Vocaly
            </p>
            <p className="text-sm leading-relaxed text-gray-700">
              "Llevo seis meses usando IA para escribir y hasta esta semana no
              había conseguido que sonara como yo. El problema no era la
              herramienta. Era que ninguna me conocía lo suficiente."
            </p>
          </div>
        </div>
      </section>

      {/* Separador */}
      <hr className="mb-28 border-gray-100" />

      {/* Cómo funciona */}
      <section className="mb-28">
        <h2 className="mb-10 text-sm font-medium uppercase tracking-wide text-gray-400">
          Cómo funciona
        </h2>

        <ol className="space-y-10">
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
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-500">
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
      <hr className="mb-28 border-gray-100" />

      {/* Para quién */}
      <section className="mb-28">
        <h2 className="mb-10 text-sm font-medium uppercase tracking-wide text-gray-400">
          Para quién
        </h2>

        <p className="mb-8 leading-relaxed text-gray-600">
          Vocaly es para cualquier persona que publique contenido de forma
          regular en español y quiera que suene como ella, no como la IA:
        </p>

        <ul className="space-y-4 text-gray-600">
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

      {/* Separador */}
      <hr className="mb-28 border-gray-100" />

      {/* Testimonio */}
      <section className="mb-28">
        <blockquote className="rounded-2xl bg-gray-50 px-8 py-10">
          <p className="mb-6 text-gray-700 leading-relaxed">
            "Llevo años intentando que la IA escriba como yo. Con Vocaly fue la
            primera vez que leí un borrador y pensé: esto sí lo diría yo.
            No edité casi nada."
          </p>
          <footer className="text-sm text-gray-400">
            — Marta G., consultora de marketing · Beta tester
          </footer>
        </blockquote>
      </section>

      {/* CTA final */}
      <section className="mb-28 rounded-2xl bg-gray-50 px-8 py-12">
        <p className="mb-2 font-medium text-gray-900">
          Acceso anticipado gratuito
        </p>
        <p className="mb-8 leading-relaxed text-gray-600">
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
