import { createFileRoute } from '@tanstack/react-router';
import { SalesPage } from './index';

function CardioAtlasProPage() {
  return <SalesPage pixelEnabled />;
}

export const Route = createFileRoute('/cardioatlaspro')({
  component: CardioAtlasProPage,
  head: () => ({
    links: [
      { rel: 'canonical', href: 'https://cardioatlaspro.lovable.app/cardioatlaspro' },
    ],
    meta: [
      { title: 'CARDIO ATLAS PRO | Cardiologia visual, organizada para estudar' },
      {
        name: 'description',
        content: 'CARDIO ATLAS PRO: biblioteca digital de Cardiologia com 150 fichas visuais em 12 módulos e cinco materiais complementares.',
      },
      { property: 'og:title', content: 'CARDIO ATLAS PRO | Cardiologia visual, organizada para estudar' },
      {
        property: 'og:description',
        content: 'CARDIO ATLAS PRO: biblioteca digital de Cardiologia com 150 fichas visuais em 12 módulos e cinco materiais complementares.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://cardioatlaspro.lovable.app/cardioatlaspro' },
    ],
  }),
});
