import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Mondial 2030 : Exonérations douanières pour la FIFA au Maroc | SiyahaMag",
  description: "Découvrez l'impact de l'exonération des redevances douanières pour la FIFA jusqu'en 2032 dans le cadre des préparatifs du Mondial 2030 au Maroc.",
  keywords: ["Mondial 2030","Tourisme Maroc","Investissement Maroc","FIFA","SiyahaMag"],
  alternates: { canonical: "/news/2026-12-17-mondial-2030-le-gouvernement-approuve-lexoneration-pour-la-fifa-de-certaines-red" },
  openGraph: {
    title: "Mondial 2030 : Exonérations douanières pour la FIFA au Maroc",
    description: "Découvrez l'impact de l'exonération des redevances douanières pour la FIFA jusqu'en 2032 dans le cadre des préparatifs du Mondial 2030 au Maroc.",
    type: "article",
    publishedTime: "2026-12-17T18:30:05.000Z",
  },
}

const ARTICLE = {
  "title": "Mondial 2030 : Exonérations douanières pour la FIFA au Maroc",
  "metaDescription": "Découvrez l'impact de l'exonération des redevances douanières pour la FIFA jusqu'en 2032 dans le cadre des préparatifs du Mondial 2030 au Maroc.",
  "intro": "Le Conseil de gouvernement a franchi une nouvelle étape stratégique en validant un projet de décret accordant à la FIFA et à ses entités liées une exonération des redevances douanières. Cette mesure, effective jusqu'en 2032, s'inscrit dans la dynamique d'organisation de la Coupe du monde 2030 co-organisée par le Maroc, l'Espagne et le Portugal, renforçant ainsi l'attractivité du Royaume pour les grands événements internationaux.",
  "sections": [
    {
      "heading": "Un cadre incitatif pour le succès du Mondial 2030",
      "paragraphs": [
        "L'adoption de ce projet de décret témoigne de l'engagement total des autorités marocaines à respecter les exigences organisationnelles imposées par la FIFA pour la Coupe du monde de football 2030. En exemptant la fédération internationale ainsi que ses filiales du paiement des redevances liées à l'utilisation des systèmes informatiques de l'Administration des douanes et impôts indirects (ADII), le Maroc simplifie grandement les procédures logistiques et administratives.",
        "Cette décision stratégique permet de fluidifier l'acheminement des équipements, des technologies et du matériel nécessaires à la bonne tenue de cet événement planétaire. Pour le secteur touristique et l'infrastructure marocaine, c'est un signal fort envoyé aux investisseurs et aux instances sportives internationales, confirmant la capacité du pays à tenir ses engagements dans les délais impartis."
      ]
    },
    {
      "heading": "Impact sur l'économie touristique et la modernisation des infrastructures",
      "paragraphs": [
        "À l'horizon 2030, le Maroc mobilise d'importantes ressources pour moderniser ses infrastructures hôtelières, de transport et de communication. La facilitation des procédures douanières pour des entités de l'envergure de la FIFA s'inscrit dans une vision globale de développement économique où le tourisme d'affaires et l'événementiel sportif occupent une place centrale.",
        "Les retombées de telles mesures dépassent le simple cadre du football. Elles stimulent l'investissement dans l'hôtellerie-restauration, favorisent la création d'emplois qualifiés et positionnent les métropoles marocaines comme des hubs incontournables pour l'accueil de grands rassemblements internationaux, conformément aux orientations de l'ONMT."
      ]
    },
    {
      "heading": "Une transition fluide jusqu'en 2032",
      "paragraphs": [
        "L'extension de cette mesure d'exonération jusqu'en 2032 garantit une période de transition et de clôture optimale après le coup de sifflet final de la compétition. La gestion post-événement, le démontage des infrastructures temporaires et le rapatriement du matériel technologique bénéficieront ainsi du même cadre fiscal incitatif.",
        "Cette vision à long terme démontre le sérieux et la maturité de la destination Maroc en matière de gestion de grands projets touristiques et sportifs, consolidant son image de marque sur la scène internationale."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quels organismes bénéficient de cette exonération douanière ?",
      "answer": "L'exonération concerne la FIFA ainsi que plusieurs entités qui lui sont directement liées et impliquées dans l'organisation de la Coupe du monde 2030."
    },
    {
      "question": "Jusqu'à quelle date cette mesure est-elle valable ?",
      "answer": "Le décret prévoit une application de ces mesures d'exonération des redevances douanières jusqu'en l'année 2032."
    },
    {
      "question": "Quel est l'impact pour le secteur du tourisme au Maroc ?",
      "answer": "Cette mesure facilite la logistique liée aux grands événements, renforce la confiance des investisseurs internationaux et dynamise l'infrastructure touristique et hôtelière du pays."
    }
  ],
  "tags": [
    "Mondial 2030",
    "Tourisme Maroc",
    "Investissement Maroc",
    "FIFA",
    "SiyahaMag"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/instant-t/2026/12/17/mondial-2030-le-gouvernement-approuve-lexoneration-pour-la-fifa-de-certaines-redevances-douanieres-jusquen-2032_2023542/",
  "dateIso": "2026-12-17T18:30:05.000Z",
  "dateFr": "17 décembre 2026"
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-17-mondial-2030-le-gouvernement-approuve-lexoneration-pour-la-fifa-de-certaines-red" },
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
