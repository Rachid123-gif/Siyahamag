import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Mondial 2030 : Qualification validée pour le tourisme marocain | SiyahaMag",
  description: "La FIFA confirme la qualification du Maroc pour le Mondial 2030. Un tremplin exceptionnel pour le tourisme et l'hôtellerie au Royaume.",
  keywords: ["Mondial 2030","Tourisme Maroc","Hôtellerie","Investissement","ONMT"],
  alternates: { canonical: "/news/2026-12-17-mondial-2030-la-fifa-confirme-la-qualification-automatique-du-maroc-et-des-cinq-" },
  openGraph: {
    title: "Mondial 2030 : Qualification validée pour le tourisme marocain",
    description: "La FIFA confirme la qualification du Maroc pour le Mondial 2030. Un tremplin exceptionnel pour le tourisme et l'hôtellerie au Royaume.",
    type: "article",
    publishedTime: "2026-12-17T09:36:19.000Z",
  },
}

const ARTICLE = {
  "title": "Mondial 2030 : Qualification validée pour le tourisme marocain",
  "metaDescription": "La FIFA confirme la qualification du Maroc pour le Mondial 2030. Un tremplin exceptionnel pour le tourisme et l'hôtellerie au Royaume.",
  "intro": "La confirmation par la FIFA de la qualification automatique du Maroc pour la Coupe du monde 2030, aux côtés de l'Espagne et du Portugal, marque un tournant historique. Cette annonce représente une opportunité majeure pour le secteur touristique marocain, qui s'apprête à vivre une décennie de transformations profondes et d'investissements massifs.",
  "sections": [
    {
      "heading": "Un impact direct sur l'industrie hôtelière et l'infrastructure",
      "paragraphs": [
        "L'organisation conjointe du Mondial 2030 positionne le Maroc sous les feux des projecteurs internationaux. Pour accueillir les supporters du monde entier, le Royaume accélère la cadence en matière d'infrastructures hôtelières et de transport. Les professionnels de l'hôtellerie et de la restauration se mobilisent déjà pour répondre aux standards internationaux de qualité et de durabilité exigés par un tel événement.",
        "Les investissements se multiplient dans les principales villes hôtes marocaines, avec la construction de nouveaux établissements et la rénovation des structures existantes. Cette dynamique stimule également l'emploi local dans le secteur du tourisme, créant des milliers de postes pour les jeunes talents formés aux métiers de l'hospitalité."
      ]
    },
    {
      "heading": "Le rôle stratégique de l'ONMT et de la vision 2030",
      "paragraphs": [
        "Dans la lignée des orientations de l'Office National Marocain du Tourisme (ONMT), cette officialisation de la FIFA vient renforcer la feuille de route touristique nationale. Le Maroc ambitionne d'accueillir un nombre record de visiteurs d'ici la fin de la décennie. Le Mondial 2030 agit comme un formidable accélérateur pour diversifier l'offre touristique, allant du tourisme balnéaire au tourisme d'affaires et culturel.",
        "La mise en valeur des différentes régions du Royaume permettra de répartir les retombées économiques au-delà des métropoles traditionnelles. Les voyageurs auront l'occasion de découvrir la richesse patrimoniale marocaine, consolidant ainsi la position du pays comme destination incontournable sur le continent africain et mondial."
      ]
    },
    {
      "heading": "Perspectives économiques et attractivité des investissements",
      "paragraphs": [
        "Au-delà du simple événement sportif, la Coupe du monde 2030 est un projet de développement global pour le Maroc. Les investisseurs nationaux et internationaux manifestent un intérêt croissant pour les projets touristiques et immobiliers liés à cette échéance. La confiance des instances internationales, confirmée par le Conseil de la FIFA réuni à Doha, témoigne de la solidité et du sérieux des infrastructures marocaines.",
        "Les retombées à long terme profiteront durablement à l'économie nationale. Le secteur du tourisme, pilier majeur du PIB marocain, bénéficiera d'une visibilité sans précédent, garantissant une croissance pérenne et des emplois qualifiés pour les années à venir."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quels sont les pays directement qualifiés pour le Mondial 2030 ?",
      "answer": "La FIFA a confirmé la qualification automatique des six pays hôtes, à savoir le Maroc, l'Espagne, le Portugal, ainsi que l'Uruguay, l'Argentine et le Paraguay pour les matchs commémoratifs."
    },
    {
      "question": "Quel est l'impact du Mondial 2030 sur le tourisme marocain ?",
      "answer": "L'événement stimule les investissements dans l'hôtellerie, les transports et les infrastructures, tout en augmentant la visibilité internationale du Maroc pour attirer davantage de touristes."
    }
  ],
  "tags": [
    "Mondial 2030",
    "Tourisme Maroc",
    "Hôtellerie",
    "Investissement",
    "ONMT"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/instant-t/2026/12/17/mondial-2030-la-fifa-confirme-la-qualification-automatique-du-maroc-et-des-cinq-autres-pays-hotes_2023347/",
  "dateIso": "2026-12-17T09:36:19.000Z",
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-17-mondial-2030-la-fifa-confirme-la-qualification-automatique-du-maroc-et-des-cinq-" },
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
