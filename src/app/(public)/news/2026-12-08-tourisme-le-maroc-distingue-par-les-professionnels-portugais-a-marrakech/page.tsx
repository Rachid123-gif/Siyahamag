import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Tourisme au Maroc : Consécration internationale à Marrakech | SiyahaMag",
  description: "Le Maroc honoré par l'APAVT à Marrakech. Découvrez l'impact de cette distinction sur le tourisme et les relations maroco-portugaises.",
  keywords: ["Tourisme Maroc","Marrakech","APAVT","Investissement hôtelier","ONMT","Actualité touristique"],
  alternates: { canonical: "/news/2026-12-08-tourisme-le-maroc-distingue-par-les-professionnels-portugais-a-marrakech" },
  openGraph: {
    title: "Tourisme au Maroc : Consécration internationale à Marrakech",
    description: "Le Maroc honoré par l'APAVT à Marrakech. Découvrez l'impact de cette distinction sur le tourisme et les relations maroco-portugaises.",
    type: "article",
    publishedTime: "2026-12-08T13:11:08.000Z",
  },
}

const ARTICLE = {
  "title": "Tourisme au Maroc : Consécration internationale à Marrakech",
  "metaDescription": "Le Maroc honoré par l'APAVT à Marrakech. Découvrez l'impact de cette distinction sur le tourisme et les relations maroco-portugaises.",
  "intro": "Le Maroc continue de s'imposer comme une destination incontournable sur la scène internationale, séduisant de plus en plus les marchés européens. Récemment, la ville ocre de Marrakech a abrité le 51ème Congrès annuel de l'Association portugaise des agences de voyages et de tourisme (APAVT), un événement marquant qui a permis de couronner les efforts du Royaume en le nommant Membre d'honneur de l'organisation. Cette reconnaissance prestigieuse illustre la vitalité retrouvée des échanges touristiques entre le Maroc et le Portugal.",
  "sections": [
    {
      "heading": "Un congrès historique de l'APAVT à Marrakech",
      "paragraphs": [
        "Accueillir le 51ème Congrès annuel de l'APAVT à Marrakech constitue une opportunité majeure pour le secteur touristique marocain. Ce rassemblement a réuni près de 800 professionnels du tourisme portugais venus découvrir ou redécouvrir les atouts de la destination Maroc. En choisissant la cité marocaine pour cet événement d'envergure, les agences de voyages portugaises témoignent de la confiance qu'elles accordent au savoir-faire et à l'hospitalité du Royaume.",
        "Les échanges tenus lors de ce congrès ont mis en lumière la nécessité de renforcer la coopération bilatérale. Les professionnels ont pu constater de visu la qualité des infrastructures hôtelières, l'organisation logistique et la richesse culturelle de Marrakech, des éléments essentiels pour stimuler les flux de voyageurs en provenance de la péninsule ibérique."
      ]
    },
    {
      "heading": "Le titre de Membre d'honneur : une reconnaissance stratégique",
      "paragraphs": [
        "En décernant le titre de « Membre d’honneur » au Maroc, l'APAVT scelle un partenariat durable et fructueux. Cette distinction rare souligne non seulement l'attractivité de la destination, mais aussi le travail de fond mené par les acteurs institutionnels et les professionnels de l'industrie pour positionner le pays comme un havre de paix, de culture et de modernité.",
        "Pour le secteur national du tourisme, c'est un signal fort envoyé aux investisseurs et aux opérateurs de l'hôtellerie-restauration. Cela confirme que la stratégie de diversification des marchés émetteurs, portée par l'Office National Marocain du Tourisme (ONMT), porte ses fruits et que le marché portugais offre un potentiel de croissance considérable à exploiter dans les années à venir."
      ]
    },
    {
      "heading": "Perspectives pour le tourisme marocain et liaisons renforcées",
      "paragraphs": [
        "Cette distinction intervient dans un contexte particulièrement dynamique pour le tourisme marocain, qui se prépare activement à de grands rendez-vous internationaux, notamment la Coupe du Monde 2030 que le Maroc coorganisera avec l'Espagne et le Portugal. Cette synergie sportive et culturelle renforce naturellement les liens entre les peuples et stimule la demande pour les voyages transfrontaliers.",
        "Pour pérenniser ces acquis, les professionnels du secteur misent sur l'amélioration continue de l'expérience client, la formation des talents de la restauration et de l'hôtellerie, ainsi que sur l'optimisation des dessertes aériennes entre les deux pays. Les agences de voyages portugaises disposent désormais d'arguments solides pour promouvoir des séjours diversifiés, allant des escapades urbaines à Marrakech jusqu'aux séjours balnéaires et culturels à travers tout le Royaume."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quelle distinction le Maroc a-t-il reçue de l'APAVT à Marrakech ?",
      "answer": "Le Maroc a été distingué par le titre de « Membre d’honneur » de l’Association portugaise des agences de voyages et de tourisme lors de son 51ème congrès annuel."
    },
    {
      "question": "Combien de professionnels portugais ont participé à cet événement ?",
      "answer": "Près de 800 professionnels du secteur touristique portugais ont fait le déplacement à Marrakech pour assister à ce congrès d'envergure."
    },
    {
      "question": "Quel est l'impact de ce type d'événement pour l'avenir du tourisme marocain ?",
      "answer": "Il renforce la position du Maroc sur le marché portugais, stimule les investissements dans l'hôtellerie et s'inscrit dans la dynamique de préparation des grands événements internationaux comme la Coupe du Monde 2030."
    }
  ],
  "tags": [
    "Tourisme Maroc",
    "Marrakech",
    "APAVT",
    "Investissement hôtelier",
    "ONMT",
    "Actualité touristique"
  ],
  "source": "Hespress Fr",
  "sourceUrl": "https://fr.hespress.com/499564-tourisme-le-maroc-distingue-par-les-professionnels-portugais-a-marrakech.html",
  "dateIso": "2026-12-08T13:11:08.000Z",
  "dateFr": "8 décembre 2026"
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-08-tourisme-le-maroc-distingue-par-les-professionnels-portugais-a-marrakech" },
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
