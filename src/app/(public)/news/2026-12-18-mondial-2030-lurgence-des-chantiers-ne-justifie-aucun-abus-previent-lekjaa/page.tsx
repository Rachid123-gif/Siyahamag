import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { JsonLd } from "@/components/seo/JsonLd"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "Mondial 2030 au Maroc : vigilance accrue pour les travailleurs | SiyahaMag",
  description: "Mondial 2030 : Fouzi Lekjaa rappelle que l'urgence des chantiers touristiques et d'infrastructure au Maroc ne justifie aucun abus envers les salariés.",
  keywords: ["Mondial 2030","Tourisme Maroc","Investissement","Emploi","Hôtellerie"],
  alternates: { canonical: "/news/2026-12-18-mondial-2030-lurgence-des-chantiers-ne-justifie-aucun-abus-previent-lekjaa" },
  openGraph: {
    title: "Mondial 2030 au Maroc : vigilance accrue pour les travailleurs",
    description: "Mondial 2030 : Fouzi Lekjaa rappelle que l'urgence des chantiers touristiques et d'infrastructure au Maroc ne justifie aucun abus envers les salariés.",
    type: "article",
    publishedTime: "2026-12-18T16:45:34.000Z",
  },
}

const ARTICLE = {
  "title": "Mondial 2030 au Maroc : vigilance accrue pour les travailleurs",
  "metaDescription": "Mondial 2030 : Fouzi Lekjaa rappelle que l'urgence des chantiers touristiques et d'infrastructure au Maroc ne justifie aucun abus envers les salariés.",
  "intro": "À l'approche des grands rendez-vous internationaux qui mobilisent le secteur du tourisme et de la construction, le gouvernement marocain hausse le ton. Fouzi Lekjaa a rappelé avec fermeté que la pression des délais pour le Mondial 2030 ne doit en aucun cas se traduire par des infractions au Code du travail sur les chantiers du royaume.",
  "sections": [
    {
      "heading": "L'urgence des chantiers face aux droits des travailleurs",
      "paragraphs": [
        "S'exprimant à Rabat, le ministre délégué chargé du Budget, Fouzi Lekjaa, a tenu à clarifier la position de l'exécutif face à l'accélération des projets d'infrastructure. Alors que le Maroc se prépare à accueillir des millions de visiteurs et les délégations internationales, la cadence des investissements hôteliers, routiers et sportifs s'intensifie de manière considérable.",
        "Cependant, le responsable gouvernemental a insisté sur le fait que le calendrier, bien que tendu, ne saurait constituer un blanc-seing pour s'affranchir des règles fondamentales régissant les conditions de travail. Cette mise au point intervient dans un contexte où le secteur du BTP et de l'hôtellerie connaît une mutation profonde pour répondre aux exigences de la FIFA."
      ]
    },
    {
      "heading": "Renforcement du contrôle et rôle de l'inspection du travail",
      "paragraphs": [
        "Pour garantir le respect de la législation sociale, un appel pressant a été lancé à l'inspection du travail. Avec ses 520 agents actuellement en service, l'institution est invitée à intensifier ses descentes sur le terrain et à redoubler de vigilance sur l'ensemble des chantiers liés au Mondial 2030.",
        "Cette surveillance accrue vise à protéger la main-d'œuvre locale contre tout abus potentiel, qu'il s'agisse du non-respect des horaires, des normes de sécurité ou des régimes de rémunération. L'objectif est de concilier la performance économique et l'achèvement rapide des infrastructures touristiques avec la justice sociale."
      ]
    },
    {
      "heading": "Enjeux économiques et image de marque du tourisme marocain",
      "paragraphs": [
        "Au-delà de l'aspect strictement réglementaire, ces déclarations soulignent l'importance stratégique de la responsabilité sociétale pour la destination Maroc. À l'horizon 2030, la réputation du pays se joue non seulement à travers la qualité de ses hôtels et de ses stades, mais aussi par l'exemplarité de ses pratiques professionnelles.",
        "Les investisseurs et les opérateurs de la chaîne touristique sont ainsi conviés à intégrer ces critères de conformité dans leur stratégie de développement, consolidant ainsi la position du Maroc comme un hub stable, moderne et respectueux des normes internationales du travail."
      ]
    }
  ],
  "faq": [
    {
      "question": "Quelles sont les mesures annoncées pour les chantiers du Mondial 2030 ?",
      "answer": "Le gouvernement a rappelé la stricte application du Code du travail et a demandé à l'inspection du travail, forte de ses 520 agents, d'intensifier les contrôles pour éviter tout abus envers les salariés."
    },
    {
      "question": "Quel est l'impact de ces directives sur le secteur touristique et hôtelier ?",
      "answer": "Elles garantissent que la construction des infrastructures hôtelières et touristiques se déroule dans le respect des droits des travailleurs, renforçant ainsi l'image éthique et durable de la destination Maroc."
    }
  ],
  "tags": [
    "Mondial 2030",
    "Tourisme Maroc",
    "Investissement",
    "Emploi",
    "Hôtellerie"
  ],
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/instant-t/2026/12/18/mondial-2030-lurgence-des-chantiers-ne-justifie-aucun-abus-previent-lekjaa_2023790/",
  "dateIso": "2026-12-18T16:45:34.000Z",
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
  mainEntityOfPage: { "@type": "WebPage", "@id": "https://siyahamag.ma/news/2026-12-18-mondial-2030-lurgence-des-chantiers-ne-justifie-aucun-abus-previent-lekjaa" },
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
