import { projets } from '@portfolio/content';
import { ButtonRoute } from '../atoms/Button';
import { ChapterTile } from '../molecules/ChapterTile';
import { SectionLayout } from '../templates/SectionLayout';

export function AtelierSection() {
  const ateliers = projets.filter((p) => p.categorie === 'atelier' || p.categorie === 'e5');
  return (
    <SectionLayout id="atelier" number="04" title="Mes projets" subtitle="Réalisés en entreprise chez WAAT et à l'école, H3 Hitema">
      <div className="mb-6 flex">
        <ButtonRoute to="/tableau-synthese" variant="primary" className="sm:ml-auto">
          Voir le tableau de synthèse
        </ButtonRoute>
      </div>
      <div className="grid gap-gutter sm:grid-cols-2">
        {ateliers.map((p) => (
          <ChapterTile
            key={p.slug}
            to={`/projets/${p.slug}`}
            code={p.code}
            badge={p.badge}
            title={p.titre}
            meta={p.meta}
            resume={p.resume}
          />
        ))}
      </div>
    </SectionLayout>
  );
}
