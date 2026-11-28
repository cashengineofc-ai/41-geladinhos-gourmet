import { createFileRoute } from '@tanstack/react-router';
import { SalesPage } from './index';

function CardioAtlasProPage() {
  return <SalesPage pixelEnabled={false} checkoutEnabled={false} />;
}

export const Route = createFileRoute('/cardioatlaspro')({
  component: CardioAtlasProPage,
  head: () => ({
    links: [
      { rel: 'canonical', href: 'https://pedi-360.lovable.app/' },
    ],
    meta: [
      { title: 'PEDI360 | Sistema visual de urgências pediátricas' },
      {
        name: 'description',
        content: 'PEDI360: biblioteca digital com 153 fichas visuais, 12 módulos e seis bônus sobre urgências pediátricas.',
      },
      { property: 'og:title', content: 'PEDI360 | Sistema visual de urgências pediátricas' },
      {
        property: 'og:description',
        content: 'PEDI360: biblioteca digital com 153 fichas visuais, 12 módulos e seis bônus sobre urgências pediátricas.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://pedi-360.lovable.app/' },
    ],
  }),
});
