import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Tourisme au Maroc : 39,1 millions de nuitées à fin octobre 2026 | SiyahaMag",
  description: "Le tourisme marocain affiche une hausse de 7% avec 39,1 millions de nuitées à fin octobre 2026. Rabat et Ouarzazate en tête des progressions.",
  keywords: ["tourisme maroc","nuitées 2026","hôtellerie marocaine","Rabat","Ouarzazate","ONMT"],
  alternates: { canonical: "/news/2026-12-21-tourisme-plus-de-391-millions-de-nuitees-a-fin-octobre-2026-en-hausse-de-7" },
  openGraph: {
    title: "Tourisme au Maroc : 39,1 millions de nuitées à fin octobre 2026",
    description: "Le tourisme marocain affiche une hausse de 7% avec 39,1 millions de nuitées à fin octobre 2026. Rabat et Ouarzazate en tête des progressions.",
    type: "article",
    publishedTime: "2026-12-21T13:30:20.000Z",
  },
}

const ARTICLE = {
  "title": "Tourisme au Maroc : 39,1 millions de nuitées à fin octobre 2026",
  "metaDescription": "Le tourisme marocain affiche une hausse de 7% avec 39,1 millions de nuitées à fin octobre 2026. Rabat et Ouarzazate en tête des progressions.",
  "intro": "Le secteur touristique marocain poursuit sa dynamique positive en cette année 2026, porté par des performances remarquables dans les établissements d'hébergement classés. À fin octobre, le pays franchit un cap important avec plus de 39,1 millions de nuitées enregistrées, confirmant l'attractivité croissante de la destination.",
  "sections": [
    {
      "heading": "Une croissance continue portée par l'attractivité du Royaume",
      "paragraphs": [
        "Les dix premiers mois de l'année 2026 confirment la bonne santé de l'industrie touristique marocaine, affichant une progression de 7% des nuitées par rapport à la même période de l'année précédente. Cette performance témoigne de la pertinence des stratégies de promotion menées par l'Office National Marocain du Tourisme (ONMT) et les professionnels du secteur.",
        "Les établissements d'hébergement touristique classés (EHTC) à travers le pays continuent de drainer un flux important de voyageurs, tant nationaux qu'internationaux, renforçant la position du Maroc comme l'une des destinations phares du pourtour méditerranéen et du continent africain."
      ]
    },
    {
      "heading": "Rabat et Ouarzazate : les champions de la croissance",
      "paragraphs": [
        "Si les destinations traditionnelles comme Marrakech et Agadir conservent des volumes impressionnants, cette période de dix mois est particulièrement marquée par les performances exceptionnelles de Rabat et Ouarzazate. Ces deux villes affichent les plus fortes progressions en termes de fréquentation et de nuitées.",
        "La capitale administrative séduit de plus en plus pour son tourisme culturel, d'affaires et ses grands événements, tandis que la porte du désert attire les amateurs de grands espaces, de tournages cinématographiques et de tourisme authentique, diversifiant ainsi l'offre touristique nationale."
      ]
    },
    {
      "heading": "Perspectives et impact sur l'emploi et l'investissement hôtelier",
      "paragraphs": [
        "Cette hausse continue des nuitées a un impact direct et bénéfique sur l'économie nationale, notamment en matière de création d'emplois dans l'hôtellerie, la restauration et les services associés. Les professionnels du secteur constatent une amélioration significative des taux d'occupation.",
        "À l'approche des grands rendez-vous mondiaux, comme la Coupe du Monde 2030 coorganisée avec l'Espagne et le Portugal, les investissements dans les infrastructures hôtelières et les transports s'accélèrent. Le Maroc se prépare activement à offrir des capacités d'accueil modernisées et conformes aux standards internationaux."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quel est le nombre total de nuitées enregistrées à fin octobre 2026 ?",
      "answer": "À fin octobre 2026, les établissements d'hébergement touristique classés au Maroc ont enregistré plus de 39,1 millions de nuitées."
    },
    {
      "question": "Quelles sont les villes qui affichent les plus fortes progressions ?",
      "answer": "Rabat et Ouarzazate se distinguent en enregistrant les plus fortes progressions en termes de croissance des nuitées sur cette période."
    },
    {
      "question": "Quelle est la tendance globale du secteur touristique marocain en 2026 ?",
      "answer": "Le secteur affiche une tendance nettement haussière, avec une augmentation de 7% des nuitées par rapport à l'année précédente, portée par une forte demande et des investissements soutenus."
    }
  ],
  "tags": [
    "tourisme maroc",
    "nuitées 2026",
    "hôtellerie marocaine",
    "Rabat",
    "Ouarzazate",
    "ONMT"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/instant-t/2026/12/21/tourisme-plus-de-391-millions-de-nuitees-a-fin-octobre-2026-en-hausse-de-7_2023919/",
  "dateIso": "2026-12-21T13:30:20.000Z",
  "dateFr": "21 décembre 2026"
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-21-tourisme-plus-de-391-millions-de-nuitees-a-fin-octobre-2026-en-hausse-de-7" },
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
