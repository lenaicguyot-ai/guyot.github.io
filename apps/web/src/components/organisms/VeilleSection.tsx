import { veille } from '@portfolio/content';
import { LeakArt } from '../atoms/Illustrations';
import { Reveal } from '../atoms/Reveal';
import { RichText } from '../atoms/RichText';
import { Tag } from '../atoms/Tag';
import { Panel } from '../molecules/Panel';
import { TagList } from '../molecules/TagList';
import { SectionLayout } from '../templates/SectionLayout';

const { article } = veille;

export function VeilleSection() {
  return (
    <SectionLayout id="veille" number="05" title={veille.titre} subtitle="Veille technologique et juridique">
      <Reveal stagger className="grid gap-gutter md:grid-cols-2">
        {/* Colonne de gauche : la case Thème (à sa taille) puis un dessin qui occupe le reste de la hauteur. */}
        <div className="flex flex-col gap-gutter">
          <Panel title="Thème">
            <p className="text-subtitle text-ink">{veille.theme}</p>
          </Panel>
          <Panel variant="paper" className="hidden flex-1 overflow-hidden md:flex" bodyClassName="p-0">
            <LeakArt className="min-h-[200px] w-full flex-1" />
          </Panel>
        </div>
        <Panel title="Sources et méthode">
          <p className="text-body text-ink">
            <RichText text={veille.sources} />
          </p>
          <p className="font-sans text-caption font-bold uppercase text-ink-soft">Pages LinkedIn suivies</p>
          <ul className="flex flex-col gap-2 text-body">
            {veille.pagesLinkedin.map((p) => (
              <li key={p.nom} className="flex flex-col">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-ink underline decoration-2 underline-offset-4 hover:text-coral-text"
                >
                  {p.nom}
                </a>
                <span className="text-ink-soft">{p.sujet}</span>
              </li>
            ))}
          </ul>
        </Panel>
        {veille.fil.length > 0 && (
        <Panel title="Fil de veille" className="md:col-span-2">
          <ul>
            {veille.fil.map((item, i) => (
              <li key={i} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b-hair border-ink py-2 text-body">
                <span className="font-bold text-coral-text">
                  <RichText text={item.date} />
                </span>
                <span className="text-ink">
                  <RichText text={item.titre} />
                </span>
              </li>
            ))}
          </ul>
        </Panel>
        )}
      </Reveal>

      <Reveal className="mt-gutter">
        <article className="border-frame border-ink bg-panel">
          <div className="border-b-frame border-ink p-6 md:p-10">
            <Tag variant="solid">{article.surtitre}</Tag>
            <h3 className="mt-4 font-display text-h3 uppercase text-ink">{article.titre}</h3>
            <p className="mt-4 max-w-[70ch] text-body text-ink">{article.intro}</p>
          </div>
          <div className="grid gap-px bg-ink md:grid-cols-2">
            {article.sections.map((s) => (
              <section key={s.titre} className="flex flex-col gap-3 bg-panel p-6">
                <h4 className="font-hand text-bubble-sm uppercase text-ink">{s.titre}</h4>
                <dl className="flex flex-col gap-2 text-body">
                  <div>
                    <dt className="font-sans text-caption font-bold uppercase text-ink-soft">Contexte</dt>
                    <dd className="text-ink">{s.contexte}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-caption font-bold uppercase text-ink-soft">Solution</dt>
                    <dd className="text-ink">{s.solution}</dd>
                  </div>
                  <div>
                    <dt className="font-sans text-caption font-bold uppercase text-coral-text">Résultat</dt>
                    <dd className="text-ink">{s.resultat}</dd>
                  </div>
                </dl>
              </section>
            ))}
            <section className="flex flex-col gap-3 bg-panel p-6">
              <h4 className="font-hand text-bubble-sm uppercase text-ink">Compétences mobilisées</h4>
              <TagList items={article.competences} />
              <p className="mt-auto text-body text-ink">{article.conclusion}</p>
            </section>
          </div>
        </article>
      </Reveal>
    </SectionLayout>
  );
}
