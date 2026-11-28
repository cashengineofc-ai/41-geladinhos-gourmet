import { createFileRoute } from '@tanstack/react-router';
import { SalesPage } from './index';

function AnuncioPage() {
  return <SalesPage pixelEnabled={true} checkoutEnabled={true} />;
}

export const Route = createFileRoute('/anuncio')({
  component: AnuncioPage,
  head: () => ({
    links: [
      { rel: 'canonical', href: 'https://pedi-360.lovable.app/anuncio' },
    ],
    meta: [
      { title: 'PEDI360 | Sistema visual de urgências pediátricas' },
      {
        name: 'description',
        content: 'PEDI360: biblioteca digital com 153 fichas visuais, 12 módulos e seis bônus sobre urgências pediátricas.',
      },
      { property: 'og:title', content: 'PEDI360 | Sistema Visual de Urgências e Emergências Pediátricas' },
      {
        property: 'og:description',
        content: 'PEDI360: biblioteca digital com 153 fichas visuais, 12 módulos e seis bônus sobre urgências pediátricas.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://pedi-360.lovable.app/anuncio' },
    ],
  }),
});
