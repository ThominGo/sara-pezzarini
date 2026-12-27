import { site } from '../utils/site';
import { ds } from '../utils/preview';
import { Fragment } from 'react';
import { t, img, srcset, content } from '../utils/content';
import { urlFor } from '../utils/sanity';
import { nbsp } from '../utils/typo';
import Nav from './components/Nav';
import Footer from './components/Footer';
import PushContact from './components/PushContact';

// Page Parcours (Figma 414:6939). Classes copiées de Figma.
const FV = { fontVariationSettings: '"opsz" 14, "wdth" 100' };
const black70 = 'text-[color:var(--black-70\\%,rgba(9,15,12,0.7))]';

type Experience = { key?: string; year: string; image: string; photo?: any; title: string; text: string };

// Expériences par défaut (textes et photos de la maquette), utilisées tant que la liste
// « Expériences » n'existe pas dans Sanity.
const defaultTimeline = (): Experience[] => [
  { year: t("pageParcours", "annee_1", "2019"), image: '/images/2dcedd3025.webp', title: t("pageParcours", "experiences_1_titre", "Stages en SAMSAH et en cabinet libéral"), text: t("pageParcours", "experiences_1_texte", "Au SAMSAH TC 40 et dans un cabinet libéral à Dax : accompagnement à domicile de personnes cérébrolésées et rééducation d’enfants en situation de handicap.") },
  { year: t("pageParcours", "annee_2", "2020"), image: '/images/f858df2fd5.webp', title: t("pageParcours", "experiences_2_titre", "Service de psychiatrie du GHNE"), text: t("pageParcours", "experiences_2_texte", "Ateliers thérapeutiques individuels et collectifs (cuisine, courses, jardinage, jeux, arts créatifs) pour soutenir l’autonomie et le rétablissement des patients.") },
  { year: t("pageParcours", "annee_3", "2023"), image: '/images/0bed7bf1e7.webp', title: t("pageParcours", "experiences_3_titre", "SAMSAH Altitude TSA, Fondation des Amis de l’Atelier"), text: t("pageParcours", "experiences_3_texte", "Accompagnement des personnes autistes dans leur projet de vie : stratégies et outils adaptés à leur fonctionnement, en lien avec les acteurs du territoire.") },
  { year: t("pageParcours", "annee_4", "2026"), image: '/images/fondation-mallet.webp', title: t("pageParcours", "experiences_5_titre", "Fondation Mallet"), text: t("pageParcours", "experiences_5_texte", "Ergothérapeute en CDD de 6 mois, depuis novembre 2026.") },
  { year: t("pageParcours", "vertical_card_3", "2027"), image: '/images/sara-portrait.webp', title: t("pageParcours", "experiences_4_titre", "En libéral, à partir de mai 2027"), text: t("pageParcours", "experiences_4_texte", "Des accompagnements encore plus personnalisés, pour les personnes comme pour les organisations, autour de Mézy-sur-Seine.") },
];

// Liste « Expériences » de Sanity : Sara en ajoute, retire et réordonne autant qu'elle veut.
const str = (v: unknown) => (typeof v === 'string' ? nbsp(v.trim()) : '');
function timeline(): Experience[] {
  const list = content.pageParcours?.experiences;
  if (!Array.isArray(list) || !list.length) return defaultTimeline();
  return list.map((e: any) => ({
    key: e._key,
    year: str(e.annee),
    photo: e.photo?.asset ? e.photo : undefined,
    image: e.photo?.asset ? urlFor(e.photo).width(1000).auto('format').url() : (str(e.imageParDefaut) || '/assets/placeholder.svg'),
    title: str(e.titre),
    text: str(e.texte),
  }));
}

function Item({ t, row = false }: { t: Experience; row?: boolean }) {
  const path = (f: string) => (t.key ? ds("pageParcours", `experiences[_key=="${t.key}"].${f}`) : undefined);
  return (
    <div className={row ? 'content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-w-px relative' : 'content-stretch flex flex-col gap-[16px] items-start justify-center relative shrink-0 w-full'}>
      {t.year && <Year y={t.year} top={0} sanity={path('annee')} />}
      <div className="flex items-center justify-center relative shrink-0 w-full">
        {/* mobile : la date passe en étiquette sur la photo */}
        {t.year && <p className="xp-year md:hidden">{t.year}</p>}
        <div className="flex-none w-full">
          <div className="aspect-[459/459] relative rounded-[8px] size-full" data-name="image 13">
            <img loading="lazy" decoding="async" alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" data-sanity={path('photo')} src={t.image} srcSet={t.photo ? undefined : srcset(t.image)} sizes="(max-width: 767px) 100vw, 459px" />
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-col font-normal gap-[4px] items-start relative shrink-0 w-full">
        <p className="font-['Bricolage_Grotesque:Regular'] leading-[1.2] relative shrink-0 text-[24px] text-[color:var(--black,#090f0c)] text-balance w-full" style={FV} data-sanity={path('titre')}>{t.title}</p>
        <p className={`font-['Lexend:Regular'] leading-[1.3] relative shrink-0 text-[18px] ${black70} text-pretty w-full whitespace-pre-line`} data-sanity={path('texte')}>{t.text}</p>
      </div>
    </div>
  );
}

const Year = ({ y, top, sanity }: { y: string; top: number; sanity?: string }) => (
  <p className="max-md:hidden -translate-x-full [word-break:break-word] absolute font-['Bricolage_Grotesque:Regular'] font-normal leading-[1.2] left-[-24px] text-[24px] text-[color:var(--black,#090f0c)] text-balance text-right w-[226px]" style={{ ...FV, top }} data-sanity={sanity}>{y}</p>
);
const Sep = () => <div className="bg-[rgba(0,0,0,0.1)] h-px relative shrink-0 w-full" />;

export default function Parcours() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-name="Parcours">
      {/* hero */}
      <div className="bg-[var(--grey,#f2f2f2)] content-stretch flex flex-col h-screen-fig items-start overflow-clip relative shrink-0 w-[1512px]" data-name="hero" data-hero>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px p-[8px] relative w-full">
          <div className="flex flex-[1_0_0] items-center justify-center min-h-px relative w-full">
            <div className="flex-none rotate-180 size-full">
              <div className="relative rounded-[8px] size-full" data-name="image 10">
                <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[8px]">
                  <img alt="" fetchPriority="high" className="gshape absolute inset-0 max-w-none size-full" src="/gradients/shape-parcours.webp" />
                  <div className="absolute inset-0 mix-blend-color rounded-[8px]" style={{ backgroundImage: 'linear-gradient(129.8873323028124deg, rgb(224, 106, 134) 0%, rgb(194, 68, 122) 83.333%)' }} />
                  <div className="absolute bg-[rgba(255,154,77,0.45)] inset-0 mix-blend-soft-light rounded-[8px]" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-[48px] content-stretch flex flex-col items-start left-[41px]">
            <div className="content-stretch flex flex-col gap-[16px] items-start justify-end relative shrink-0 w-[794px]">
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                <div className="bg-[var(--white,white)] content-stretch flex items-center justify-center p-[8px] relative rounded-[4px] shrink-0">
                  <p className="[word-break:break-word] font-['Lexend:Regular'] font-normal leading-[1.1] relative shrink-0 text-[16px] text-[color:var(--black,#090f0c)] text-balance whitespace-nowrap" data-sanity={ds("pageParcours", "hero_1")}>{t("pageParcours", "hero_1", "Mon parcours")}</p>
                </div>
                <p className="[word-break:break-word] font-['Bricolage_Grotesque:Regular'] font-normal leading-none min-w-full relative shrink-0 text-[80px] text-[color:var(--white,white)] text-balance w-[min-content]" style={FV} data-sanity={ds("pageParcours", "hero_2")}>{t("pageParcours", "hero_2", "Du soin à l’accompagnement au quotidien")}</p>
              </div>
              <div className="content-stretch flex items-start pl-[120px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start justify-center min-w-px relative">
                  <p className="[word-break:break-word] font-['Lexend:Regular'] font-normal leading-[1.3] relative shrink-0 text-[18px] text-[rgba(255,255,255,0.7)] text-pretty w-[458px]" data-sanity={ds("pageParcours", "hero_3")}>{t("pageParcours", "hero_3", "Ergothérapeute, je place l’inclusion au cœur de ma pratique, au-delà du soin. J’accompagne les personnes et les organisations, notamment autour du TSA et du handicap psychique.")}</p>
                  <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0" data-name="Actions principales">
                    {site.settings.calendly && (
                    <a href={site.settings.calendly} className="bg-[var(--black,#090f0c)] border border-[#3a3f3d] border-solid content-stretch flex h-[40px] items-center justify-center overflow-clip px-[24px] relative rounded-[4px] shrink-0" data-name="Cta">
                      <p className="[word-break:break-word] font-['Lexend:Regular'] font-normal leading-[1.3] relative shrink-0 text-[18px] text-[color:var(--grey,#f2f2f2)] text-pretty whitespace-nowrap">Réserver un appel</p>
                    </a>
                    )}
                    <a href="/contact" className="bg-[var(--white,white)] border border-[#c2c2c2] border-solid content-stretch flex h-[40px] items-center justify-center overflow-clip px-[24px] relative rounded-[4px] shrink-0" data-name="Cta">
                      <p className="[word-break:break-word] font-['Lexend:Regular'] font-normal leading-[1.3] relative shrink-0 text-[18px] text-[color:var(--black,#090f0c)] text-pretty whitespace-nowrap" >Me contacter</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-[40px] flex h-[331px] items-center justify-center right-[40px] w-[248px]">
            <div className="flex-none">
              <div className="h-[331px] relative rounded-[8px] w-[248px]" data-name="image 13">
                <img alt="Sara Pezzarini au travail" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" data-sanity={ds("pageParcours", "hero_image_1")} src={img("pageParcours", "hero_image_1", "/images/3e60ebbcd7.webp")} srcSet={srcset(img("pageParcours", "hero_image_1", "/images/3e60ebbcd7.webp"))} sizes="(max-width: 767px) 57vw, 22vw" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* vertical-card : expériences */}
      <div className="bg-[var(--grey,#f2f2f2)] content-stretch flex flex-col gap-[8px] items-center justify-center overflow-clip py-[120px] relative shrink-0 w-[1512px]" data-name="vertical-card">
        <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-[942px]">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Bricolage_Grotesque:Regular'] font-normal leading-none min-w-px relative text-[40px] text-[transparent] text-balance" style={FV}>Trois façons de travailler ensemble</p>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[40px] items-start justify-center min-w-px relative">
            {timeline().map((xp, i) => (
              <Fragment key={xp.key ?? i}>
                {i > 0 && <Sep />}
                <Item t={xp} />
              </Fragment>
            ))}
          </div>
          <div className="absolute bottom-0 left-[-123px] pointer-events-none top-[-400px]">
            <div className="content-stretch flex items-center justify-center pb-[112px] pointer-events-auto pt-[400px] sticky top-0 w-[561px]">
              <div className="[word-break:break-word] flex-[1_0_0] font-['Bricolage_Grotesque:Regular'] font-normal leading-[0] min-w-px relative text-[40px] text-[color:var(--black,#090f0c)]" style={FV}>
                <p className="leading-none mb-0 text-balance" data-sanity={ds("pageParcours", "vertical_card_1")}>{t("pageParcours", "vertical_card_1", "Expériences")}</p>
                <p className="leading-none text-balance" data-sanity={ds("pageParcours", "vertical_card_2")}>{t("pageParcours", "vertical_card_2", "professionnelles")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* text : formation et mémoire */}
      <div className="bg-[var(--grey,#f2f2f2)] content-stretch flex flex-col items-center justify-center overflow-clip py-[140px] relative shrink-0 w-[1512px]" data-name="text">
        <div className="content-stretch flex flex-col gap-[24px] items-start justify-center relative shrink-0 w-[1190px]">
          <p className="[word-break:break-word] font-['Bricolage_Grotesque:Regular'] font-normal leading-none relative shrink-0 text-[40px] text-[color:var(--black,#090f0c)] text-balance w-[673px]" style={FV} data-sanity={ds("pageParcours", "text_1")}>{t("pageParcours", "text_1", "Formation et mémoire")}</p>
          <div className="content-stretch flex flex-col items-end justify-center pr-[122px] relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0">
              <p className={`[word-break:break-word] font-['Lexend:Regular'] font-normal leading-[1.3] relative shrink-0 text-[18px] ${black70} text-pretty w-[461px]`} data-sanity={ds("pageParcours", "text_2")}>{t("pageParcours", "text_2", "Diplômée d’État en 2020, j’ai consacré mon mémoire à l’impact de l’équilibre occupationnel sur les rechutes au sein d’une famille touchée par une dépendance. Il a été distingué lors d’un concours national de mémoires.")}</p>
              {/* bouton « Télécharger mon mémoire » retiré : le mémoire ne se télécharge pas (décision du 8 nov.) */}
            </div>
          </div>
        </div>
      </div>

      <PushContact />
      <Footer />
      <Nav />
    </div>
  );
}
