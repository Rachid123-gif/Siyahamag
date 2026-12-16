import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Mondial 2030 : Le Maroc qualifié, un tremplin pour le tourisme | SiyahaMag",
  description: "Découvrez l'impact de la qualification du Maroc pour le Mondial 2030 sur le secteur touristique, hôtelier et l'investissement au Royaume.",
  keywords: ["Mondial 2030","Tourisme Maroc","Hôtellerie Maroc","Investissement touristique","ONMT"],
  alternates: { canonical: "/news/2026-12-16-mondial-2030-le-maroc-officiellement-qualifie-lafrique-beneficiera-de-neuf-place" },
  openGraph: {
    title: "Mondial 2030 : Le Maroc qualifié, un tremplin pour le tourisme",
    description: "Découvrez l'impact de la qualification du Maroc pour le Mondial 2030 sur le secteur touristique, hôtelier et l'investissement au Royaume.",
    type: "article",
    publishedTime: "2026-12-16T15:15:22.000Z",
  },
}

const ARTICLE = {
  "title": "Mondial 2030 : Le Maroc qualifié, un tremplin pour le tourisme",
  "metaDescription": "Découvrez l'impact de la qualification du Maroc pour le Mondial 2030 sur le secteur touristique, hôtelier et l'investissement au Royaume.",
  "intro": "La confirmation officielle par le Conseil de la FIFA de la qualification du Maroc pour la Coupe du monde 2030 marque un tournant historique pour le Royaume. Au-delà de l'exploit sportif, cette annonce insuffle une dynamique sans précédent pour l'économie nationale et l'industrie touristique marocaine en pleine effervescence.",
  "sections": [
    {
      "heading": "Un coup de projecteur mondial sur la destination Maroc",
      "paragraphs": [
        "La co-organisation de la Coupe du monde 2030 aux côtés de l'Espagne et du Portugal positionne le Maroc sous les feux des projecteurs internationaux. Cet événement planétaire constitue une vitrine exceptionnelle pour valoriser la richesse culturelle, la diversité des paysages et l'hospitalité légendaire du pays auprès de millions de téléspectateurs et de voyageurs à travers le globe.",
        "Pour l'Office National Marocain du Tourisme (ONMT), c'est l'occasion rêvée d'accélérer les campagnes de promotion et de concrétiser la feuille de route stratégique du tourisme. Les retombées en termes d'image de marque se traduiront par une hausse durable de la fréquentation touristique dans les villes hôtes et leurs régions."
      ]
    },
    {
      "heading": "Hôtellerie, infrastructures et investissements en plein essor",
      "paragraphs": [
        "Afin d'accueillir les délégations sportives, les supporters et les touristes du monde entier dans les meilleures conditions, le Maroc s'engage dans un vaste chantier de modernisation. Le secteur de l'hôtellerie et de la restauration se mobilise pour relever les standards de qualité, augmenter les capacités d'hébergement et moderniser les infrastructures existantes.",
        "Les investisseurs nationaux et internationaux voient dans cette échéance sportive une opportunité en Or pour injecter des capitaux dans des projets durables. Qu'il s'agisse de complexes hôteliers écoresponsables, d'infrastructures de transport ou de loisirs, le dynamisme économique profite directement à l'écosystème touristique global du Royaume."
      ]
    },
    {
      "heading": "Emploi et formation : les métiers du tourisme à l'honneur",
      "paragraphs": [
        "L'organisation d'un tel événement mondial génère des besoins massifs en matière de capital humain. Les professionnels de la formation professionnelle et de l'hôtellerie-restauration au Maroc intensifient leurs efforts pour préparer une nouvelle génération de talents qualifiés, prêts à offrir un service d'excellence.",
        "De la gestion hôtelière aux services de conciergerie en passant par la gastronomie et l'accueil, les opportunités d'emploi se multiplient pour la jeunesse marocaine. C'est tout le marché du travail du secteur des services qui se professionnalise pour répondre aux exigences des standards internationaux."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quels sont les pays hôtes qualifiés d'office pour le Mondial 2030 ?",
      "answer": "Le Conseil de la FIFA a confirmé la qualification automatique des six pays hôtes de la Coupe du monde 2030, à savoir le Maroc, l'Espagne et le Portugal, ainsi que les trois pays sud-américains accueillant les matchs inauguraux."
    },
    {
      "question": "Quel est l'impact de cette décision pour le tourisme marocain ?",
      "answer": "Cette qualification et la co-organisation du tournoi renforcent l'attractivité de la destination Maroc, stimulent les investissements dans les infrastructures hôtelières et favorisent la création d'emplois durables dans le secteur des services et du tourisme."
    }
  ],
  "tags": [
    "Mondial 2030",
    "Tourisme Maroc",
    "Hôtellerie Maroc",
    "Investissement touristique",
    "ONMT"
  ],
  "source": "Hespress Fr",
  "sourceUrl": "https://fr.hespress.com/500676-mondial-2030-le-maroc-officiellement-qualifie-lafrique-beneficiera-de-neuf-places-directes.html",
  "dateIso": "2026-12-16T15:15:22.000Z",
  "dateFr": "16 décembre 2026"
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-16-mondial-2030-le-maroc-officiellement-qualifie-lafrique-beneficiera-de-neuf-place" },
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
