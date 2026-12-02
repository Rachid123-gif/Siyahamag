import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Tourisme Marocain: Recettes de Voyages en Forte Hausse à 131,8 MMDH | SiyahaMag",
  description: "Les recettes touristiques du Maroc ont bondi de 13,4% à fin octobre, atteignant 131,8 milliards de dirhams, confirmant la dynamique du secteur.",
  keywords: ["Tourisme Maroc","Recettes Touristiques","Économie Marocaine","ONMT","Coupe du Monde 2030","Investissement Tourisme"],
  alternates: { canonical: "/news/2026-12-01-tourisme-hausse-de-134-des-recettes-de-voyages-a-fin-octobre-a-1318-mmdh" },
  openGraph: {
    title: "Tourisme Marocain: Recettes de Voyages en Forte Hausse à 131,8 MMDH",
    description: "Les recettes touristiques du Maroc ont bondi de 13,4% à fin octobre, atteignant 131,8 milliards de dirhams, confirmant la dynamique du secteur.",
    type: "article",
    publishedTime: "2026-12-01T13:34:50.000Z",
  },
}

const ARTICLE = {
  "title": "Tourisme Marocain: Recettes de Voyages en Forte Hausse à 131,8 MMDH",
  "metaDescription": "Les recettes touristiques du Maroc ont bondi de 13,4% à fin octobre, atteignant 131,8 milliards de dirhams, confirmant la dynamique du secteur.",
  "intro": "Le secteur touristique marocain continue d'afficher une résilience et une croissance impressionnantes. À fin octobre 2026, les recettes de voyages ont atteint un niveau record de 131,8 milliards de dirhams, marquant une augmentation significative de 13,4% par rapport à la même période de l'année précédente. Cette performance, confirmée par les indicateurs de l'Office des Changes, souligne la position stratégique du tourisme comme pilier essentiel de l'économie nationale.",
  "sections": [
    {
      "heading": "Une Performance Économique Remarquable pour le Tourisme Marocain",
      "paragraphs": [
        "Les chiffres récents de l'Office des Changes mettent en lumière une dynamique exceptionnelle pour le tourisme marocain. Avec un montant cumulé de 131,8 milliards de dirhams engrangés sur les dix premiers mois de l'année 2026, les recettes de voyages ont enregistré une progression spectaculaire de 13,4% comparé à la même période de 2025. Cette hausse représente une injection supplémentaire de 15,6 milliards de dirhams dans l'économie nationale, témoignant de l'attractivité croissante du Royaume sur la scène touristique internationale.",
        "Cette performance n'est pas un simple fait conjoncturel, mais plutôt le reflet d'une stratégie de développement touristique mûrement réfléchie et mise en œuvre avec succès. Elle dépasse non seulement les attentes, mais consolide également la place du tourisme comme première source de devises pour le Maroc. L'analyse de ces indicateurs révèle une reprise post-pandémique robuste et une capacité du secteur à générer de la valeur ajoutée et à soutenir la balance des paiements du pays."
      ]
    },
    {
      "heading": "Facteurs Clés de la Croissance et Stratégies d'Attractivité",
      "paragraphs": [
        "Plusieurs facteurs convergent pour expliquer cette croissance soutenue. L'Office National Marocain du Tourisme (ONMT) a joué un rôle prépondérant à travers des campagnes de promotion ciblées, visant à diversifier les marchés émetteurs et à renforcer l'image du Maroc comme destination sûre, authentique et innovante. L'augmentation des fréquences aériennes et l'ouverture de nouvelles lignes, notamment vers des villes comme Marrakech, Fès, Agadir et Casablanca, ont facilité l'accès au Royaume pour un nombre croissant de voyageurs internationaux.",
        "Parallèlement, la diversification de l'offre touristique a grandement contribué à cette réussite. Au-delà du tourisme balnéaire et culturel traditionnel, le Maroc a su développer des niches comme le tourisme d'affaires (MICE), le tourisme de bien-être, l'écotourisme et le tourisme sportif. Les investissements continus dans les infrastructures hôtelières, avec l'ouverture de nouveaux établissements de luxe et l'amélioration de la qualité de service, ont également renforcé la compétitivité de la destination. Le cadre réglementaire favorable à l'investissement et les incitations gouvernementales ont encouragé les capitaux nationaux et étrangers à s'engager davantage dans le secteur."
      ]
    },
    {
      "heading": "Impact sur l'Économie et l'Emploi : Un Moteur de Développement",
      "paragraphs": [
        "L'afflux de recettes touristiques a un impact direct et significatif sur l'économie marocaine. Ces milliards de dirhams se traduisent par une contribution accrue au Produit Intérieur Brut (PIB), stimulant de nombreux secteurs connexes tels que l'artisanat, la restauration, le transport, le commerce de détail et les services. La vitalité du tourisme crée un cercle vertueux, encourageant l'investissement local et étranger dans de nouvelles infrastructures et services.",
        "En termes d'emploi, le tourisme est un pourvoyeur majeur de postes, qu'ils soient directs ou indirects. La croissance des recettes signifie une demande accrue en personnel qualifié pour l'hôtellerie, la restauration, les guides touristiques, les agences de voyage et les métiers de l'animation. C'est une excellente nouvelle pour la jeunesse marocaine, offrant des opportunités de carrière et contribuant à la réduction du chômage. Les programmes de formation professionnelle dans le secteur sont essentiels pour accompagner cette expansion et garantir un niveau de service à la hauteur des attentes internationales.",
        "Cette dynamique positive renforce la résilience économique du Maroc face aux fluctuations mondiales et positionne le Royaume comme un acteur majeur du tourisme régional et international, en ligne avec les objectifs de la Vision 2020 et les nouvelles ambitions de la feuille de route stratégique du tourisme 2023-2026."
      ]
    },
    {
      "heading": "Perspectives d'Avenir : La Coupe du Monde 2030 en Ligne de Mire",
      "paragraphs": [
        "L'avenir du tourisme marocain s'annonce des plus prometteurs, notamment avec l'horizon de la Coupe du Monde de Football 2030, co-organisée avec l'Espagne et le Portugal. Cet événement planétaire représente une opportunité sans précédent pour le Royaume d'attirer des millions de visiteurs supplémentaires, de promouvoir sa culture et son hospitalité à l'échelle mondiale, et d'accélérer le développement de ses infrastructures touristiques et sportives. Les investissements massifs prévus dans les stades, les transports et l'hébergement vont transformer le paysage touristique du pays.",
        "Au-delà de la Coupe du Monde, le Maroc continue de miser sur la durabilité et l'innovation. La promotion d'un tourisme responsable, respectueux de l'environnement et des cultures locales, est au cœur des préoccupations. Le développement de nouvelles expériences, l'intégration des technologies numériques pour améliorer l'expérience client et l'exploration de nouveaux marchés sont autant de leviers pour assurer une croissance pérenne et qualitative. Les défis incluent le maintien de la qualité de service, la gestion des flux touristiques et l'adaptation aux nouvelles attentes des voyageurs post-pandémie."
      ]
    }
  ],
  "faq": [
    {
      "question": "Qu'est-ce qui explique la forte augmentation des recettes touristiques du Maroc?",
      "answer": "La croissance s'explique par une combinaison de facteurs : les campagnes marketing efficaces de l'ONMT, l'amélioration de la connectivité aérienne, la diversification de l'offre touristique (culture, balnéaire, affaires, écotourisme) et les investissements importants dans les infrastructures hôtelières, le tout dans un contexte de stabilité et de sécurité du pays."
    },
    {
      "question": "Quel est l'impact de ces recettes sur l'économie marocaine?",
      "answer": "Ces recettes sont cruciales pour l'économie marocaine, car elles constituent la première source de devises, contribuent significativement au PIB, stimulent l'investissement dans des secteurs connexes (artisanat, transport, restauration) et, surtout, créent de nombreux emplois directs et indirects pour la population marocaine."
    },
    {
      "question": "Comment la Coupe du Monde 2030 va-t-elle influencer le tourisme au Maroc?",
      "answer": "La Coupe du Monde 2030 est une opportunité historique. Elle devrait attirer un nombre record de visiteurs, générer des investissements massifs dans les infrastructures (hôtelières, sportives, de transport) et offrir une visibilité mondiale sans précédent, consolidant ainsi la position du Maroc comme destination touristique de premier plan."
    },
    {
      "question": "Le Maroc investit-il dans un tourisme durable?",
      "answer": "Oui, le Maroc s'engage de plus en plus dans le tourisme durable. Les stratégies nationales visent à promouvoir un tourisme respectueux de l'environnement, valorisant le patrimoine culturel et bénéficiant aux communautés locales, tout en explorant des pratiques plus écologiques et des offres touristiques responsables."
    }
  ],
  "tags": [
    "Tourisme Maroc",
    "Recettes Touristiques",
    "Économie Marocaine",
    "ONMT",
    "Coupe du Monde 2030",
    "Investissement Tourisme"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/instant-t/2026/12/01/tourisme-hausse-de-134-des-recettes-de-voyages-a-fin-octobre-a-1318-mmdh_2020837/",
  "dateIso": "2026-12-01T13:34:50.000Z",
  "dateFr": "1 décembre 2026"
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-01-tourisme-hausse-de-134-des-recettes-de-voyages-a-fin-octobre-a-1318-mmdh" },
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
