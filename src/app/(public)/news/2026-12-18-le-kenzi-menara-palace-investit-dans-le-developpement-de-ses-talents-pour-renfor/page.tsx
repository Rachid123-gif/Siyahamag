import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Kenzi Menara Palace : l'excellence hôtelière à Marrakech | SiyahaMag",
  description: "Découvrez comment le Kenzi Menara Palace à Marrakech investit dans son capital humain et l'anglais pour booster l'excellence de son hôtellerie.",
  keywords: ["Kenzi Menara Palace","Marrakech","Hôtellerie Maroc","Formation hôtelière","Tourisme Maroc","Emploi hôtellerie"],
  alternates: { canonical: "/news/2026-12-18-le-kenzi-menara-palace-investit-dans-le-developpement-de-ses-talents-pour-renfor" },
  openGraph: {
    title: "Kenzi Menara Palace : l'excellence hôtelière à Marrakech",
    description: "Découvrez comment le Kenzi Menara Palace à Marrakech investit dans son capital humain et l'anglais pour booster l'excellence de son hôtellerie.",
    type: "article",
    publishedTime: "2026-12-18T00:00:00.000Z",
  },
}

const ARTICLE = {
  "title": "Kenzi Menara Palace : l'excellence hôtelière à Marrakech",
  "metaDescription": "Découvrez comment le Kenzi Menara Palace à Marrakech investit dans son capital humain et l'anglais pour booster l'excellence de son hôtellerie.",
  "intro": "Dans le cadre dynamique du tourisme marocain, le Kenzi Menara Palace à Marrakech vient de lancer une initiative majeure axée sur la formation interne de ses équipes. En misant sur l'apprentissage de la langue anglaise, l'établissement hôtelier renforce son positionnement haut de gamme tout en préparant les infrastructures d'accueil aux grands rendez-vous internationaux.",
  "sections": [
    {
      "heading": "Capital humain et formation : le pari gagnant de l'hôtellerie marocaine",
      "paragraphs": [
        "Le développement du capital humain constitue un pilier fondamental pour la pérennité et la compétitivité du secteur de l'hospitalité au Maroc. Au Kenzi Menara Palace, l'investissement dans les compétences des collaborateurs ne se limite pas à de simples ajustements opérationnels, il s'inscrit dans une stratégie globale d'amélioration continue de l'expérience client.",
        "Face à une clientèle internationale de plus en plus exigeante et diversifiée, la maîtrise des langues étrangères est devenue indispensable. Le programme de formation en langue anglaise mis en place par l'établissement permet aux équipes de première ligne ainsi qu'aux différents départements d'interagir avec aisance et professionnalisme avec des voyageurs venus des quatre coins du globe."
      ]
    },
    {
      "heading": "Marrakech, carrefour mondial du tourisme et de l'hospitalité",
      "paragraphs": [
        "En tant que capitale touristique incontestée du Royaume, Marrakech attire chaque année des millions de visiteurs. Les hôtels de la ville ocre, à l'instar du Kenzi Menara Palace, doivent constamment réinventer leurs standards de service pour maintenir la destination au sommet des préférences mondiales.",
        "Cette démarche proactive s'intègre parfaitement dans la vision nationale du tourisme, portée par l'ONMT et les professionnels du secteur. Alors que le Maroc se prépare à accueillir des événements sportifs et culturels d'envergure internationale, notamment la Coupe du monde 2030, la montée en compétences des salariés de l'hôtellerie-restauration s'avère plus stratégique que jamais."
      ]
    },
    {
      "heading": "L'impact direct sur l'expérience client et l'emploi hôtelier",
      "paragraphs": [
        "Améliorer la qualité de l'accueil passe inévitablement par l'épanouissement professionnel des employés. En offrant des opportunités concrètes de montée en compétences, le Kenzi Menara Palace valorise ses métiers et favorise l'attractivité de l'emploi dans l'hôtellerie de luxe au Maroc.",
        "Les retours d'expérience démontrent qu'un personnel bien formé et confiant dans sa communication se traduit immédiatement par une satisfaction client accrue. C'est tout l'écosystème du tourisme marocain qui bénéficie de ces initiatives privées axées sur la qualité, la rétention des talents et l'excellence opérationnelle."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quel est l'objectif principal du programme de formation du Kenzi Menara Palace ?",
      "answer": "Le programme vise à renforcer la maîtrise de la langue anglaise parmi les collaborateurs afin d'améliorer la qualité de service et d'offrir une expérience client optimale."
    },
    {
      "question": "Pourquoi la formation en langues est-elle cruciale pour l'hôtellerie à Marrakech ?",
      "answer": "Marrakech accueille une clientèle internationale très variée. La maîtrise de l'anglais permet aux équipes hôtelières de communiquer fluidement et de répondre aux standards du luxe mondial."
    },
    {
      "question": "Quel est l'impact de telles initiatives sur le tourisme au Maroc ?",
      "answer": "Ces actions renforcent la compétitivité de la destination Maroc, valorisent l'emploi dans l'hôtellerie-restauration et préparent le secteur aux grands défis à venir comme la Coupe du monde 2030."
    }
  ],
  "tags": [
    "Kenzi Menara Palace",
    "Marrakech",
    "Hôtellerie Maroc",
    "Formation hôtelière",
    "Tourisme Maroc",
    "Emploi hôtellerie"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/sponsors/le-kenzi-menara-palace-investit-dans-le-developpement-de-ses-talents-pour-renforcer-lexcellence-hoteliere_2024035",
  "dateIso": "2026-12-18T00:00:00.000Z",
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-18-le-kenzi-menara-palace-investit-dans-le-developpement-de-ses-talents-pour-renfor" },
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
