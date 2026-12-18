import { createFileRoute } from '@tanstack/react-router';
import { FeedbackConversations } from '../components/feedback-conversations';
import { offerConfig, type OfferPlanId } from '../lib/offer-config';
import { referenceBonuses, referenceKit } from '../lib/cardiology-assets';
import { initializeMetaPixel, isMetaPixelContextAllowed, isProductionAdContextAllowed, readAttribution, trackMetaEvent } from '../lib/sales-analytics';
import { useCallback, useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { Activity, BookOpen, Check, ChevronDown, ClipboardCheck, FileText, HeartPulse, Layers3, LockKeyhole, Monitor, Pill, ShieldCheck, Stethoscope, Zap, Heart, Waves, GitBranch, Siren, FlaskConical, BookMarked, CircleDot } from 'lucide-react';


const heroImageSource = '/pedi360-main.webp';
const heroImageFallback = '/pedi360-main.webp';
const startImageSource = '/pedi-start.webp';
const startImageFallback = '/pedi-start.webp';
const exitOfferCheckoutUrl = 'https://www.cashenginepro.com.br/checkout/31881ebe-972c-44cb-9226-15d9b614c09b';

type ResponsiveImageCandidate = { url: string; width: number };
type ImgurImageProfile = {
  width: number;
  height: number;
  variants: Array<{ suffix: string; width: number }>;
};

const squareProfile: ImgurImageProfile = {
  width: 1254,
  height: 1254,
  variants: [
    { suffix: 'm', width: 320 },
    { suffix: 'l', width: 640 },
    { suffix: 'h', width: 1024 },
    { suffix: '', width: 1254 },
  ],
};
const imgurImageProfiles: Record<string, ImgurImageProfile> = {
  HDlmNSv: squareProfile,
};

function responsiveImageCandidates(src: string): ResponsiveImageCandidate[] {
  if (src === heroImageSource) {
    return [
      { url: '/pedi360-main-400-v1.webp', width: 400 },
      { url: '/pedi360-main-665-v1.webp', width: 665 },
      { url: '/pedi360-main-800-v1.webp', width: 800 },
      { url: src, width: 1405 },
    ];
  }

  const imageId = /^https:\/\/i\.imgur\.com\/([A-Za-z0-9]+)\.webp$/.exec(src)?.[1];
  const profile = imageId ? imgurImageProfiles[imageId] : undefined;
  if (!imageId || !profile) return [];
  return profile.variants.map(({ suffix, width }) => ({
    url: `https://i.imgur.com/${imageId}${suffix}.webp`,
    width,
  }));
}

function imageDimensions(src: string) {
  const imageId = /^https:\/\/i\.imgur\.com\/([A-Za-z0-9]+)\.webp$/.exec(src)?.[1];
  const profile = imageId ? imgurImageProfiles[imageId] : undefined;
  return profile ?? (src === '/pedi360-main.webp'
    ? { width: 1405, height: 1120, variants: [] }
    : { width: 840, height: 1186, variants: [] });
}

function optimizedImageUrl(src: string, requestedWidth: number) {
  const candidates = responsiveImageCandidates(src);
  return candidates.find((candidate) => candidate.width >= requestedWidth)?.url
    ?? candidates[candidates.length - 1]?.url
    ?? src;
}

function optimizedSrcSet(src: string, requestedWidths: number[]) {
  void requestedWidths;
  return responsiveImageCandidates(src)
    .map(({ url, width }) => `${url} ${width}w`)
    .join(', ');
}

function sampleResponsiveSrcSet(src: string, width: number) {
  return `${src.replace(/\.webp$/, '-480.webp')} 480w, ${src} ${width}w`;
}

function handleImageError(event: SyntheticEvent<HTMLImageElement>, directSrc: string) {
  const img = event.currentTarget;
  if (img.dataset["directFallback"] === 'true') {
    img.style.visibility = 'hidden';
    return;
  }
  img.dataset["directFallback"] = 'true';
  img.removeAttribute('srcset');
  img.src = directSrc;
}

export const Route = createFileRoute('/')({
  component: Index,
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
      { property: 'og:title', content: 'PEDI360 | Sistema Visual de Urgências e Emergências Pediátricas' },
      {
        property: 'og:description',
        content: 'PEDI360: biblioteca digital com 153 fichas visuais, 12 módulos e seis bônus sobre urgências pediátricas.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: 'https://pedi-360.lovable.app/' },
    ],
  }),
});

const modules: Array<[string, string, number]> = [
  ['Avaliação Inicial e Semiologia Pediátrica', 'Avaliação inicial, semiologia, sinais vitais e reconhecimento de alterações clínicas.', 15],
  ['Emergências Respiratórias', 'Asma, bronquiolite, pneumonia, laringite, anatomia respiratória e insuficiência respiratória.', 20],
  ['Emergências Cardiovasculares', 'Choque, alterações hemodinâmicas e fundamentos cardiovasculares pediátricos.', 15],
  ['Emergências Neurológicas', 'Crises convulsivas, convulsão febril e alterações do nível de consciência.', 15],
  ['Febre e Doenças Infecciosas', 'Síndromes febris, infecções pediátricas e sinais de atenção.', 15],
  ['Desidratação e Distúrbios Eletrolíticos', 'Hidratação, avaliação da desidratação e distúrbios hidroeletrolíticos.', 12],
  ['Emergências Gastrointestinais', 'Diarreia, vômitos, dor abdominal e principais quadros gastrointestinais.', 12],
  ['Emergências Neonatais', 'Particularidades do recém-nascido e principais alterações neonatais.', 10],
  ['Trauma Pediátrico', 'Fundamentos da avaliação e particularidades do trauma na infância.', 10],
  ['Intoxicações e Acidentes', 'Principais exposições, acidentes e fundamentos toxicológicos.', 8],
  ['Farmacologia Pediátrica', 'Classes farmacológicas, mecanismos de ação e cuidados relevantes.', 12],
  ['Revisão Integrada e Casos Educacionais', 'Integração dos conhecimentos através de situações clínicas educacionais.', 9],
];
const topics = ['Avaliação inicial pediátrica','Sinais vitais na infância','Semiologia pediátrica','Asma pediátrica','Bronquiolite','Pneumonia','Laringite','Insuficiência respiratória','Choque pediátrico','Emergências cardiovasculares','Crises convulsivas','Convulsão febril','Alterações do nível de consciência','Febre na infância','Desidratação pediátrica','Distúrbios eletrolíticos','Diarreia e vômitos','Dor abdominal','Emergências neonatais','Trauma pediátrico','Intoxicações e acidentes','Farmacologia pediátrica','Diagnósticos diferenciais'];
const bonuses: Array<[string, string]> = [
  ['Casos Clínicos em Pediatria', 'Raciocínio clínico e tomada de decisão.'],
  ['Fluxogramas Pediátricos', 'Condutas rápidas e decisões visuais.'],
  ['100 Questões Comentadas de Pediatria', 'Revisão prática para fixação clínica.'],
  ['Exames de Imagem Pediátricos', 'Radiografia, ultrassom e leitura visual.'],
  ['Checklists de Atendimento Pediátrico', 'Organização prática para o dia a dia.'],
  ['Farmacologia Pediátrica Visual', 'Fármacos, doses e cuidados essenciais.'],
];
const moduleIcons = [Heart, Activity, Waves, GitBranch, HeartPulse, CircleDot, Layers3, Stethoscope, Siren, FlaskConical, Pill, BookMarked];
const startFeatures = ['30 fichas visuais selecionadas', 'Avaliação inicial pediátrica', 'Temas respiratórios selecionados', 'Conteúdos organizados por tema', 'Material 100% digital'];
const proFeatures = ['153 fichas visuais ilustradas', '12 módulos especializados', 'Mapas visuais e esquemas anatômicos', 'Tabelas comparativas e fluxogramas', 'Casos clínicos comentados', '6 bônus · 125 conteúdos adicionais', '278 unidades educacionais · 100% digital'];
const formats = ['Biblioteca digital de aprendizagem visual', '12 módulos organizados por tema', 'Acesso em celular, tablet e computador', 'Fichas, mapas, tabelas e fluxogramas'];
const faqItems: [string, string][] = [
  ['O que é o PEDI360?', 'Uma biblioteca digital de aprendizagem visual sobre urgências e emergências pediátricas.'],
  ['Para quem é o PEDI360?', 'Para médicos generalistas, plantonistas, pediatras, residentes e estudantes de Medicina.'],
  ['O material é físico ou digital?', 'O PEDI360 é 100% digital.'],
  ['O PEDI360 substitui protocolos clínicos?', 'Não. É um material educacional complementar e não substitui diretrizes clínicas atualizadas, protocolos institucionais ou julgamento profissional.'],
  ['O que está incluído no plano completo?', 'São 153 fichas visuais, 12 módulos especializados e seis bônus com 125 conteúdos adicionais, totalizando 278 unidades educacionais.'],
  ['Qual a diferença entre os planos?', 'O PEDI Start inclui 30 fichas selecionadas sobre avaliação inicial e temas respiratórios. O PEDI360 Completo reúne as 153 fichas, os 12 módulos e seis bônus.'],
  ['Os bônus estão inclusos?', 'Sim. Os seis bônus fazem parte do plano completo de R$ 29,90.'],
  ['Quais são os preços?', 'PEDI Start: R$ ' + formatPrice(offerConfig.prices.start) + '. PEDI360 Completo: R$ ' + formatPrice(offerConfig.prices.pro) + '.'],
  ['Preciso pagar mensalidade?', 'Não. Os planos têm pagamento único.'],
  ['Posso acessar pelo celular?', 'Sim. O material digital está previsto para acesso em celular, tablet e computador.'],
  ['Como recebo meu acesso?', 'Após a confirmação do pagamento, você receberá as instruções de acesso.'],
  ['Tenho garantia?', 'Sim. Você poderá solicitar o reembolso dentro do prazo de sete dias, conforme as condições da oferta.'],
  ['O acesso será vitalício?', 'A duração do acesso deve ser consultada nas condições da oferta antes da compra.'],
  ['O material tem referências e revisão técnica?', 'Consulte as informações de edição e referências na descrição oficial do material.'],
  ['O conteúdo recebe atualizações?', 'Consulte as condições da oferta para verificar se há atualizações incluídas.'],
  ['Os links de checkout já são do PEDI360?', 'Sim. Cada botão direciona para o checkout correspondente ao PEDI Start ou ao PEDI360 Completo.'],
];
function formatCount(value: number) { return new Intl.NumberFormat('pt-BR').format(value); }
function formatPrice(value: number) { return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value); }

function Marquee({reverse=false, start=0}:{reverse?:boolean;start?:number}) { const list=[...topics.slice(start),...topics.slice(0,start)]; return <div className="marquee" aria-label="Temas abordados no material"><div className={'track '+(reverse?'reverse':'')}>{[0,1].map(copy=><div className="trackGroup" key={copy} aria-hidden={copy===1}>{list.map((item,i)=><div className="sample" key={item}><div className="paper"><div className="paperHead"><HeartPulse size={17}/> PEDIATRIA <span>{String(i+1).padStart(2,'0')}</span></div><div className="paperTitle">{item}</div><div className="paperPulse"><Activity size={42}/></div><div className="paperLine"/><div className="paperLine short"/><div className="paperBlocks"><i/><i/><i/></div><div className="paperLine"/><div className="paperLine short"/><small>ILUSTRAÇÃO DE TEMA</small></div><strong>{item}</strong><span>Prévia ilustrativa</span></div>)}</div>)}</div></div> }
// Seis materiais complementares PEDI360 exibidos na ordem dos bônus.
const videoPreviews = [
  {id:"pedi-sample-01",index:0,src:"/pedi360-samples/pedi360-sample-01.webp",width:840,height:1187,title:"Febre na criança"},
  {id:"pedi-sample-02",index:1,src:"/pedi360-samples/pedi360-sample-02.webp",width:840,height:1120,title:"Anatomia respiratória pediátrica"},
  {id:"pedi-sample-03",index:2,src:"/pedi360-samples/pedi360-sample-03.webp",width:840,height:1187,title:"Convulsão febril na infância"},
  {id:"pedi-sample-04",index:3,src:"/pedi360-samples/pedi360-sample-04.webp",width:840,height:1189,title:"Triângulo de avaliação pediátrica"},
  {id:"pedi-sample-05",index:4,src:"/pedi360-samples/pedi360-sample-05.webp",width:840,height:1187,title:"Choque pediátrico"},
  {id:"pedi-sample-06",index:5,src:"/pedi360-samples/pedi360-sample-06.webp",width:840,height:1189,title:"Triângulo de avaliação pediátrica"},
  {id:"pedi-sample-07",index:6,src:"/pedi360-samples/pedi360-sample-07.webp",width:840,height:1187,title:"Febre na criança"},
  {id:"pedi-sample-08",index:7,src:"/pedi360-samples/pedi360-sample-08.webp",width:840,height:1187,title:"Bronquiolite"},
  {id:"pedi-sample-09",index:8,src:"/pedi360-samples/pedi360-sample-09.webp",width:840,height:1120,title:"Convulsão febril na infância"},
  {id:"pedi-sample-10",index:9,src:"/pedi360-samples/pedi360-sample-10.webp",width:840,height:1187,title:"Choque pediátrico"},
  {id:"pedi-sample-11",index:10,src:"/pedi360-samples/pedi360-sample-11.webp",width:840,height:1187,title:"Anatomia respiratória pediátrica"},
  {id:"pedi-sample-12",index:11,src:"/pedi360-samples/pedi360-sample-12.webp",width:840,height:1187,title:"Desidratação pediátrica"},
  {id:"pedi-sample-13",index:12,src:"/pedi360-samples/pedi360-sample-13.webp",width:840,height:1189,title:"Convulsão febril na infância"},
  {id:"pedi-sample-14",index:13,src:"/pedi360-samples/pedi360-sample-14.webp",width:840,height:1187,title:"Comparativo de emergências respiratórias pediátricas"},
  {id:"pedi-sample-15",index:14,src:"/pedi360-samples/pedi360-sample-15.webp",width:840,height:1187,title:"Desidratação pediátrica"},
  {id:"pedi-sample-16",index:15,src:"/pedi360-samples/pedi360-sample-16.webp",width:840,height:1187,title:"Anatomia respiratória pediátrica"},
  {id:"pedi-sample-17",index:16,src:"/pedi360-samples/pedi360-sample-17.webp",width:840,height:1187,title:"Diagnóstico diferencial respiratório pediátrico"},
  {id:"pedi-sample-18",index:17,src:"/pedi360-samples/pedi360-sample-18.webp",width:840,height:1120,title:"Desidratação pediátrica"}
];

type DeferredPreviewImageProps = {
  src: string;
  srcSet: string;
  mobileSrcSet: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
  onError: (event: SyntheticEvent<HTMLImageElement>) => void;
};

function DeferredPreviewImage({ src, srcSet, mobileSrcSet, sizes, alt, width, height, onError }: DeferredPreviewImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const mobileViewport = window.matchMedia('(max-width: 520px)');
    let activated = false;
    let observer: IntersectionObserver | undefined;

    const updateCandidates = () => {
      if (!activated) return;
      image.sizes = sizes;
      image.srcset = mobileViewport.matches ? mobileSrcSet : srcSet;
    };
    const activate = () => {
      if (activated) return;
      activated = true;
      image.sizes = sizes;
      image.srcset = mobileViewport.matches ? mobileSrcSet : srcSet;
      image.src = src;
      mobileViewport.addEventListener('change', updateCandidates);
      observer?.disconnect();
    };

    if (typeof IntersectionObserver === 'undefined') {
      activate();
    } else {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) activate();
      }, { rootMargin: '450px 0px' });
      observer.observe(image);
    }

    return () => {
      observer?.disconnect();
      if (activated) mobileViewport.removeEventListener('change', updateCandidates);
    };
  }, [mobileSrcSet, sizes, src, srcSet]);

  return <img ref={imageRef} alt={alt} width={width} height={height} loading='lazy' fetchPriority='low' decoding='async' referrerPolicy='no-referrer' onError={onError} />;
}

function VideoPreviews({ reverse = false, captions = true, imageSizes }: { reverse?: boolean; captions?: boolean; imageSizes: string }) {
  const list = reverse ? [...videoPreviews].reverse() : videoPreviews;

  return <div className='marquee' aria-label='Amostras internas do produto PEDI360'>
    <div className={'track ' + (reverse ? 'reverse' : '')}>
      {[0, 1].map((copy) => <div className='trackGroup' key={copy} aria-hidden={copy === 1}>
        {list.map(({ id, index, src, width, height, title }) => {
          const srcSet = sampleResponsiveSrcSet(src, width);
          return <div className='videoSample' key={id}>
            <DeferredPreviewImage src={src} srcSet={srcSet} mobileSrcSet={srcSet} sizes={imageSizes} alt={`Amostra interna do PEDI360 ${String(index + 1).padStart(2, '0')}: ${title}.`} width={width} height={height} onError={(event) => handleImageError(event, src)} />
            {captions && <><small className='sampleCategory'>AMOSTRA DO PRODUTO</small><strong>{title}</strong></>}
          </div>;
        })}
      </div>)}
    </div>
  </div>;
}

function Heading({eyebrow,title,sub}:{eyebrow:string;title:string;sub?:string}) {return <div className="heading"><span className="eyebrow"># {eyebrow}</span><h2>{title}</h2>{sub&&<p>{sub}</p>}</div>}
function Index() { return <SalesPage pixelEnabled={false} checkoutEnabled={false} />; }

export function SalesPage({ pixelEnabled, checkoutEnabled }: { pixelEnabled: boolean; checkoutEnabled: boolean }) {
  const plansRef = useRef<HTMLElement>(null);
  const pageViewTracked = useRef(false);
  const viewContentTracked = useRef(false);
  const isLive = offerConfig.mode === 'live';
  const [productionAdContext, setProductionAdContext] = useState(false);
  const [exitOfferOpen, setExitOfferOpen] = useState(false);
  const exitOfferShownRef = useRef(false);
  const exitOfferOpenRef = useRef(false);
  const exitOfferBackGuardRef = useRef(false);
  const ignoreExitOfferPopRef = useRef(false);
  const exitOfferCloseButtonRef = useRef<HTMLButtonElement>(null);

  const dismissExitOffer = useCallback(() => {
    exitOfferOpenRef.current = false;
    setExitOfferOpen(false);
    if (exitOfferBackGuardRef.current) {
      exitOfferBackGuardRef.current = false;
      ignoreExitOfferPopRef.current = true;
      window.history.back();
    }
  }, []);

  useEffect(() => {
    setProductionAdContext(checkoutEnabled && isProductionAdContextAllowed());
  }, [checkoutEnabled]);

  useEffect(() => {
    if (!checkoutEnabled || !productionAdContext || !isLive || !isProductionAdContextAllowed()) return;

    const storageKey = 'pedi360_exit_offer_shown';
    try {
      if (window.sessionStorage.getItem(storageKey) === '1') {
        exitOfferShownRef.current = true;
        return;
      }
    } catch {
      // A oferta continua funcionando quando o navegador bloqueia o armazenamento da sessão.
    }

    const showExitOffer = () => {
      if (exitOfferShownRef.current) return;
      exitOfferShownRef.current = true;
      exitOfferOpenRef.current = true;
      setExitOfferOpen(true);
      try {
        window.sessionStorage.setItem(storageKey, '1');
      } catch {
        // O controle permanece em memória durante esta sessão.
      }
    };

    const isMobile = window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(max-width: 767px)').matches;
    if (isMobile) {
      const pushBackGuard = () => {
        if (exitOfferBackGuardRef.current) return;
        const currentState = window.history.state;
        const guardedState = currentState && typeof currentState === 'object'
          ? { ...(currentState as Record<string, unknown>), pedi360ExitOfferGuard: true }
          : { pedi360ExitOfferGuard: true };
        window.history.pushState(guardedState, '', window.location.href);
        exitOfferBackGuardRef.current = true;
      };

      const handlePopState = (event: PopStateEvent) => {
        if (ignoreExitOfferPopRef.current) {
          ignoreExitOfferPopRef.current = false;
          return;
        }
        if ((event.state as { pedi360ExitOfferGuard?: boolean } | null)?.pedi360ExitOfferGuard) return;

        exitOfferBackGuardRef.current = false;
        if (!exitOfferShownRef.current) {
          showExitOffer();
          try {
            pushBackGuard();
          } catch {
            // O modal continua disponível mesmo se o navegador bloquear a proteção do histórico.
          }
          return;
        }
        if (exitOfferOpenRef.current) {
          exitOfferOpenRef.current = false;
          setExitOfferOpen(false);
        }
      };

      try {
        pushBackGuard();
        window.addEventListener('popstate', handlePopState);
      } catch {
        // Alguns contextos incorporados não permitem inserir um estado no histórico.
      }

      return () => window.removeEventListener('popstate', handlePopState);
    }

    const handleMouseOut = (event: MouseEvent) => {
      if (document.visibilityState === 'visible' && event.clientY <= 0 && !event.relatedTarget) showExitOffer();
    };
    document.addEventListener('mouseout', handleMouseOut);
    return () => document.removeEventListener('mouseout', handleMouseOut);
  }, [checkoutEnabled, isLive, productionAdContext]);

  useEffect(() => {
    if (!exitOfferOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const frame = window.requestAnimationFrame(() => exitOfferCloseButtonRef.current?.focus());
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissExitOffer();
    };
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [dismissExitOffer, exitOfferOpen]);

  useEffect(() => {
    if (!pixelEnabled || !isMetaPixelContextAllowed() || !offerConfig.metaPixelId) return;

    let cancelled = false;
    let timeoutId: number | undefined;
    let observer: IntersectionObserver | undefined;

    const initializeAfterMainLoad = () => {
      if (cancelled || !isMetaPixelContextAllowed()) return;
      initializeMetaPixel(offerConfig.metaPixelId);
      if (!pageViewTracked.current) {
        trackMetaEvent('PageView');
        pageViewTracked.current = true;
      }

      const target = plansRef.current;
      if (!target || viewContentTracked.current) return;
      observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting && !viewContentTracked.current) {
          trackMetaEvent('ViewContent', { content_name: 'PEDI360 Completo', content_type: 'product' });
          viewContentTracked.current = true;
          observer?.disconnect();
        }
      }, { threshold: 0.25 });
      observer.observe(target);
    };

    const scheduleAfterLoad = () => {
      timeoutId = window.setTimeout(initializeAfterMainLoad, 1000);
    };

    if (document.readyState === 'complete') scheduleAfterLoad();
    else window.addEventListener('load', scheduleAfterLoad, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleAfterLoad);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      observer?.disconnect();
    };
  }, [pixelEnabled]);

  function navigateToCheckout(url: string) {
    if (exitOfferBackGuardRef.current) {
      exitOfferBackGuardRef.current = false;
      exitOfferOpenRef.current = false;
      setExitOfferOpen(false);
      window.location.replace(url);
      return;
    }
    window.location.assign(url);
  }

  function startCheckout(plan: OfferPlanId) {
    const checkoutBase = offerConfig.checkoutUrls[plan];
    if (!checkoutEnabled || !isProductionAdContextAllowed() || !isLive || !checkoutBase) return;
    const checkout = new URL(checkoutBase);
    for (const [key, value] of Object.entries(readAttribution())) {
      const alreadyPresent = [...checkout.searchParams.keys()].some((existingKey) => existingKey.toLowerCase() === key);
      if (!alreadyPresent) checkout.searchParams.set(key, value);
    }

    if (pixelEnabled && isMetaPixelContextAllowed() && offerConfig.metaPixelId) {
      initializeMetaPixel(offerConfig.metaPixelId);
      if (!pageViewTracked.current) {
        trackMetaEvent('PageView');
        pageViewTracked.current = true;
      }
      trackMetaEvent('InitiateCheckout', {
        content_name: plan === 'start' ? 'PEDI Start' : 'PEDI360 Completo',
        content_type: 'product',
        content_ids: [plan],
        value: offerConfig.prices[plan],
        currency: 'BRL',
      });
    }
    navigateToCheckout(checkout.toString());
  }

  function startExitOfferCheckout() {
    if (!checkoutEnabled || !productionAdContext || !isProductionAdContextAllowed() || !isLive) return;
    const checkout = new URL(exitOfferCheckoutUrl);
    for (const [key, value] of Object.entries(readAttribution())) {
      const alreadyPresent = [...checkout.searchParams.keys()].some((existingKey) => existingKey.toLowerCase() === key);
      if (!alreadyPresent) checkout.searchParams.set(key, value);
    }
    if (pixelEnabled && isMetaPixelContextAllowed() && offerConfig.metaPixelId) {
      initializeMetaPixel(offerConfig.metaPixelId);
      if (!pageViewTracked.current) {
        trackMetaEvent('PageView');
        pageViewTracked.current = true;
      }
      trackMetaEvent('InitiateCheckout', {
        content_name: 'PEDI360 Completo — Oferta de saída',
        content_type: 'product',
        content_ids: ['pedi360_complete_exit_offer'],
        value: 19.9,
        currency: 'BRL',
      });
    }
    navigateToCheckout(checkout.toString());
  }

  return <><div className='site'><style>{criticalCss}</style>
    <header className='hero'>
      <nav className='nav'><a href='#inicio' className='brand' aria-label='PEDI360, início'><HeartPulse aria-hidden='true' /></a></nav>
      <div className='heroInner' id='inicio'>
        <svg className='heroHeart' viewBox='0 0 100 100' aria-hidden='true'><path d='M50 88 C46 84 14 65 14 36 C14 20 25 10 39 10 C46 10 51 14 50 21 C49 14 54 10 61 10 C75 10 86 20 86 36 C86 65 54 84 50 88Z' /></svg>
        <svg className='heroEcg' viewBox='0 0 1200 180' preserveAspectRatio='none' aria-hidden='true'><defs><linearGradient id='heroEcgGradient' x1='0' y1='0' x2='1' y2='0'><stop offset='0%' stopColor='var(--pedi-highlight)' stopOpacity='.08' /><stop offset='42%' stopColor='var(--pedi-highlight)' /><stop offset='68%' stopColor='var(--pedi-highlight)' /><stop offset='100%' stopColor='var(--pedi-highlight)' stopOpacity='.08' /></linearGradient><filter id='heroEcgGlow' x='-20%' y='-60%' width='140%' height='220%'><feGaussianBlur stdDeviation='4' result='blur' /><feMerge><feMergeNode in='blur' /><feMergeNode in='SourceGraphic' /></feMerge></filter></defs><path className='heroEcgBase' d='M0 94 H64 C78 94 82 90 94 94 H142 L154 94 L167 43 L181 146 L195 94 H270 C284 94 290 90 302 94 H350 L362 94 L375 52 L389 136 L403 94 H478 C492 94 498 90 510 94 H558 L570 94 L583 36 L597 150 L611 94 H686 C700 94 706 90 718 94 H766 L778 94 L791 48 L805 142 L819 94 H894 C908 94 914 90 926 94 H974 L986 94 L999 40 L1013 148 L1027 94 H1102 C1116 94 1122 90 1134 94 H1180 L1190 94 L1200 94' /><path className='heroEcgPulse' filter='url(#heroEcgGlow)' d='M0 94 H64 C78 94 82 90 94 94 H142 L154 94 L167 43 L181 146 L195 94 H270 C284 94 290 90 302 94 H350 L362 94 L375 52 L389 136 L403 94 H478 C492 94 498 90 510 94 H558 L570 94 L583 36 L597 150 L611 94 H686 C700 94 706 90 718 94 H766 L778 94 L791 48 L805 142 L819 94 H894 C908 94 914 90 926 94 H974 L986 94 L999 40 L1013 148 L1027 94 H1102 C1116 94 1122 90 1134 94 H1180 L1190 94 L1200 94' /></svg>
        <div className='heroCopy'>
          <span className='heroPill'><HeartPulse size={16} aria-hidden='true' /> PEDI360 · SISTEMA VISUAL DE PEDIATRIA</span>
          <h1>O segredo para compreender as principais urgências pediátricas está em <em>visualizar, e não apenas decorar.</em></h1>
          <p>Da bronquiolite à convulsão febril: revise os principais conteúdos de urgências e emergências pediátricas através de fichas ilustradas, mapas visuais, tabelas comparativas e fluxogramas.</p>
          <div className='heroButtons'><a className='button outline' href='#amostras'>Explorar amostras</a><a className='button green' href='#planos'>QUERO MEU ACESSO AO PEDI360 ↓</a></div>
          <div className='miniFeatures'>{['12 MÓDULOS', '153 FICHAS VISUAIS', '6 BÔNUS · 125 CONTEÚDOS', '7 DIAS DE GARANTIA'].map((item, i) => <div className='miniFeature' key={item}><span className='miniFeatureIcon'>{[<BookOpen aria-hidden='true' />, <Activity aria-hidden='true' />, <Layers3 aria-hidden='true' />, <LockKeyhole aria-hidden='true' />][i]}</span><span>{item}</span></div>)}</div>
        </div>
        <div className='heroVisual'><img className='heroReference' src={optimizedImageUrl(heroImageSource, 1451)} srcSet={optimizedSrcSet(heroImageSource, [320, 640, 1024, 1451])} sizes='(max-width: 800px) calc(100vw - 40px), min(1100px, calc(100vw - 48px))' alt='Mockup do PEDI360, sistema visual de urgências e emergências pediátricas.' loading='eager' fetchPriority='high' decoding='async' referrerPolicy='no-referrer' width={1405} height={1120} onError={(event) => handleImageError(event, heroImageFallback)} /></div>
      </div>
      <div className='trustbar'>{['153 fichas visuais', '12 módulos especializados', '6 bônus · 125 conteúdos', 'Biblioteca digital'].map((item) => <span key={item}><Check size={16} />{item}</span>)}</div>
    </header>

    <main>
      <section className='section pale' id='amostras'><div className='container'><Heading eyebrow='AMOSTRAS VISUAIS' title='Imagine revisar Pediatria inteira assim.' sub='Explore uma nova maneira de visualizar os principais conhecimentos de urgências e emergências pediátricas.' /></div><VideoPreviews imageSizes='(max-width: 520px) 72vw, (max-width: 900px) 280px, min(420px, max(300px, 20vw))' /><p className='sampleNote'>18 páginas internas do material PEDI360, na ordem recebida.</p></section>

      <section className='section darkSection' id='metodo'><div className='container'><Heading eyebrow='MÉTODO PEDI360' title='Visualize. Compreenda. Conecte. Revise.' sub='Uma metodologia para percorrer os conteúdos de Pediatria por diferentes ângulos.' /><div className='formats'>{[['Visualizar', 'Mapas, ilustrações e esquemas'], ['Compreender', 'Explicações e comparações'], ['Conectar', 'Relações entre assuntos'], ['Revisar', 'Materiais para retomada']].map(([title, detail]) => <div key={title}><Check size={16} /> <strong>{title}:</strong> {detail}</div>)}</div></div></section>

      <section className='section' id='modulos'><div className='container'><Heading eyebrow='A BIBLIOTECA' title='153 fichas. 12 módulos. Uma Pediatria conectada.' sub='Explore os temas, da avaliação inicial à revisão integrada.' /><div className='modules'>{modules.map(([title, description, count], i) => <article className='module' key={title}><div className='iconBox'>{(() => { const ModuleIcon = moduleIcons[i] ?? Heart; return <ModuleIcon aria-hidden='true' />; })()}</div><div><h3>{title}</h3><p><strong>{formatCount(count)} fichas incluídas.</strong> {description}</p></div></article>)}</div><p className='scopeNote'>153 fichas visuais distribuídas nos 12 módulos acima.</p></div></section>

      <section className='section pale' id='integracao'><div className='container'><Heading eyebrow='UMA BIBLIOTECA INTEGRADA' title='Não são apenas resumos. É uma biblioteca visual de Pediatria.' sub='O PEDI360 reúne recursos visuais para complementar sua rotina de estudos e apoiar a revisão dos principais conteúdos pediátricos.' /><div className='audience'><article><BookOpen aria-hidden='true' /><h3>Quando os materiais ficam dispersos</h3><ul><li>Aulas, livros, arquivos e anotações espalhados</li><li>Assuntos organizados em diferentes fontes</li><li>Revisões sem uma sequência comum</li></ul></article><article><HeartPulse aria-hidden='true' /><h3>Com a proposta PEDI360</h3><ul><li>Organização por módulos temáticos</li><li>Fichas, tabelas e esquemas visuais</li><li>Recursos que conectam diferentes temas</li></ul></article></div><p className='scopeNote'>O PEDI360 foi pensado para complementar sua rotina de estudos, junto das fontes acadêmicas que você já utiliza.</p></div></section>

      <section className='section pale' id='previas'><div className='container'><Heading eyebrow='PÁGINAS INTERNAS' title='Veja o PEDI360 por dentro.' sub='Amostras das fichas, mapas visuais e comparativos incluídos no material.' /></div><VideoPreviews captions={false} imageSizes='(max-width: 520px) 59vw, (max-width: 900px) 280px, min(420px, max(300px, 20vw))' /><VideoPreviews reverse captions={false} imageSizes='(max-width: 520px) 59vw, (max-width: 900px) 280px, min(420px, max(300px, 20vw))' /></section>

      <section className='section darkSection' id='leitura'><div className='container'><Heading eyebrow='EXPERIÊNCIA DE LEITURA' title='Uma biblioteca visual para acompanhar sua rotina.' sub='O PEDI360 reúne recursos educacionais em formato digital, para acesso em celular, tablet ou computador.' /><div className='kit'><img className='kitReference' src={optimizedImageUrl(referenceKit, 1100)} srcSet={optimizedSrcSet(referenceKit, [320, 640, 1024, 1451])} sizes='min(1100px, calc(100vw - 48px))' alt='Mockup do PEDI360 com os módulos e bônus incluídos no plano completo.' width={imageDimensions(referenceKit).width} height={imageDimensions(referenceKit).height} loading='lazy' fetchPriority='low' decoding='async' referrerPolicy='no-referrer' onError={(event) => handleImageError(event, referenceKit)} /></div><div className='formats'>{formats.map((item) => <div key={item}><Check size={16} /> {item}</div>)}</div></div></section>

      <section className='section pale' id='bonus'><div className='container'><Heading eyebrow='MATERIAIS COMPLEMENTARES' title='E você não recebe apenas as 153 fichas...' sub='No plano completo do PEDI360, você também recebe seis materiais complementares, totalizando mais 125 conteúdos educacionais.' /><div className='bonuses'>{bonuses.map(([title, description], i) => <article className='bonus' key={title}><div className='bonusArt'><img src={optimizedImageUrl(referenceBonuses[i] ?? referenceKit, 720)} srcSet={optimizedSrcSet(referenceBonuses[i] ?? referenceKit, [320, 640, 840])} sizes='(max-width: 560px) calc(100vw - 48px), (max-width: 800px) calc((100vw - 66px) / 2), (max-width: 900px) calc((100vw - 84px) / 3), (max-width: 2174px) calc((69vw - 60px) / 3), 480px' alt={'Mockup do Bônus ' + String(i + 1).padStart(2, '0') + ': ' + title} width={720} height={600} loading='lazy' fetchPriority='low' decoding='async' referrerPolicy='no-referrer' onError={(event) => handleImageError(event, referenceBonuses[i] ?? referenceKit)} /></div><div className='bonusText'><h3>{title}</h3><p>{description}</p></div></article>)}</div><p className='scopeNote'>125 conteúdos adicionais em seis bônus. Com as 153 fichas visuais, o plano completo reúne 278 unidades de conteúdo educacional.</p></div></section>

      <section className='section'><div className='container'><Heading eyebrow='COMO EXPLORAR' title='Simples de adquirir. Fácil de acessar. Visual de estudar.' sub='Conheça o Método PEDI360: visualize, compreenda, conecte e revise.' /><div className='steps'>{[['Escolha seu plano', 'Selecione o acesso básico ou completo.'], ['Receba seu acesso digital', 'Após a confirmação do pagamento, receba as instruções de acesso.'], ['Visualize', 'Explore fichas, mapas e esquemas.'], ['Compreenda e conecte', 'Relacione conceitos com recursos visuais.'], ['Revise', 'Retome os conteúdos conforme sua rotina de estudos.']].map(([title, description], i) => { const StepIcon = [BookOpen, Activity, ClipboardCheck, FileText, ShieldCheck][i] ?? BookOpen; return <div key={title}><span><StepIcon size={19} aria-hidden='true' /></span><small>ETAPA {i + 1}</small><h3>{title}</h3><p>{description}</p></div>; })}</div></div></section>

      <FeedbackConversations />

      <section className='section' id='planos' ref={plansRef}><div className='container'><Heading eyebrow='PLANOS' title='Escolha seu plano e comece uma nova experiência de estudos em Pediatria.' sub='Acesso digital com pagamento único, sem mensalidades.' /><p className='checkoutNote'>Escolha um plano para continuar ao checkout correspondente da Cash Engine Pro.</p><div className='plans'>
        <article className='plan featured'><div className='popular'>MELHOR CUSTO-BENEFÍCIO</div><div className='planProduct'><img src={optimizedImageUrl(heroImageSource, 1100)} srcSet={optimizedSrcSet(heroImageSource, [320, 640, 1024, 1451])} sizes='(max-width: 560px) min(370px, calc(100vw - 142px)), 370px' alt='Mockup do plano completo PEDI360 com 153 fichas visuais, 12 módulos e seis bônus.' width={1405} height={1120} loading='lazy' fetchPriority='low' decoding='async' referrerPolicy='no-referrer' onError={(event) => handleImageError(event, heroImageFallback)} /></div><span className='planLabel'>PLANO COMPLETO</span><h3>PEDI360 Completo</h3><p>153 fichas visuais, 12 módulos especializados e seis bônus complementares.</p><p>Investimento</p><div className='price'><small>R$</small> {formatPrice(offerConfig.prices.pro)}</div><p>pagamento único</p><div className='planDivider' /><ul>{proFeatures.map((item) => <li key={item}><Check /> {item}</li>)}</ul>{isLive ? <button disabled={!productionAdContext} className='button green' onClick={() => startCheckout('pro')}>QUERO MEU ACESSO COMPLETO</button> : <button disabled className='button pending'>Checkout inativo</button>}<p className='checkoutNote'>Garantia de 7 dias, conforme a política de reembolso.</p></article>
        <article className='plan'><div className='planProduct basicProduct'><img className='basicProductImage' src={optimizedImageUrl(startImageSource, 768)} srcSet={optimizedSrcSet(startImageSource, [320, 640, 1024, 1536])} sizes='(max-width: 560px) calc(100vw - 142px), 326px' alt='Mockup do plano PEDI Start com 30 fichas visuais e conteúdos essenciais de Pediatria.' width={740} height={555} loading='lazy' fetchPriority='low' decoding='async' referrerPolicy='no-referrer' onError={(event) => handleImageError(event, startImageFallback)} /></div><span className='planLabel'>PLANO DE ENTRADA</span><h3>PEDI Start</h3><p>30 fichas visuais para começar pela avaliação inicial e por temas respiratórios.</p><p>Investimento</p><div className='price'><small>R$</small> {formatPrice(offerConfig.prices.start)}</div><p>pagamento único</p><div className='planDivider' /><ul>{startFeatures.map((item) => <li key={item}><Check /> {item}</li>)}</ul><div className='planDivider' /><p><strong>Este plano não inclui:</strong> a biblioteca completa de 153 fichas, os 12 módulos e os seis bônus.</p>{isLive ? <button disabled={!productionAdContext} className='button green' onClick={() => startCheckout('start')}>QUERO O PLANO BÁSICO</button> : <button disabled className='button pending'>Checkout inativo</button>}</article>
      </div><p className='checkoutNote'>A finalização da compra acontece no checkout correspondente da Cash Engine Pro.</p><div className='guarantee'><img className='guaranteeSeal' src={optimizedImageUrl('https://i.imgur.com/HDlmNSv.webp', 512)} srcSet={optimizedSrcSet('https://i.imgur.com/HDlmNSv.webp', [320, 640, 1024, 1254])} sizes='58px' alt='Selo de garantia de 7 dias' width={1254} height={1254} loading='lazy' fetchPriority='low' decoding='async' referrerPolicy='no-referrer' onError={(event) => handleImageError(event, 'https://i.imgur.com/HDlmNSv.webp')} /><div><h3>Garantia de 7 dias</h3><p>A oferta conta com garantia de 7 dias, conforme a política de reembolso.</p></div></div></div></section>

      <section className='section pale' id='transparencia'><div className='container'><Heading eyebrow='INFORMAÇÕES IMPORTANTES' title='Conheça o escopo educacional do PEDI360.' sub='Confira os planos, os formatos de acesso e os recursos educacionais incluídos.' /><div className='formats'><div><Check size={16} /> Material educacional complementar</div><div><Check size={16} /> Pagamento único, sem mensalidades</div><div><Check size={16} /> Sem promessas de resultado clínico</div><div><Check size={16} /> 18 amostras das fichas reais do PEDI360</div></div></div></section>
      <section className='section pale' id='faq'><div className='container narrow'><Heading eyebrow='FAQ' title='Perguntas frequentes' sub='Respostas sobre conteúdo, acesso e condições da oferta do PEDI360.' /><div className='faq'>{faqItems.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={19} /></summary><p>{answer}</p></details>)}</div></div></section>

      <section className='section'><div className='container'><div className='midCta'><div><strong>153 fichas visuais + 6 bônus no plano completo.</strong><p>Acesso completo ao PEDI360 por R$ 29,90. Pagamento único, sem mensalidades.</p><p className='checkoutNote'>Os botões levam ao checkout correspondente da Cash Engine Pro.</p></div><a href='#planos' className='button green'>SIM, QUERO ACESSAR O PEDI360 ↓</a></div></div></section>
    </main>

    <footer><div className='container footer'><div className='brand'><HeartPulse /> <span>PEDI360</span></div><p><strong>Aviso educacional:</strong> O PEDI360 é uma biblioteca educacional complementar de urgências e emergências pediátricas. Não substitui formação acadêmica, diretrizes clínicas atualizadas, protocolos institucionais, supervisão profissional ou avaliação individualizada de pacientes.</p><p>Confira as informações de edição, conteúdo, acesso, entrega, suporte e reembolso na descrição oficial da oferta.</p><span>© {new Date().getFullYear()} PEDI360 · Sistema Visual de Urgências e Emergências Pediátricas</span></div></footer>
  </div>
    {exitOfferOpen && <><style>{exitOfferCss}</style><div className='exitOfferBackdrop' onClick={dismissExitOffer}>
      <section className='exitOfferDialog' role='dialog' aria-modal='true' aria-labelledby='exitOfferTitle' aria-describedby='exitOfferDescription' onClick={(event) => event.stopPropagation()} onKeyDown={(event) => {
        if (event.key !== 'Tab') return;
        const focusable = event.currentTarget.querySelectorAll<HTMLElement>('button:not([disabled])');
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}>
        <button ref={exitOfferCloseButtonRef} className='exitOfferClose' type='button' aria-label='Fechar oferta' onClick={dismissExitOffer}>×</button>
        <span className='exitOfferBadge'>OFERTA ESPECIAL DE SAÍDA</span>
        <h2 id='exitOfferTitle'>Leve o PEDI360 completo por R$ 19,90</h2>
        <p id='exitOfferDescription'>A biblioteca completa com 153 fichas visuais, 12 módulos especializados e 6 bônus, em pagamento único.</p>
        <div className='exitOfferPrice'>
          <span>De <s>R$ {formatPrice(offerConfig.prices.pro)}</s></span>
          <strong>R$ 19,90</strong>
          <small>pagamento único</small>
        </div>
        <button type='button' className='exitOfferCta' onClick={startExitOfferCheckout}>QUERO O COMPLETO POR R$ 19,90</button>
        <button type='button' className='exitOfferContinue' onClick={dismissExitOffer}>Continuar na página</button>
      </section>
    </div></>}
  </>;
}


const exitOfferCss = `
.exitOfferBackdrop{position:fixed;z-index:10000;inset:0;display:grid;place-items:center;padding:18px;background:rgba(2,13,20,.82);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.exitOfferDialog{position:relative;width:min(100%,540px);max-height:min(92vh,760px);overflow-y:auto;padding:clamp(26px,5vw,44px);border:1px solid rgba(94,234,212,.46);border-radius:26px;background:linear-gradient(150deg,#fff 0%,#f0fdfa 100%);color:#083344;box-shadow:0 28px 90px rgba(0,0,0,.48);text-align:center}
.exitOfferClose{position:absolute;top:12px;right:14px;display:grid;place-items:center;width:42px;height:42px;border:0;border-radius:50%;background:#e6f8f5;color:#083344;font-size:28px;line-height:1;cursor:pointer}
.exitOfferClose:focus-visible,.exitOfferCta:focus-visible,.exitOfferContinue:focus-visible{outline:3px solid #0f766e;outline-offset:3px}
.exitOfferBadge{display:inline-flex;align-items:center;min-height:30px;margin:0 auto 16px;padding:7px 12px;border-radius:99px;background:#ccfbf1;color:#0f766e;font-size:11px;font-weight:900;letter-spacing:.1em}
.exitOfferDialog h2{max-width:440px;margin:0 auto 12px;color:#083344;font-size:clamp(28px,6vw,40px);line-height:1.08;letter-spacing:-.035em}
.exitOfferDialog>p{max-width:430px;margin:0 auto 22px;color:#31566a;font-size:16px;line-height:1.55}
.exitOfferPrice{display:flex;flex-direction:column;align-items:center;gap:3px;margin:0 auto 22px;padding:16px;border:1px solid #c8eee8;border-radius:18px;background:#fff}
.exitOfferPrice span{color:#567181;font-size:14px}
.exitOfferPrice strong{color:#0f766e;font-size:clamp(40px,9vw,54px);font-weight:900;line-height:1.04;letter-spacing:-.04em}
.exitOfferPrice small{color:#567181;font-size:13px}
.exitOfferCta{display:block;width:100%;min-height:58px;padding:15px 18px;border:0;border-radius:999px;background:linear-gradient(90deg,#0f766e,#14b8a6);color:#fff;font-size:16px;font-weight:900;line-height:1.2;cursor:pointer;box-shadow:0 10px 25px rgba(15,118,110,.24)}
.exitOfferCta:hover{filter:brightness(1.06)}
.exitOfferContinue{display:block;margin:15px auto 0;padding:9px 12px;border:0;background:transparent;color:#31566a;font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
@media(max-width:520px){.exitOfferBackdrop{padding:12px}.exitOfferDialog{padding:28px 20px 22px;border-radius:22px}.exitOfferDialog>p{font-size:15px}.exitOfferCta{font-size:15px}}
@media(prefers-reduced-motion:reduce){.exitOfferDialog,.exitOfferCta{scroll-behavior:auto;transition:none}}
`;

const criticalCss = ":root{\n  --pedi-primary:#083344;\n  --pedi-secondary:#0F766E;\n  --pedi-accent:#14B8A6;\n  --pedi-highlight:#5EEAD4;\n  --pedi-bg-dark:#04212F;\n  --pedi-bg-light:#F0FDFA;\n  --pedi-surface:#FFFFFF;\n  --pedi-surface-dark:#164E63;\n  --pedi-border-light:#CCFBF1;\n  --pedi-text-primary:#083344;\n  --pedi-text-secondary:#64748B;\n  --pedi-text-on-dark:#FFFFFF;\n  --pedi-text-muted-on-dark:#CCFBF1;\n  --pedi-success:#15803D;\n}\n:root{font-family:Inter,'Segoe UI',Arial,sans-serif;color:var(--pedi-primary);scroll-behavior:smooth}\n*{box-sizing:border-box}\nbody{margin:0}\na{text-decoration:none;color:inherit}\nbutton{font:inherit}\n.site{overflow:hidden;background:white}\n.hero{background:radial-gradient(circle at 77% 47%,var(--pedi-surface-dark) 0,var(--pedi-primary) 43%,var(--pedi-bg-dark) 100%);color:var(--pedi-surface)}\n.nav{max-width:1160px;margin:auto;padding:24px;display:flex;justify-content:space-between;align-items:center}\n.brand{display:flex;align-items:center;gap:9px;font-weight:800;letter-spacing:.08em;font-size:11px}\n.brand svg{color:var(--pedi-secondary);width:31px;height:31px}\n.brand b{display:block;color:var(--pedi-secondary);font-size:10px;letter-spacing:.2em}\n.heroInner{max-width:1160px;margin:auto;min-height:555px;padding:45px 24px 52px;display:grid;grid-template-columns:1.04fr .96fr;align-items:center;gap:24px}\n.heroPill,.eyebrow{font-size:12px;font-weight:850;letter-spacing:.14em;color:var(--pedi-secondary)}\n.heroPill{display:inline-block;border-color:var(--pedi-secondary);border-radius:100px;padding:9px 14px;color:var(--pedi-secondary);background:color-mix(in srgb, var(--pedi-accent) 8.2%, transparent)}\n.hero h1{font-size:clamp(38px,4.4vw,61px);line-height:1.08;letter-spacing:-.045em;margin:22px 0}\n.hero h1 em{color:var(--pedi-secondary);font-style:normal}\n.heroCopy>p{line-height:1.75;color:var(--pedi-border-light);font-size:17px;max-width:570px}\n.heroButtons{display:flex;gap:12px;margin:28px 0}\n.button{min-height:51px;display:inline-flex;justify-content:center;align-items:center;padding:14px 25px;border-radius:7px;font-weight:800;font-size:14px;text-align:center;transition:transform .2s,background .2s}\n.button:hover{transform:translateY(-2px)}\n.green{background:var(--pedi-success);color:white}\n.green:hover{background:var(--pedi-accent)}\n.outline{border:1px solid var(--pedi-text-secondary);color:white}\n.miniFeatures{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:35px}\n.miniFeatures>div{padding:12px 9px;background:color-mix(in srgb, var(--pedi-surface) 5.1%, transparent);border:1px solid color-mix(in srgb, var(--pedi-surface) 7.8%, transparent);border-radius:7px;display:flex;gap:7px;align-items:center}\n.miniFeatures svg{color:var(--pedi-secondary);width:19px;flex-shrink:0}\n.miniFeatures span{font-size:9px;line-height:1.3;font-weight:800}\n.heroVisual{position:relative;height:440px;display:flex;align-items:center;justify-content:center}\n.trustbar{border-top:1px solid color-mix(in srgb, var(--pedi-surface) 10.2%, transparent);display:flex;justify-content:center;gap:55px;padding:19px 24px;color:var(--pedi-border-light);font-size:12px;font-weight:700}\n.trustbar span{display:flex;gap:7px;align-items:center}\n.trustbar svg{color:var(--pedi-success)}\n@media(max-width:800px){.heroInner{grid-template-columns:1fr;text-align:center;padding-top:42px}\n.heroCopy>p{margin:auto}\n.heroButtons{justify-content:center}\n.heroVisual{height:390px}\n.hero h1{font-size:42px}\n.miniFeatures{max-width:580px;margin:30px auto 0}\n.trustbar{gap:15px;flex-wrap:wrap}\n}\n@media(max-width:520px){.nav{padding:20px}\n.heroInner{padding-left:20px;padding-right:20px}\n.hero h1{font-size:36px}\n.heroCopy>p{font-size:15px}\n.heroButtons .button{flex:1}\n.miniFeatures{grid-template-columns:repeat(2,1fr);text-align:left}\n.heroVisual{height:365px}\n.trustbar{display:grid;grid-template-columns:1fr 1fr;font-size:11px}\n.midCta .button{width:100%}\n}\n@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}\n}\n/* Escala e composição orientadas pelas referências enviadas */\n.heroInner{display:flex;flex-direction:column;text-align:center;max-width:1300px;padding:64px 24px 45px;gap:0}\n.heroCopy{display:contents}\n.heroPill{order:0}\n.hero h1{order:1;max-width:1100px;font-size:clamp(42px,5.6vw,76px);margin:26px auto 18px}\n.heroCopy>p{order:2;max-width:800px;margin:0 auto;font-size:19px}\n.heroVisual{order:3;width:min(100%,950px);height:auto;margin:38px auto 12px}\n.heroReference{width:100%;height:auto;display:block}\n.heroButtons{order:4;justify-content:center}\n.miniFeatures{order:5;max-width:850px;width:100%;margin:18px auto}\n.miniFeatures>div{justify-content:center}\n.nav{max-width:1300px}\n@media(max-width:520px){.heroInner{padding:38px 20px}\n.hero h1{font-size:38px}\n.heroCopy>p{font-size:16px}\n.heroVisual{margin:24px auto}\n.heroButtons{width:100%}\n.miniFeatures{grid-template-columns:repeat(2,1fr)}\n}\n.heroPill{background:var(--pedi-bg-light);color:var(--pedi-secondary);border:0}\n.heroVisual{max-width:840px}\n.midCta .button{min-width:230px}\n.trustbar{line-height:1.4}\n@media(max-width:520px){.heroVisual{max-width:100%}\n}\n/* Direção visual do destaque principal */\n.site{font-family:Inter,\"Plus Jakarta Sans\",system-ui,-apple-system,BlinkMacSystemFont,\"Segoe UI\",sans-serif;-webkit-font-smoothing:antialiased}\n.hero{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 50% 58%,var(--pedi-surface-dark) 0%,var(--pedi-primary) 27%,var(--pedi-primary) 56%,var(--pedi-bg-dark) 100%)}\n.hero:before{content:\"\";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 20% 15%,color-mix(in srgb, var(--pedi-surface-dark) 16.9%, transparent),transparent 37%),radial-gradient(ellipse at 80% 58%,color-mix(in srgb, var(--pedi-accent) 16.5%, transparent),transparent 38%)}\n.hero h1{font-weight:850;letter-spacing:-.045em;line-height:1.08;text-wrap:balance;text-shadow:0 5px 22px color-mix(in srgb, var(--pedi-bg-dark) 31.4%, transparent)}\n.heroCopy>p{font-weight:450;line-height:1.7;text-wrap:balance;color:var(--pedi-border-light)}\n.heroPill{padding:10px 18px;box-shadow:0 6px 22px #0002;font-weight:800;letter-spacing:.08em}\n.heroVisual{position:relative;isolation:isolate}\n.heroVisual:before{content:\"\";position:absolute;inset:12% 16%;z-index:-1;pointer-events:none;background:radial-gradient(ellipse,color-mix(in srgb, var(--pedi-accent) 21.2%, transparent) 0%,color-mix(in srgb, var(--pedi-accent) 12.2%, transparent) 45%,transparent 72%);filter:blur(36px);animation:cardioHalo 3.1s ease-in-out infinite}\n.heroReference{transform-origin:50% 50%;animation:cardioPulse 3.1s ease-in-out infinite;will-change:transform;filter:drop-shadow(0 22px 27px color-mix(in srgb, var(--pedi-bg-dark) 27.1%, transparent))}\n.button{border-radius:999px;padding:15px 30px;min-height:54px;letter-spacing:.005em;box-shadow:0 9px 22px color-mix(in srgb, var(--pedi-bg-dark) 11%, transparent);transition:transform .2s ease,box-shadow .2s ease,background .2s ease}\n.button.green{background:linear-gradient(135deg,var(--pedi-accent),var(--pedi-accent));box-shadow:0 10px 25px color-mix(in srgb, var(--pedi-accent) 25.1%, transparent)}\n.button.green:hover{background:linear-gradient(135deg,var(--pedi-accent),var(--pedi-success));box-shadow:0 14px 30px color-mix(in srgb, var(--pedi-accent) 33.3%, transparent);transform:translateY(-2px)}\n.button.outline{background:color-mix(in srgb, var(--pedi-surface) 5.1%, transparent);border:1px solid color-mix(in srgb, var(--pedi-border-light) 60%, transparent);box-shadow:inset 0 1px color-mix(in srgb, var(--pedi-surface) 12.5%, transparent)}\n.button.outline:hover{background:color-mix(in srgb, var(--pedi-surface) 10.2%, transparent)}\n.button:focus-visible{outline:3px solid var(--pedi-secondary);outline-offset:4px}\n@media(max-width:520px){.hero h1{font-size:clamp(34px,9vw,42px)}\n.heroButtons{gap:10px}\n.heroButtons .button{padding:14px 16px}\n}\n@media(prefers-reduced-motion:reduce){.heroReference,.heroVisual:before{animation:none!important;will-change:auto}\n.button{transition:none}\n}\n.midCta .button{box-shadow:0 10px 28px color-mix(in srgb, var(--pedi-accent) 33.3%, transparent)}\n.trustbar{background:var(--pedi-bg-dark)}\n.miniFeatures>div{border-radius:12px;background:color-mix(in srgb, var(--pedi-surface) 4.7%, transparent);border-color:color-mix(in srgb, var(--pedi-border-light) 11%, transparent)}\n.button{font-weight:800}\n.hero h1{letter-spacing:-.05em}\n/* Imagens integradas ao layout e microanimações suaves */\n.heroVisual{max-width:820px}\n.heroReference{display:block;width:100%;height:auto;mix-blend-mode:normal;filter:drop-shadow(0 22px 32px color-mix(in srgb, var(--pedi-bg-dark) 33.3%, transparent))}\n.iconBox svg,.audience article>svg,.brand>svg,.miniFeatures svg,.formats svg{transform-origin:center;animation:iconHeartbeat 4.5s ease-in-out infinite}\n@media(prefers-reduced-motion:reduce){.iconBox svg,.audience article>svg,.brand>svg,.miniFeatures svg,.formats svg,.steps span{animation:none!important}\n}\n/* Integra o fundo do mockup ao azul da abertura, sem borda retangular. */\n.hero{background:var(--pedi-bg-dark)}\n.hero:before{background:none}\n.heroVisual:before{display:none}\n.heroReference{mix-blend-mode:normal;filter:none;-webkit-mask-image:linear-gradient(to right,transparent 0%,#000 4%,#000 96%,transparent 100%),linear-gradient(to bottom,transparent 0%,#000 4%,#000 96%,transparent 100%);-webkit-mask-composite:source-in;mask-image:linear-gradient(to right,transparent 0%,#000 4%,#000 96%,transparent 100%),linear-gradient(to bottom,transparent 0%,#000 4%,#000 96%,transparent 100%);mask-composite:intersect}\n.trustbar{background:var(--pedi-bg-dark)}\n/* Amplia o mockup principal mantendo a largura responsiva. */\n.heroVisual{width:min(100%,1100px);max-width:1100px}\n@media(max-width:520px){.heroVisual{width:100%;max-width:100%}\n}\n/* Escala de tipografia, ícones e imagens conforme a referência. */\n@media(min-width:801px){.hero h1{font-size:clamp(56px,4.4vw,88px);line-height:1.04;max-width:1150px}.heroCopy>p{font-size:clamp(18px,1.15vw,23px);max-width:850px}.heroVisual{width:min(100%,1100px);max-width:1100px}.heading h2,#previas .heading h2{font-size:clamp(42px,3.8vw,76px);line-height:1.08}.heading p,#previas .heading p{font-size:clamp(17px,1.05vw,21px)}.module h3{font-size:19px}.module p{font-size:16px}.iconBox{width:54px;height:54px}.iconBox svg{width:24px;height:24px}.videoSample{width:clamp(300px,20vw,420px)}.videoSample strong{font-size:15px}.audience h3{font-size:24px}.audience li{font-size:17px}.button{font-size:16px;min-height:58px}.trustbar{font-size:14px}}\n@media(max-width:800px){.hero h1{font-size:clamp(36px,7vw,54px)}\n}\n/* Composição ajustada após análise dos quadros das gravações. */\n.hero,.trustbar{background:var(--pedi-primary)}\n.hero h1 em{color:var(--pedi-secondary)}\n.site .heading .eyebrow{font-size:10px;letter-spacing:.025em;padding:6px 10px;background:var(--pedi-border-light);color:var(--pedi-primary)}\n@media(min-width:901px){.hero h1{max-width: min(1100px,70vw);font-size:clamp(48px,4.3vw,82px)}\n.heroCopy>p{max-width:740px}\n}\n/* Abertura: hierarquia editorial, contraste e leitura responsiva. */\n.hero .heroInner{padding-top:54px}\n.hero .heroPill{display:inline-flex;align-items:center;justify-content:center;gap:8px;background:color-mix(in srgb, var(--pedi-surface) 3.9%, transparent);border:1px solid color-mix(in srgb, var(--pedi-secondary) 53.3%, transparent);color:var(--pedi-secondary);font-size:11px;line-height:1.4;letter-spacing:.075em;padding:10px 16px;box-shadow:none;max-width:100%;text-align:center}\n.hero .heroPill svg{flex-shrink:0;color:var(--pedi-secondary)}\n.hero .heroInner h1{max-width:960px;font-size:clamp(42px,5.2vw,76px);font-weight:800;line-height:1.09;letter-spacing:-.04em;margin:24px auto 16px;color:var(--pedi-surface);text-shadow:none;text-wrap:balance}\n.hero .heroInner h1 em{display:block;color:var(--pedi-secondary);font-style:normal;font-weight:800}\n.hero .heroCopy>p{max-width:690px;color:var(--pedi-border-light);font-size:clamp(16px,1.3vw,20px);line-height:1.65;font-weight:400;margin:0 auto;text-wrap:pretty}\n.hero .heroCopy>p strong{font-weight:700;color:var(--pedi-surface)}\n.hero .heroVisual{margin-top:24px}\n@media(max-width:800px){.hero .heroInner{padding:36px 20px 30px}\n.hero .heroInner h1{font-size:clamp(32px,6.4vw,48px);margin:20px auto 15px;line-height:1.12;max-width:650px;letter-spacing:-.035em}\n.hero .heroCopy>p{font-size:16px;line-height:1.6;max-width:490px}\n.hero .heroPill{font-size:10px;padding:9px 13px}\n.hero .heroVisual{margin-top:20px}\n}\n@media(max-width:380px){.hero .heroInner{padding-left:16px;padding-right:16px}\n.hero .heroInner h1{font-size:30px}\n.hero .heroCopy>p{font-size:15px}\n.hero .heroPill{letter-spacing:.025em}\n}\n.heroReference{-webkit-mask-image:none;mask-image:none}\n/* Destaques em vermelho vivo e leitura do título no celular. */\n.hero .heroInner h1 em,.hero .heroPill,.hero .heroPill svg{color:var(--pedi-secondary)}\n.hero .heroPill{border-color:color-mix(in srgb, var(--pedi-secondary) 53.3%, transparent)}\n@media(max-width:600px){.hero .heroInner h1{max-width:460px;font-size:clamp(34px,8.2vw,44px);line-height:1.13;letter-spacing:-.03em;text-wrap:balance}\n.hero .heroInner h1 em{text-wrap:balance}\n.hero .heroCopy>p{max-width:440px;line-height:1.55}\n}\n/* Escala final do hero: mais presença no topo e leitura confortável. */\n.hero .heroInner{padding-top:clamp(72px,6vw,118px);padding-bottom:clamp(60px,6vw,100px)}\n.hero .heroPill{font-size:clamp(11px,.8vw,14px);padding:11px 20px}\n.hero .heroInner h1{max-width:1500px;font-size:clamp(52px,5.8vw,112px);line-height:1.02;letter-spacing:-.05em;margin:32px auto 24px}\n.hero .heroCopy>p{max-width:980px;font-size:clamp(19px,1.35vw,26px);line-height:1.55}\n.hero .heroVisual{width:min(100%,1250px);max-width:1250px;margin:52px auto 18px}\n.hero .heroButtons{gap:16px;margin:32px auto 0}\n.hero .heroButtons .button{font-size:18px;min-height:64px;padding:16px 34px}\n@media(max-width:800px){.hero .heroInner{padding:56px 20px 38px}\n.hero .heroPill{font-size:11px;padding:10px 15px}\n.hero .heroInner h1{max-width:100%;font-size:clamp(40px,10vw,58px);line-height:1.06;margin:28px auto 20px}\n.hero .heroCopy>p{font-size:clamp(17px,4.4vw,21px);max-width:560px;line-height:1.55}\n.hero .heroVisual{width:min(100%,680px);max-width:680px;margin:36px auto 20px}\n.hero .heroButtons .button{font-size:17px;min-height:60px}\n}\n@media(max-width:520px){.hero .heroInner{padding:44px 16px 30px}\n.hero .heroInner h1{font-size:clamp(40px,11.2vw,54px);line-height:1.07;margin:25px auto 18px}\n.hero .heroCopy>p{font-size:18px;max-width:100%}\n.hero .heroVisual{width:calc(100% + 12px);max-width:none;margin-left:-6px;margin-top:32px}\n.hero .heroButtons{gap:12px;margin-top:28px}\n.hero .heroButtons .button{flex:1;min-width:0;padding:15px 14px;font-size:16px}\n}\n/* Remove o espaço visual do canvas transparente e amplia o conjunto de livros. */\n.hero .heroVisual{overflow:visible;margin-top:28px}\n.hero .heroReference{width:100%;max-width:none;margin-left:0}\n@media(max-width:800px){.hero .heroVisual{margin-top:28px}\n.hero .heroReference{width:100%;max-width:none;margin-left:0}\n}\n@media(max-width:520px){.hero .heroVisual{margin-top:24px}\n.hero .heroReference{width:100%;max-width:none;margin-left:0}\n}\n/* Corrige a escala do canvas transparente sem cortar as laterais dos livros. */\n.hero .heroReference{width:100%;max-width:none;margin-left:0}\n@media(max-width:800px){.hero .heroReference{width:100%;max-width:none;margin-left:0}\n}\n@media(max-width:520px){.hero .heroReference{width:100%;max-width:none;margin-left:0}\n}\n/* Expansão horizontal final: o mockup ocupa toda a largura sem deslocamento lateral. */\n.hero .heroReference{width:100%;max-width:none;margin-left:0}\n@media(max-width:800px){.hero .heroReference{width:100%;max-width:none;margin-left:0}\n}\n@media(max-width:520px){.hero .heroReference{width:100%;max-width:none;margin-left:0}\n}\n/* Enquadramento sem viés do flex: expande o canvas e alinha a composição de ponta a ponta. */\n.hero .heroVisual{display:flex;justify-content:flex-start;align-items:center;overflow:visible}\n.hero .heroReference{width:100%;max-width:none;margin-left:0;margin-right:0}\n@media(max-width:800px){.hero .heroVisual{display:flex;justify-content:flex-start;width:100%;max-width:none;margin-left:0;margin-right:0}\n.hero .heroReference{width:100%;max-width:none;margin-left:0;margin-right:0}\n}\n@media(max-width:520px){.hero .heroVisual{width:100%;max-width:none;margin-left:0;margin-right:0}\n.hero .heroReference{width:100%;max-width:none;margin-left:0;margin-right:0}\n}\n/* ECG de fundo: traço vivo, discreto e responsivo atrás do título. */\n.hero .heroInner{position:relative;isolation:isolate}\n.hero .heroInner> :not(.heroEcg){position:relative;z-index:1}\n.hero .heroEcg{position:absolute;z-index:0;left:50%;top:clamp(150px,18vw,280px);width:100vw;height:clamp(120px,14vw,190px);transform:translateX(-50%);pointer-events:none;overflow:visible;opacity:.72}\n.hero .heroEcg path{fill:none;stroke-linecap:round;stroke-linejoin:round}\n.hero .heroEcgBase{stroke:var(--pedi-secondary);stroke-width:2.6;opacity:.34}\n.hero .heroEcgPulse{stroke:url(#heroEcgGradient);stroke-width:4;stroke-dasharray:250 1750;stroke-dashoffset:0;opacity:.98;animation:heroEcgSweep 5.4s linear infinite}\n.hero .heroEcgBeat{stroke:var(--pedi-secondary);stroke-width:3;opacity:.4;filter:drop-shadow(0 0 10px color-mix(in srgb, var(--pedi-secondary) 33.3%, transparent))}\n@keyframes heroEcgSweep{to{stroke-dashoffset:-2000px}}\n@media(max-width:800px){.hero .heroEcg{top:clamp(135px,25vw,220px);height:150px;opacity:.62}\n.hero .heroEcgPulse{stroke-width:3.2;stroke-dasharray:210 1680}\n}\n@media(max-width:520px){.hero .heroEcg{top:145px;width:150vw;height:130px;opacity:.56}\n.hero .heroEcgPulse{stroke-width:3;stroke-dasharray:180 1500}\n}\n@media(prefers-reduced-motion:reduce){.hero .heroEcgPulse{animation:none;stroke-dasharray:none}\n.hero .heroEcg{opacity:.42}\n}\n/* Ajuste mobile do ECG: mantém o pulso como textura de fundo sem atravessar o texto. */\n.hero .heroEcg{mix-blend-mode:screen;opacity:.58}\n@media(max-width:800px){.hero .heroEcg{top:clamp(34px,7vw,70px);height:126px;opacity:.4}\n.hero .heroEcgPulse{stroke-width:2.8;opacity:.78}\n}\n@media(max-width:520px){.hero .heroEcg{top:30px;height:112px;opacity:.34}\n.hero .heroEcgPulse{stroke-width:2.5;opacity:.72}\n}\n/* Cabeçalho minimalista: somente o coração, sem textos auxiliares. */\n.hero .nav{justify-content:center;padding:28px 24px 10px}\n.hero .nav .brand{display:flex;align-items:center;justify-content:center}\n.hero .nav .brand svg{width:52px;height:52px;color:var(--pedi-secondary);filter:drop-shadow(0 0 12px color-mix(in srgb, var(--pedi-secondary) 33.3%, transparent))}\n.hero .navlink,.topbar{display:none}\n@media(max-width:520px){.hero .nav{padding:22px 18px 6px}\n.hero .nav .brand svg{width:46px;height:46px}\n}\n/* Ícones e CTA do hero: acabamento mais vivo e microinterações suaves. */\n.miniFeatures .miniFeature{position:relative;min-height:58px;justify-content:flex-start;padding:12px 14px;gap:10px;border:1px solid color-mix(in srgb, var(--pedi-surface) 12.5%, transparent);border-radius:12px;background:linear-gradient(145deg,color-mix(in srgb, var(--pedi-surface) 7.1%, transparent),color-mix(in srgb, var(--pedi-surface) 3.1%, transparent));box-shadow:inset 0 1px color-mix(in srgb, var(--pedi-surface) 7.1%, transparent),0 8px 20px color-mix(in srgb, var(--pedi-bg-dark) 9.4%, transparent);overflow:hidden;transition:transform .24s ease,border-color .24s ease,background .24s ease,box-shadow .24s ease}\n.miniFeatures .miniFeature:before{content:\"\";position:absolute;inset:0;background:linear-gradient(120deg,transparent 25%,color-mix(in srgb, var(--pedi-surface) 6.3%, transparent) 50%,transparent 75%);transform:translateX(-120%);transition:transform .7s ease;pointer-events:none}\n.miniFeatures .miniFeature:hover{transform:translateY(-3px);border-color:color-mix(in srgb, var(--pedi-secondary) 66.7%, transparent);background:linear-gradient(145deg,color-mix(in srgb, var(--pedi-secondary) 11%, transparent),color-mix(in srgb, var(--pedi-surface) 4.3%, transparent));box-shadow:0 12px 28px color-mix(in srgb, var(--pedi-bg-dark) 20.8%, transparent),0 0 0 1px color-mix(in srgb, var(--pedi-secondary) 13.3%, transparent)}\n.miniFeatures .miniFeature:hover:before{transform:translateX(120%)}\n.miniFeatures .miniFeatureIcon{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:9px;color:var(--pedi-secondary);background:color-mix(in srgb, var(--pedi-secondary) 10.2%, transparent);box-shadow:0 0 0 1px color-mix(in srgb, var(--pedi-secondary) 14.9%, transparent),inset 0 0 14px color-mix(in srgb, var(--pedi-secondary) 11%, transparent)}\n.miniFeatures .miniFeatureIcon svg{width:22px;height:22px;color:var(--pedi-secondary);stroke-width:2.4;filter:drop-shadow(0 0 7px color-mix(in srgb, var(--pedi-secondary) 33.3%, transparent));animation:featureIconPulse 3.8s ease-in-out infinite}\n.miniFeatures .miniFeature:nth-child(2) .miniFeatureIcon svg{animation-delay:.45s}\n.miniFeatures .miniFeature:nth-child(3) .miniFeatureIcon svg{animation-delay:.9s}\n.miniFeatures .miniFeature:nth-child(4) .miniFeatureIcon svg{animation-delay:1.35s}\n.miniFeatures .miniFeature>span:last-child{font-size:10px;line-height:1.25;font-weight:850;letter-spacing:.01em;color:var(--pedi-bg-light)}\n.heroButtons .green{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(135deg,var(--pedi-accent) 0%,var(--pedi-accent) 100%);border-color:var(--pedi-highlight);color:var(--pedi-surface);box-shadow:0 11px 28px color-mix(in srgb, var(--pedi-accent) 33.3%, transparent),0 0 0 0 color-mix(in srgb, var(--pedi-accent) 0%, transparent);animation:ctaGlow 2.7s ease-in-out infinite;will-change:box-shadow}\n.heroButtons .green:before{content:\"\";position:absolute;inset:-40%;background:linear-gradient(112deg,transparent 40%,color-mix(in srgb, var(--pedi-surface) 36.1%, transparent) 50%,transparent 60%);transform:translateX(-75%) rotate(8deg);animation:ctaShine 3.8s ease-in-out infinite;pointer-events:none;mix-blend-mode:screen}\n.heroButtons .green:after{content:\"\";position:absolute;inset:0;border-color:var(--pedi-highlight);border-radius:inherit;opacity:0;animation:ctaRing 2.7s ease-out infinite;pointer-events:none}\n.heroButtons .green:hover{background:linear-gradient(135deg,var(--pedi-accent) 0%,var(--pedi-accent) 100%);box-shadow:0 15px 34px color-mix(in srgb, var(--pedi-accent) 45.9%, transparent),0 0 0 4px color-mix(in srgb, var(--pedi-accent) 12.2%, transparent);animation-play-state:paused}\n.heroButtons .green:focus-visible{outline:3px solid var(--pedi-highlight);outline-offset:4px}\n@media(prefers-reduced-motion:reduce){.miniFeatures .miniFeature,.miniFeatures .miniFeatureIcon svg,.heroButtons .green,.heroButtons .green:before,.heroButtons .green:after{animation:none!important;transition:none!important}\n.heroButtons .green{box-shadow:0 10px 28px color-mix(in srgb, var(--pedi-accent) 33.3%, transparent)}\n}\n/* Ícones alinhados à referência aprovada — somente acabamento, sem alterar a posição das seções. */\n#modulos .iconBox{\n  background:var(--pedi-bg-light);\n  color:var(--pedi-secondary);\n  box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--pedi-secondary) 10.2%, transparent),0 5px 12px color-mix(in srgb, var(--pedi-secondary) 7.8%, transparent);\n}\n.miniFeatures .miniFeatureIcon{\n  color:var(--pedi-secondary);\n  background:var(--pedi-bg-light);\n  box-shadow:0 0 0 1px color-mix(in srgb, var(--pedi-secondary) 14.9%, transparent),inset 0 0 14px color-mix(in srgb, var(--pedi-secondary) 11%, transparent);\n}\n.miniFeatures .miniFeatureIcon svg{\n  color:var(--pedi-secondary);\n}\n/* CTA principal ampliado: botões mais largos, com destaque visual e pulso de clique. */\n.heroButtons .button{\n  min-width:276px;\n  min-height:76px;\n  padding:20px 46px;\n  border-radius:999px;\n  font-size:22px;\n  letter-spacing:-.015em;\n}\n.heroButtons .green{\n  background:linear-gradient(135deg,var(--pedi-accent) 0%,var(--pedi-accent) 52%,var(--pedi-accent) 100%);\n  border-color:var(--pedi-highlight);\n  box-shadow:0 15px 36px color-mix(in srgb, var(--pedi-accent) 40%, transparent),0 0 0 0 color-mix(in srgb, var(--pedi-accent) 12.2%, transparent);\n  animation:heroCtaPulse 2.25s ease-in-out infinite;\n}\n.heroButtons .green:hover{\n  background:linear-gradient(135deg,var(--pedi-accent) 0%,var(--pedi-accent) 52%,var(--pedi-accent) 100%);\n  box-shadow:0 18px 42px color-mix(in srgb, var(--pedi-accent) 54.1%, transparent),0 0 0 6px color-mix(in srgb, var(--pedi-accent) 14.9%, transparent);\n  animation-play-state:paused;\n}\n@media(max-width:800px){.heroButtons .button{\n    min-width:0;\n    min-height:68px;\n    padding:17px 24px;\n    font-size:19px;\n  }\n}\n@media(max-width:520px){.heroButtons{gap:10px}\n.heroButtons .button{\n    min-width:0;\n    min-height:62px;\n    padding:15px 12px;\n    font-size:16px;\n  }\n}\n@media(prefers-reduced-motion:reduce){.heroButtons .green{\n    animation:none!important;\n    transform:none!important;\n  }\n}\n/* CTA secundário em vermelho-sangue vivo, mantendo tamanho e posição. */\n.heroButtons .outline{\n  background:linear-gradient(135deg,var(--pedi-secondary) 0%,var(--pedi-secondary) 52%,var(--pedi-secondary) 100%);\n  border-color:var(--pedi-highlight);\n  color:var(--pedi-surface);\n  box-shadow:0 12px 30px color-mix(in srgb, var(--pedi-secondary) 36.1%, transparent),0 0 0 0 color-mix(in srgb, var(--pedi-secondary) 0%, transparent);\n}\n.heroButtons .outline:hover{\n  background:linear-gradient(135deg,var(--pedi-secondary) 0%,var(--pedi-secondary) 52%,var(--pedi-secondary) 100%);\n  border-color:var(--pedi-highlight);\n  color:var(--pedi-surface);\n  box-shadow:0 16px 36px color-mix(in srgb, var(--pedi-secondary) 45.9%, transparent),0 0 0 4px color-mix(in srgb, var(--pedi-secondary) 14.1%, transparent);\n}\n/* Pulso do CTA vermelho: reforça a percepção de botão clicável. */\n.heroButtons .outline{\n  animation:heroSamplePulse 2.25s ease-in-out infinite;\n  will-change:transform,box-shadow;\n}\n.heroButtons .outline:hover{\n  animation-play-state:paused;\n}\n@media(prefers-reduced-motion:reduce){.heroButtons .outline{\n    animation:none!important;\n    transform:none!important;\n  }\n}\n/* Visual aprovado: coração translúcido e ECG vermelho vivo atrás do título. */\n.hero{\n  background:\n    radial-gradient(circle at 50% 38%,var(--pedi-bg-dark) 0%,var(--pedi-bg-dark) 42%,var(--pedi-bg-dark) 100%);\n}\n.hero .heroInner{\n  overflow:visible;\n}\n.hero .heroInner .heroHeart{\n  position:absolute;\n  z-index:0;\n  left:50%;\n  top:clamp(92px,10vw,168px);\n  width:min(82vw,760px);\n  height:auto;\n  transform:translateX(-50%);\n  pointer-events:none;\n  opacity:.28;\n  filter:drop-shadow(0 0 26px color-mix(in srgb, var(--pedi-accent) 33.3%, transparent));\n}\n.hero .heroInner .heroHeart path{\n  fill:none;\n  stroke:var(--pedi-secondary);\n  stroke-width:1.1;\n  vector-effect:non-scaling-stroke;\n  stroke-linecap:round;\n  stroke-linejoin:round;\n}\n.hero .heroEcg{\n  top:clamp(166px,17vw,260px);\n  opacity:.86;\n}\n.hero .heroEcgBase{\n  stroke:var(--pedi-highlight);\n  stroke-width:2.6;\n  opacity:.2;\n}\n.hero .heroEcgPulse{\n  stroke:url(#heroEcgGradient);\n  stroke-width:4.2;\n  opacity:1;\n  filter:url(#heroEcgGlow);\n}\n.hero .heroInner h1{\n  text-shadow:0 10px 24px color-mix(in srgb, var(--pedi-bg-dark) 40%, transparent);\n}\n.hero .heroInner h1 em{\n  color:var(--pedi-highlight);\n  text-shadow:0 0 22px color-mix(in srgb, var(--pedi-highlight) 20%, transparent);\n}\n@media(max-width:800px){.hero .heroInner .heroHeart{\n    top:clamp(74px,14vw,120px);\n    width:min(94vw,640px);\n    opacity:.23;\n  }\n.hero .heroEcg{\n    top:clamp(118px,20vw,175px);\n    opacity:.72;\n  }\n.hero .heroEcgPulse{\n    stroke-width:3.4;\n  }\n}\n@media(max-width:520px){.hero .heroInner .heroHeart{\n    top:58px;\n    width:112vw;\n    opacity:.2;\n  }\n.hero .heroEcg{\n    top:112px;\n    width:150vw;\n    opacity:.62;\n  }\n.hero .heroEcgPulse{\n    stroke-width:3;\n  }\n}\n.hero .heroVisual{\n  width:min(100%,1250px);\n  height:auto;\n  min-height:0;\n  display:flex;\n  justify-content:center;\n  align-items:center;\n  overflow:visible;\n}\n.hero .heroReference{\n  width:100%;\n  max-width:100%;\n  height:auto;\n  margin:0;\n  aspect-ratio:1451 / 1084;\n  object-fit:contain;\n  object-position:center;\n  display:block;\n  transition:none!important;\n}\n@media(max-width:700px){.hero .heroReference{\n    width:100%;\n    max-width:100%;\n    margin:0;\n  }\n}\n/* Imagem principal maior, com o conjunto centralizado e sem ultrapassar a viewport. */\n.hero .heroVisual{\n  width:min(calc(100vw - 32px), 1451px);\n  max-width:none;\n  height:auto;\n  min-height:0;\n  margin:28px 0 18px;\n  align-self:center;\n  display:flex;\n  justify-content:center;\n  align-items:center;\n  overflow:visible;\n  box-sizing:border-box;\n}\n.hero .heroReference{\n  width:100%;\n  max-width:100%;\n  height:auto;\n  margin:0;\n  aspect-ratio:1451 / 1084;\n  object-fit:contain;\n  object-position:center center;\n  display:block;\n}\n@media(max-width:600px){.hero .heroVisual{display:block;width:min(100%,calc(100vw - 32px));max-width:calc(100vw - 32px);min-width:0;height:auto;min-height:0;margin:24px auto 18px;overflow:visible}.hero .heroReference{position:static;left:auto;display:block;width:100%;max-width:100%;min-width:0;height:auto;margin:0 auto;aspect-ratio:auto;object-fit:contain;object-position:center;transform:none;animation:none;-webkit-mask-image:none;mask-image:none}}\n\n\n/* PEDI360 palette: colors only. Keep the existing layout, copy, and motion. */\n.site{color:var(--pedi-text-primary);background:var(--pedi-surface)}\n.site .hero,.site .trustbar{\n  background:linear-gradient(135deg,var(--pedi-bg-dark) 0%,var(--pedi-primary) 50%,var(--pedi-secondary) 100%);\n  color:var(--pedi-text-on-dark)\n}\n.site .section.pale{background:linear-gradient(180deg,var(--pedi-surface) 0%,var(--pedi-bg-light) 100%)}\n.site .darkSection{\n  background:linear-gradient(135deg,var(--pedi-bg-dark) 0%,var(--pedi-primary) 50%,var(--pedi-secondary) 100%);\n  color:var(--pedi-text-on-dark)\n}\n.site footer{background:var(--pedi-bg-dark);color:var(--pedi-text-on-dark)}\n.site .hero h1 em,.site .hero .heroPill,.site .hero .heroPill svg,\n.site .hero .heroEcgBase,.site .hero .heroEcgBeat,.site .hero .brand svg{\n  color:var(--pedi-highlight);stroke:var(--pedi-highlight)\n}\n.site .hero .heroPill{border-color:var(--pedi-accent);background:color-mix(in srgb,var(--pedi-accent) 10%,transparent)}\n.site .hero .heroCopy>p,.site .hero .miniFeatures span,\n.site .darkSection .heading p,.site .darkSection .formats,\n.site .darkSection .module p,.site .darkSection .bonus p,\n.site .darkSection .steps p,.site footer p{color:var(--pedi-text-muted-on-dark)}\n.site .eyebrow{color:var(--pedi-secondary)}\n.site .darkSection .eyebrow{color:var(--pedi-highlight)}\n.site .heading h2,.site .module h3,.site .bonus h3,\n.site .audience h3,.site .faq summary,.site .plan h3{color:var(--pedi-primary)}\n.site .heading p,.site .module p,.site .bonus p,\n.site .audience li,.site .faq p,.site .scopeNote{color:var(--pedi-text-secondary)}\n.site .iconBox,.site .module .iconBox svg,.site .formats svg,\n.site .steps span,.site .audience article>svg{color:var(--pedi-secondary)}\n.site .darkSection .module,.site .darkSection .bonus,\n.site .darkSection .steps>div,.site .darkSection .audience article,\n.site .darkSection .faq details{\n  background:var(--pedi-surface-dark);\n  border-color:color-mix(in srgb,var(--pedi-accent) 36%,transparent);\n  color:var(--pedi-text-on-dark)\n}\n.site .darkSection .heading h2,\n.site .darkSection .module h3,.site .darkSection .bonus h3,\n.site .darkSection .steps h3,.site .darkSection .audience h3,\n.site .darkSection .faq summary{color:var(--pedi-text-on-dark)}\n.site .darkSection .module .iconBox,.site .darkSection .module .iconBox svg,\n.site .darkSection .steps span,.site .darkSection .formats svg{color:var(--pedi-highlight)}\n.site .module,.site .bonus,.site .audience article,\n.site .faq details,.site .plan:not(.featured){\n  background:var(--pedi-surface);\n  border-color:var(--pedi-border-light)\n}\n.site .plan.featured{\n  background:var(--pedi-primary);\n  border-color:var(--pedi-accent);\n  color:var(--pedi-text-muted-on-dark)\n}\n.site .plan.featured h3,.site .plan.featured .planLabel,\n.site .plan.featured li,.site .plan.featured .checkoutNote{color:var(--pedi-text-on-dark)}\n.site .plan.featured .price{color:var(--pedi-highlight)}\n.site .plan.featured .popular{\n  background:linear-gradient(90deg,var(--pedi-accent) 0%,var(--pedi-highlight) 100%);\n  color:var(--pedi-bg-dark)\n}\n.site .plan:not(.featured) .price{color:var(--pedi-primary)}\n.site .plan:not(.featured) .button.green{\n  background:var(--pedi-secondary);\n  color:var(--pedi-text-on-dark);\n  border-color:var(--pedi-secondary);\n  box-shadow:0 10px 25px color-mix(in srgb,var(--pedi-secondary) 25%,transparent)\n}\n.site .plan:not(.featured) .button.green:hover{background:var(--pedi-primary);border-color:var(--pedi-primary)}\n.site .button.green,.site .heroButtons .green,.site .plan.featured .button.green{\n  background:linear-gradient(90deg,var(--pedi-accent) 0%,var(--pedi-highlight) 100%);\n  color:var(--pedi-bg-dark);\n  border-color:var(--pedi-highlight);\n  box-shadow:0 10px 26px color-mix(in srgb,var(--pedi-accent) 25%,transparent);\n  font-weight:800\n}\n.site .button.green:hover,.site .heroButtons .green:hover,\n.site .plan.featured .button.green:hover{\n  background:var(--pedi-highlight);\n  color:var(--pedi-bg-dark);\n  border-color:var(--pedi-highlight);\n  box-shadow:0 14px 30px color-mix(in srgb,var(--pedi-accent) 30%,transparent)\n}\n.site .heroButtons .outline{\n  background:transparent;\n  border-color:var(--pedi-highlight);\n  color:var(--pedi-text-on-dark);\n  box-shadow:none\n}\n.site .heroButtons .outline:hover{background:color-mix(in srgb,var(--pedi-accent) 16%,transparent);color:var(--pedi-text-on-dark)}\n.site .button:focus-visible,.site a:focus-visible,.site summary:focus-visible{\n  outline:3px solid var(--pedi-primary);outline-offset:4px\n}\n.site :is(.hero,.trustbar,.darkSection,.midCta,.plan.featured,footer) :is(.button,a,summary):focus-visible{\n  outline-color:var(--pedi-highlight)\n}\n.site .button:disabled,.site .button[disabled]{\n  background:var(--pedi-text-secondary);\n  border-color:var(--pedi-text-secondary);\n  color:var(--pedi-text-on-dark);\n  box-shadow:none;\n  cursor:not-allowed\n}\n.site .faq summary svg{color:var(--pedi-secondary)}\n.site .darkSection .faq summary svg{color:var(--pedi-highlight)}\n.site .faq details[open]{border-color:var(--pedi-accent)}\n.site a:not(.button):hover{color:var(--pedi-secondary)}\n\n.site .hero .heroHeart path{stroke:var(--pedi-highlight)}\n.site .trustbar svg,.site .hero .miniFeatureIcon svg{color:var(--pedi-highlight);stroke:var(--pedi-highlight)}\n.site .hero .miniFeatureIcon{\n  background:color-mix(in srgb,var(--pedi-accent) 18%,transparent);\n  border-color:color-mix(in srgb,var(--pedi-accent) 38%,transparent)\n}\n.site .darkSection a:not(.button):hover,.site footer a:not(.button):hover{color:var(--pedi-highlight)}\n\n.site .feedback-conversations{\n  background:linear-gradient(180deg,var(--pedi-surface) 0%,var(--pedi-bg-light) 100%);\n  color:var(--pedi-text-primary)\n}\n.site .fb-eyebrow{color:var(--pedi-secondary)}\n.site .fb-heading h2{color:var(--pedi-primary)}\n.site .fb-heading p{color:var(--pedi-text-secondary)}\n.site .fb-card{border-color:var(--pedi-border-light)}\n";


