import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Stratégie ONMT 2027 : Miser sur l'expérience touristique au Maroc | SiyahaMag",
  description: "Découvrez la nouvelle stratégie 2027 de l'ONMT pour le tourisme au Maroc. Focus sur l'expérience voyageur, la connectivité et les grands chantiers.",
  keywords: ["ONMT","Tourisme Maroc","Stratégie 2027","Voyage","Investissement touristique","Hôtellerie"],
  alternates: { canonical: "/news/2026-12-18-lonmt-place-les-experiences-touristiques-au-cur-de-sa-strategie-2027" },
  openGraph: {
    title: "Stratégie ONMT 2027 : Miser sur l'expérience touristique au Maroc",
    description: "Découvrez la nouvelle stratégie 2027 de l'ONMT pour le tourisme au Maroc. Focus sur l'expérience voyageur, la connectivité et les grands chantiers.",
    type: "article",
    publishedTime: "2026-12-18T09:22:30.000Z",
  },
}

const ARTICLE = {
  "title": "Stratégie ONMT 2027 : Miser sur l'expérience touristique au Maroc",
  "metaDescription": "Découvrez la nouvelle stratégie 2027 de l'ONMT pour le tourisme au Maroc. Focus sur l'expérience voyageur, la connectivité et les grands chantiers.",
  "intro": "L'Office National Marocain du Tourisme (ONMT) vient d'acter un tournant majeur pour le secteur lors de son dernier Conseil d'administration. En s'appuyant sur des indicateurs au vert, l'Office place désormais les expériences touristiques authentiques au cœur de sa feuille de route à l'horizon 2027.",
  "sections": [
    {
      "heading": "Une dynamique record pour le tourisme marocain",
      "paragraphs": [
        "Le secteur du tourisme au Maroc confirme sa résilience et son attractivité exceptionnelle sur la scène internationale. Porté par une vision royale clairvoyante et les efforts conjugués des professionnels de l'hôtellerie, de la restauration et des agences de voyage, le pays enchaîne les performances record en termes d'arrivées de touristes et de nuitées dans les différentes régions du Royaume.",
        "Ces résultats probants permettent aujourd'hui à l'ONMT de ne plus seulement viser des objectifs quantitatifs, mais de structurer une croissance qualitative. Les investissements dans l'infrastructure hôtelière et la formation professionnelle des jeunes talents marocains se trouvent ainsi renforcés pour répondre aux exigences d'une clientèle mondiale de plus en plus en quête de sens."
      ]
    },
    {
      "heading": "L'expérience touristique comme pilier de la feuille de route 2027",
      "paragraphs": [
        "La nouvelle orientation stratégique de la promotion touristique marocaine repose sur la valorisation des expériences vécues. Qu'il s'agisse de tourisme balnéaire, d'immersion culturelle dans les médinas impériales, d'aventures dans le Grand Sud ou de tourisme d'affaires, l'objectif est de proposer des séjours uniques et mémorables.",
        "Cette approche qualitative implique une étroite collaboration avec les acteurs locaux et les institutionnels pour diversifier l'offre. Le Maroc ne se positionne plus seulement comme une destination de séjour, mais comme un territoire d'expériences multiples où chaque visiteur peut vivre des moments authentiques, ancrés dans la culture et l'hospitalité légendaire du pays."
      ]
    },
    {
      "heading": "Connectivité aérienne et partenariats mondiaux au service de la croissance",
      "paragraphs": [
        "Pour soutenir cette ambition stratégique, l'ONMT continue de miser sur le développement de la connectivité aérienne. Des liaisons renforcées avec les principaux marchés émetteurs européens, mais aussi africains, du Moyen-Orient et d'Amérique du Nord, sont essentielles pour garantir l'accessibilité de toutes les régions touristiques du Royaume.",
        "Parallèlement, les campagnes de promotion ciblées et les partenariats noués avec les plus grands tour-operators et plateformes de voyage mondiales permettent d'amplifier la visibilité de la destination. Ces efforts conjoints préparent idéalement le terrain pour les rendez-vous planétaires à venir, notamment la Coupe du Monde 2030."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quel est l'objectif principal de la stratégie ONMT 2027 ?",
      "answer": "La stratégie 2027 vise à placer les expériences touristiques au cœur de la promotion de la destination Maroc, en privilégiant la qualité, la diversification des offres et l'authenticité des séjours pour répondre aux attentes des voyageurs."
    },
    {
      "question": "Quel rôle joue la connectivité aérienne dans cette nouvelle feuille de route ?",
      "answer": "La connectivité aérienne est un levier fondamental. Elle permet de relier plus facilement les principaux marchés émetteurs aux différentes régions touristiques du Maroc, facilitant ainsi l'accès aux voyageurs internationaux."
    }
  ],
  "tags": [
    "ONMT",
    "Tourisme Maroc",
    "Stratégie 2027",
    "Voyage",
    "Investissement touristique",
    "Hôtellerie"
  ],
  "source": "Hespress Fr",
  "sourceUrl": "https://fr.hespress.com/500915-lonmt-place-les-experiences-touristiques-au-coeur-de-sa-strategie-2027.html",
  "dateIso": "2026-12-18T09:22:30.000Z",
  "dateFr": "18 décembre 2026"
}

const newsLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: ARTICLE.title,
  description: ARTICLE.metaDescription,
  datePublished: ARTICLE.dateIso,
  dateModified: ARTICLE.dateIso,
  keywords: ARTICLE.tags.join(", "),
  author: { "@type": "Organization", name: "SiyahaMag" },
  publisher: { "@type": "Organization", name: "SiyahaMag", url: "https://siyahamag.ma" },
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-18-lonmt-place-les-experiences-touristiques-au-cur-de-sa-strategie-2027" },
}

const faqLd = ARTICLE.faq.length
  ? {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: ARTICLE.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    }
  : null

export default function NewsArticlePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <JsonLd data={newsLd} />
      {faqLd && <JsonLd data={faqLd} />}
      <Breadcrumbs segments={[{ label: "Actualités", href: "/actualites" }, { label: ARTICLE.title }]} />

      <article className="mt-6 space-y-6">
        <header className="space-y-4">
          <Badge className="bg-ocean-50 text-ocean border-0">Actualité tourisme</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">
            {ARTICLE.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {ARTICLE.dateFr}
            </span>
          </div>
        </header>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-muted-foreground leading-relaxed">{ARTICLE.intro}</p>
          {ARTICLE.sections.map((section, i) => (
            <section key={i} className="mt-8">
              <h2 className="text-2xl font-bold text-foreground mb-3">{section.heading}</h2>
              {section.paragraphs.map((p, j) => (
                <p key={j} className="text-foreground/90 leading-relaxed mb-4">{p}</p>
              ))}
            </section>
          ))}
        </div>

        {ARTICLE.faq.length > 0 && (
          <section className="border-t border-border pt-6 mt-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Questions fréquentes</h2>
            <div className="space-y-4">
              {ARTICLE.faq.map((f, i) => (
                <details key={i} className="rounded-lg border border-border p-4">
                  <summary className="font-semibold cursor-pointer text-foreground">{f.question}</summary>
                  <p className="mt-2 text-muted-foreground leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        <section className="border-t border-border pt-6 mt-8">
          <h2 className="text-xl font-bold text-foreground mb-3">À découvrir aussi sur SiyahaMag</h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            <li><Link href="/emplois" className="text-ocean hover:underline">Offres d&apos;emploi tourisme &amp; hôtellerie au Maroc</Link></li>
            <li><Link href="/investissement" className="text-ocean hover:underline">Opportunités d&apos;investissement touristique</Link></li>
            <li><Link href="/statistiques" className="text-ocean hover:underline">Statistiques du tourisme marocain</Link></li>
            <li><Link href="/guide/emploi-tourisme-maroc" className="text-ocean hover:underline">Guide : emploi dans le tourisme au Maroc</Link></li>
          </ul>
        </section>

        {ARTICLE.sourceUrl && (
          <div className="border-t border-border pt-6 text-sm text-muted-foreground">
            D&apos;après une actualité de{" "}
            <a href={ARTICLE.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">
              {ARTICLE.source}
            </a>
            .
          </div>
        )}

        <div className="border-t border-border pt-6 mt-4">
          <Link href="/actualites" className="inline-flex items-center gap-2 text-muted-foreground hover:text-ocean">
            <ArrowLeft className="h-4 w-4" />
            Retour aux actualités
          </Link>
        </div>
      </article>
    </div>
  )
}
