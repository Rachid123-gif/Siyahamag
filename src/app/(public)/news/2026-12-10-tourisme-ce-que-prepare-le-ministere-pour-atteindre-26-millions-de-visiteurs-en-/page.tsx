import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Tourisme au Maroc : la stratégie pour atteindre 26 millions de touristes | SiyahaMag",
  description: "Découvrez les ambitions du Maroc pour le tourisme à l'horizon 2030 et la feuille de route présentée à Fès pour atteindre 26 millions de visiteurs.",
  keywords: ["tourisme Maroc","feuille de route 2030","Jalal Charaf","investissement hôtelier","Fès","SiyahaMag"],
  alternates: { canonical: "/news/2026-12-10-tourisme-ce-que-prepare-le-ministere-pour-atteindre-26-millions-de-visiteurs-en-" },
  openGraph: {
    title: "Tourisme au Maroc : la stratégie pour atteindre 26 millions de touristes",
    description: "Découvrez les ambitions du Maroc pour le tourisme à l'horizon 2030 et la feuille de route présentée à Fès pour atteindre 26 millions de visiteurs.",
    type: "article",
    publishedTime: "2026-12-10T10:25:29.000Z",
  },
}

const ARTICLE = {
  "title": "Tourisme au Maroc : la stratégie pour atteindre 26 millions de touristes",
  "metaDescription": "Découvrez les ambitions du Maroc pour le tourisme à l'horizon 2030 et la feuille de route présentée à Fès pour atteindre 26 millions de visiteurs.",
  "intro": "Le Maroc confirme son statut de destination incontournable sur la scène touristique internationale avec des ambitions revues à la hausse pour la décennie en cours. Lors d'une rencontre majeure à Fès, les grandes lignes de la future feuille de route sectorielle ont été dévoilées pour capter 26 millions de voyageurs d'ici 2030.",
  "sections": [
    {
      "heading": "Une dynamique exceptionnelle pour le tourisme marocain",
      "paragraphs": [
        "Le secteur touristique national traverse une période faste, portée par une visibilité accrue et des performances record enregistrées ces derniers mois. Avec près de 21 millions de visiteurs déjà accueillis, le Royaume dispose d'une assise solide pour réaliser ses objectifs futurs et renforcer son attractivité globale.",
        "Cette performance témoigne de la pertinence des stratégies menées conjointement par les autorités publiques et les professionnels de l'industrie hôtelière et du voyage. L'enjeu est désormais de pérenniser cette croissance tout en consolidant l'offre d'hébergement et de divertissement."
      ]
    },
    {
      "heading": "La feuille de route 2027-2030 : les priorités dévoilées à Fès",
      "paragraphs": [
        "C'est dans la ville spirituelle de Fès que les contours de la prochaine étape du développement touristique national ont été présentés par le ministre du Tourisme, Jalal Charaf. Cette feuille de route s'inscrit dans la continuité des efforts déployés pour moderniser l'accueil et diversifier les expériences proposées aux voyageurs.",
        "Parmi les axes forts de cette vision à l'horizon 2030, l'accent est mis sur la diversification des segments d'activité et une adaptation fine de l'offre aux nouvelles attentes des clientèles, notamment en matière de budget et de durabilité."
      ]
    },
    {
      "heading": "Vers une offre diversifiée et accessible à tous les budgets",
      "paragraphs": [
        "Répondre aux exigences des voyageurs d'aujourd'hui implique de repenser l'expérience touristique dans sa globalité. La nouvelle stratégie met un accent particulier sur le développement d'une offre adaptée à tous les budgets, permettant de démocratiser l'accès aux différentes régions du pays.",
        "Cette diversification profite directement à l'ensemble de l'écosystème, stimulant l'investissement dans l'hôtellerie, la restauration et les services annexes, tout en créant de nouvelles opportunités d'emploi pour les jeunes talents du secteur au Maroc."
      ]
    },
    {
      "heading": "L'horizon 2030 : un tremplin mondial pour le Royaume",
      "paragraphs": [
        "L'échéance de 2030 représente une opportunité historique pour le Maroc, qui s'apprête à briller sur la scène internationale à travers des événements majeurs. Le secteur du tourisme se positionne ainsi comme un pilier stratégique du développement économique et de l'aménagement du territoire.",
        "Les investissements réalisés aujourd'hui dans les infrastructures de transport, la formation professionnelle et la valorisation du patrimoine local garantissent une expérience mémorable pour les millions de touristes attendus dans les années à venir."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quel est l'objectif touristique du Maroc pour 2030 ?",
      "answer": "Le Maroc vise l'accueil de 26 millions de touristes à l'horizon 2030, s'appuyant sur une dynamique actuelle très positive de près de 21 millions de visiteurs."
    },
    {
      "question": "Quelles sont les priorités de la feuille de route présentée à Fès ?",
      "answer": "La feuille de route 2027-2030 met l'accent sur la diversification de l'offre touristique, l'adaptation aux différents budgets des voyageurs et le renforcement de l'attractivité des destinations marocaines."
    }
  ],
  "tags": [
    "tourisme Maroc",
    "feuille de route 2030",
    "Jalal Charaf",
    "investissement hôtelier",
    "Fès",
    "SiyahaMag"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/instant-t/2026/12/10/tourisme-ce-que-prepare-le-ministere-pour-atteindre-26-millions-de-visiteurs-en-2030_2022159/",
  "dateIso": "2026-12-10T10:25:29.000Z",
  "dateFr": "10 décembre 2026"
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-10-tourisme-ce-que-prepare-le-ministere-pour-atteindre-26-millions-de-visiteurs-en-" },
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
