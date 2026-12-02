import { bts } from '@portfolio/content';
import { Reveal } from '../atoms/Reveal';
import { Panel } from '../molecules/Panel';
import { SectionLayout } from '../templates/SectionLayout';

export function BtsSection() {
  return (
    <SectionLayout id="bts" number="02" title="Le BTS SIO" subtitle="Services informatiques aux organisations">
      <Reveal stagger className="grid gap-gutter md:grid-cols-3">
        {bts.blocs.map((b) => (
          <Panel key={b.titre} title={b.titre}>
            <p className="text-body text-ink">{b.texte}</p>
            {'liste' in b && b.liste && (
              <ul className="flex flex-col gap-1 text-body text-ink">
                {b.liste.map((m) => (
                  <li key={m} className="flex gap-2">
                    <span className="font-mono text-teal-text">›</span>
                    {m}
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        ))}
      </Reveal>
      <Reveal stagger className="mt-gutter grid gap-gutter md:grid-cols-3">
        {bts.epreuves.map((e) => (
          <Panel key={e.titre} title={e.titre} variant="halftone">
            <p className="font-sans text-caption font-bold uppercase text-ink-soft">{e.sousTitre}</p>
            <p className="text-body text-ink">{e.texte}</p>
          </Panel>
        ))}
      </Reveal>
    </SectionLayout>
  );
}
