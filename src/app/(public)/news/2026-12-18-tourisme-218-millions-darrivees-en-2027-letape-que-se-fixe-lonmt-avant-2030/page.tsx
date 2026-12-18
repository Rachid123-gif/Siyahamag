import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Tourisme au Maroc : L'ONMT vise 21,8 millions de touristes en 2027 | SiyahaMag",
  description: "Découvrez le plan d'actions 2027 de l'ONMT qui vise 21,8 millions de touristes au Maroc, une étape clé en route vers le Mondial 2030.",
  keywords: ["ONMT","Tourisme Maroc","Investissement hôtelier","Mondial 2030","Emploi tourisme"],
  alternates: { canonical: "/news/2026-12-18-tourisme-218-millions-darrivees-en-2027-letape-que-se-fixe-lonmt-avant-2030" },
  openGraph: {
    title: "Tourisme au Maroc : L'ONMT vise 21,8 millions de touristes en 2027",
    description: "Découvrez le plan d'actions 2027 de l'ONMT qui vise 21,8 millions de touristes au Maroc, une étape clé en route vers le Mondial 2030.",
    type: "article",
    publishedTime: "2026-12-18T10:46:09.000Z",
  },
}

const ARTICLE = {
  "title": "Tourisme au Maroc : L'ONMT vise 21,8 millions de touristes en 2027",
  "metaDescription": "Découvrez le plan d'actions 2027 de l'ONMT qui vise 21,8 millions de touristes au Maroc, une étape clé en route vers le Mondial 2030.",
  "intro": "Lors de son conseil d'administration tenu le 17 décembre, l'Office national marocain du tourisme (ONMT) a dévoilé une feuille de route ambitieuse fixant le cap à 21,8 millions d'arrivées touristiques d'ici 2027. Cette projection stratégique s'inscrit dans la dynamique de croissance continue du secteur et constitue un jalon fondamental pour préparer l'échéance majeure de la Coupe du monde 2030.",
  "sections": [
    {
      "heading": "Un plan d'actions 2027 taillé pour soutenir la croissance du secteur",
      "paragraphs": [
        "L'Office national marocain du tourisme poursuit sa trajectoire de développement avec l'approbation officielle de son plan d'actions 2027. En ciblant 21,8 millions de visiteurs, l'institution prolonge la cadence soutenue enregistrée ces dernières années par la destination Maroc.",
        "Cette ambition repose sur un renforcement des campagnes de promotion internationales, une diversification des marchés émetteurs et un travail de fond sur la connectivité aérienne. Les professionnels de l'hôtellerie et de la restauration se préparent ainsi à absorber un flux croissant de voyageurs, confirmant l'attractivité grandissante du royaume."
      ]
    },
    {
      "heading": "Le défi des 26 millions de touristes à l'horizon 2030",
      "paragraphs": [
        "Atteindre le jalon des 21,8 millions de touristes en 2027 ne constitue qu'une étape intermédiaire. La vision globale de l'office et des acteurs institutionnels vise en effet un objectif de 26 millions de touristes à l'horizon 2030, année où le Maroc co-organisera la Coupe du monde de football aux côtés de l'Espagne et du Portugal.",
        "Pour combler l'écart entre ces deux échéances, l'écosystème touristique devra accélérer ses investissements, notamment dans les infrastructures d'hébergement, la formation des talents de la hôtellerie-restauration et l'amélioration de l'expérience client dans toutes les régions du pays."
      ]
    },
    {
      "heading": "Investissement et emploi : des retombées majeures pour l'économie nationale",
      "paragraphs": [
        "La montée en puissance du tourisme marocain génère des opportunités considérables en matière d'investissement et de création d'emplois. Les hôtels, les agences de voyage et les complexes touristiques doivent redoubler d'efforts pour répondre aux standards internationaux de qualité.",
        "Le renforcement de l'offre touristique profite directement aux principales villes du pays mais irrigue aussi l'arrière-pays et le tourisme durable, consolidant le rôle de locomotive économique que joue le secteur pour le royaume."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quel est l'objectif de l'ONMT pour l'année 2027 ?",
      "answer": "L'ONMT s'est fixé pour objectif d'atteindre 21,8 millions d'arrivées touristiques au Maroc d'ici 2027."
    },
    {
      "question": "Quel est le lien avec la Coupe du monde 2030 ?",
      "answer": "Le cap des 21,8 millions en 2027 sert d'étape intermédiaire pour accélérer le rythme et atteindre la cible des 26 millions de touristes visés pour 2030, année du Mondial."
    },
    {
      "question": "Quels sont les leviers utilisés par l'ONMT ?",
      "answer": "L'office mise sur la promotion internationale, l'optimisation de la connectivité aérienne, le soutien à l'investissement hôtelier et le développement de l'emploi touristique."
    }
  ],
  "tags": [
    "ONMT",
    "Tourisme Maroc",
    "Investissement hôtelier",
    "Mondial 2030",
    "Emploi tourisme"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/instant-t/2026/12/18/tourisme-218-millions-darrivees-en-2027-letape-que-se-fixe-lonmt-avant-2030_2023610/",
  "dateIso": "2026-12-18T10:46:09.000Z",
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-18-tourisme-218-millions-darrivees-en-2027-letape-que-se-fixe-lonmt-avant-2030" },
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
