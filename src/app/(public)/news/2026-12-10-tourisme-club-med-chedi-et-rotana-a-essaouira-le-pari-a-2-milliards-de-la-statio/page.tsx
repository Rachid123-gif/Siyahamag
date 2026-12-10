import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Essaouira Mogador : Un investissement de 2 milliards pour le tourisme | SiyahaMag",
  description: "Découvrez le projet de 2 milliards de dirhams pour la station d'Essaouira Mogador avec l'arrivée de Club Med, Chedi et Rotana.",
  keywords: ["Essaouira Mogador","Tourisme Maroc","Club Med","Investissement hôtelier","Samih Sawiris"],
  alternates: { canonical: "/news/2026-12-10-tourisme-club-med-chedi-et-rotana-a-essaouira-le-pari-a-2-milliards-de-la-statio" },
  openGraph: {
    title: "Essaouira Mogador : Un investissement de 2 milliards pour le tourisme",
    description: "Découvrez le projet de 2 milliards de dirhams pour la station d'Essaouira Mogador avec l'arrivée de Club Med, Chedi et Rotana.",
    type: "article",
    publishedTime: "2026-12-10T17:58:55.000Z",
  },
}

const ARTICLE = {
  "title": "Essaouira Mogador : Un investissement de 2 milliards pour le tourisme",
  "metaDescription": "Découvrez le projet de 2 milliards de dirhams pour la station d'Essaouira Mogador avec l'arrivée de Club Med, Chedi et Rotana.",
  "intro": "La station balnéaire d'Essaouira Mogador s'apprête à vivre un tournant historique avec l'arrivée imminente de marques hôtelières de renommée internationale telles que Club Med, Chedi et Rotana. Porté par un investissement colossal de 2 milliards de dirhams sur cinq ans, ce projet ambitionne de propulser la Cité des Alizés au rang des destinations incontournables du tourisme marocain.",
  "sections": [
    {
      "heading": "Un nouveau souffle pour la station d'Essaouira Mogador",
      "paragraphs": [
        "Plus de vingt ans après son lancement initial, la station balnéaire d'Essaouira Mogador connaît enfin le déclic tant attendu. Grâce à un programme d'investissement ambitieux évalué à 2 milliards de dirhams, le site s'ouvre aux géants de l'hôtellerie mondiale. Cette initiative marque une étape cruciale dans la diversification et la montée en gamme de l'offre touristique de la région, longtemps freinée par des retards de développement.",
        "Aux commandes de ce projet d'envergure, le milliardaire égyptien Samih Sawiris, associé à ses partenaires, insuffle une nouvelle dynamique à cette zone côtière. L'arrivée de ces enseignes prestigieuses témoigne de la confiance des investisseurs internationaux dans le potentiel du marché marocain, en plein essor à l'approche d'échéances sportives et économiques majeures."
      ]
    },
    {
      "heading": "Des enseignes prestigieuses pour une clientèle haut de gamme",
      "paragraphs": [
        "Le choix des marques qui s'implanteront à Essaouira Mogador reflète une volonté claire de positionner la station sur le segment du tourisme de luxe et de l'hospitalité d'excellence. Le Club Med apportera son expertise du tout-compris haut de gamme, idéal pour les familles et les amateurs de séjours dynamiques. De leur côté, le groupe Chedi et l'enseigne Rotana séduiront une clientèle en quête de raffinement, de sérénité et de services sur mesure.",
        "Ce positionnement qualitatif répond aux ambitions de la stratégie nationale du tourisme, qui vise à attirer des visiteurs à plus forte contribution. En enrichissant son parc hôtelier de standards internationaux, Essaouira renforce son attractivité et complète l'offre marocaine aux côtés de Marrakech, Agadir et Tanger."
      ]
    },
    {
      "heading": "Impact sur l'emploi et le développement régional",
      "paragraphs": [
        "Au-delà de l'attractivité touristique, ce plan d'investissement quinquennal représente une aubaine majeure pour l'emploi local et l'économie de la région d'Essaouira. La construction, l'aménagement et l'exploitation de ces futurs complexes hôteliers généreront des centaines d'emplois direct et indirects, stimulant la formation professionnelle dans les métiers de l'hôtellerie et de la restauration.",
        "Pour les professionnels du secteur et les acteurs de l'emploi, cette dynamique s'inscrit dans la vision globale du Maroc de renforcer les infrastructures d'accueil à l'horizon 2030. La région d'Essaouira se positionne ainsi comme un pôle de croissance durable, combinant authenticité culturelle et standards hôteliers mondiaux."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quels hôtels vont s'installer à Essaouira Mogador ?",
      "answer": "Les enseignes Club Med, Chedi et Rotana vont s'implanter dans la station balnéaire dans le cadre d'un nouveau plan de développement."
    },
    {
      "question": "Quel est le montant de l'investissement prévu ?",
      "answer": "Le programme représente un investissement total de 2 milliards de dirhams étalé sur une période de cinq ans."
    },
    {
      "question": "Qui pilote ce projet touristique majeur ?",
      "answer": "Le projet est piloté par le milliardaire égyptien Samih Sawiris en collaboration avec ses associés."
    }
  ],
  "tags": [
    "Essaouira Mogador",
    "Tourisme Maroc",
    "Club Med",
    "Investissement hôtelier",
    "Samih Sawiris"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/2026/12/10/essaouira-club-med-chedi-rotana-les-coulisses-du-pari-a-2-milliards-de-la-station-mogador_2022342",
  "dateIso": "2026-12-10T17:58:55.000Z",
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-10-tourisme-club-med-chedi-et-rotana-a-essaouira-le-pari-a-2-milliards-de-la-statio" },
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
