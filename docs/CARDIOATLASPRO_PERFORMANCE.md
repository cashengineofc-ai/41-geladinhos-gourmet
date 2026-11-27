# Plano permanente de performance — CARDIO ATLAS PRO

Este plano vale para a página principal e para a rota de anúncios:

- `https://cardioatlaspro.lovable.app/`
- `https://cardioatlaspro.lovable.app/cardioatlaspro`

O objetivo é mostrar rapidamente o título, a descrição, a imagem principal e o CTA, preservando a copy, a oferta, os preços, os links e a identidade visual.

## Metas de desempenho

| Métrica | Meta |
| --- | ---: |
| PageSpeed | 95–100 |
| First Contentful Paint | até 1,0 s |
| Largest Contentful Paint | até 1,5 s |
| Speed Index | até 2,0 s |
| Total Blocking Time | até 100 ms |
| Cumulative Layout Shift | abaixo de 0,05 |

Esses números são metas de validação, não garantias. Registrar sempre o resultado da versão publicada e o `data-commit-sha` servido.

## Primeiro quadro

- Manter a renderização SSR do hero.
- Manter somente a imagem principal como prioridade alta.
- O servidor React deve emitir o preload responsivo da imagem a partir de `srcSet` e `sizes`.
- Manter inline apenas o CSS crítico do hero e do primeiro quadro.
- Pré-carregar o CSS global e o CSS completo da página em baixa prioridade; aplicar ambos depois da primeira pintura.
- Não incluir fontes remotas nem scripts de marketing no caminho crítico.

## Imagens

- Usar as URLs diretas do Imgur e seus tamanhos responsivos verificados.
- Conferir dimensões e bytes reais de cada imagem antes de alterar seus candidatos.
- Manter `width`, `height` e `sizes` compatíveis com o tamanho exibido.
- Só a imagem principal usa `loading="eager"` e prioridade alta.
- Imagens secundárias reservam suas dimensões e usam prioridade baixa.
- Amostras das esteiras só recebem `src` quando estão a até 450 px da área visível; no mobile, usam candidatos até 454 px para evitar baixar miniaturas maiores que o espaço exibido.
- Não adicionar cópias antigas em `public/media` ou `src/assets/media`.
- Não usar parâmetros aleatórios de cache busting.

## JavaScript e rastreamento

- Manter interações essenciais no carregamento inicial; adiar componentes secundários quando isso não remover conteúdo útil do HTML SSR.
- O Pixel pode carregar apenas em `https://cardioatlaspro.lovable.app/cardioatlaspro`, fora de iframe e após o carregamento principal. O TTL do script e da configuração da Meta é definido pelo fornecedor; não proxyar nem duplicar esses scripts.
- Disparar `PageView` uma vez, `ViewContent` uma vez quando a oferta entrar na área visível, e `InitiateCheckout` somente no clique real do checkout.
- Não disparar `Purchase` na página de vendas.
- Não adicionar UTMfy, analytics, fontes ou scripts de terceiros sem autorização.
- Encaminhar apenas `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `fbclid`, `gclid`, `xcod` e `sck`; ignorar valores vazios e manter valores já existentes no checkout.

## Layout, cache e escopo

- Reservar espaço para imagens antes do carregamento e evitar conteúdo automático que mova o hero.
- Arquivos estáticos versionados devem usar cache longo e imutável; o HTML deve permitir revalidação rápida.
- Commits de performance devem ser separados e reversíveis.
- Não alterar copy, preços, ofertas, imagens, CTAs, seções ou links de checkout sem solicitação explícita.

## Processo antes de publicar

1. Conferir o diff e confirmar que a mudança ficou restrita ao escopo solicitado.
2. Validar o hero e o CTA em mobile e desktop; confirmar SSR e preload responsivo.
3. Confirmar que só a imagem principal tem prioridade alta; validar dimensões, `sizes` e carregamento próximo da área visível das imagens secundárias.
4. No preview e em domínios de teste, confirmar `window.fbq === undefined` e ausência de requisições a `connect.facebook.net`, `facebook.com/tr` e `cdn.utmify.com.br`.
5. Em produção, validar os eventos uma única vez, os UTMs no destino e a ausência de `Purchase` na página de vendas.
6. Rodar PageSpeed mobile e desktop em cache frio e quente, além de viewport mobile/desktop e conexão 4G limitada.
7. Publicar no `main` somente se CTAs, checkout, pixels e layout continuarem funcionando.
8. Conferir no HTML servido o `data-commit-sha` e guardar os resultados de PageSpeed.
9. Revisar semanalmente LCP, FCP, Speed Index, TBT, CLS, tamanho de imagens e JavaScript, recursos bloqueadores, Pixel e erros de console.

## Bloqueios de publicação

Revisar a mudança se houver tela branca, LCP acima de 1,5 s, CLS acima de 0,05, imagem secundária antes da hero, CSS externo bloqueando o primeiro paint, Pixel em ambiente de teste, checkout quebrado ou aumento superior a 10% no JavaScript inicial ou no tamanho total das imagens.
