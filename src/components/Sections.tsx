import type { Section } from '@/data/services';

/** Renderiza secciones de contenido (H2 + párrafos + lista) definidas en /data. */
export function Sections({ sections }: { sections: Section[] }) {
  return (
    <div className="prose-fiel">
      {sections.map((s) => (
        <section key={s.h2}>
          <h2>{s.h2}</h2>
          {s.paragraphs?.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          {s.bullets && (
            <ul>
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
