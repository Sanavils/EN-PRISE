import { EditionSection } from '../components/EditionSection';
import { seoDefaults } from '../data/brand';
import { usePageMeta } from '../hooks/usePageMeta';

export function CollectionPage() {
  usePageMeta({
    title: seoDefaults.editionTitre,
    description: seoDefaults.editionDescription,
    path: '/collection',
  });

  return <EditionSection headingAs="h1" />;
}
