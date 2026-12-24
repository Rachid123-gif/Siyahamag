import type { Metadata } from "next"
import Link from "next/link"
import { Breadcrumbs } from "@/components/seo/Breadcrumbs"
import { Calendar, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "\n                \n            \nTourisme : le Maroc se met au mandarin | SiyahaMag",
  description: "Ils étaient près de 150 000 en 2025, un bond de près de 40% en un an. Plus médina que transat, les touristes chinois sont devenus une clientèle à choyer. M",
  // Thin aggregated summary — noindex so it doesn't dilute domain quality.
  robots: { index: false, follow: true },
  alternates: { canonical: "/news/2026-12-24-tourisme-le-maroc-se-met-au-mandarin" },
}

const ARTICLE = {
  "title": "\n                \n            \nTourisme : le Maroc se met au mandarin",
  "summary": "Ils étaient près de 150 000 en 2025, un bond de près de 40% en un an. Plus médina que transat, les touristes chinois sont devenus une clientèle à choyer. Menus en mandarin, paiement adapté, label dédié… des hôtels marocains s’y mettent. Reste à multiplier les vols et à embarquer toute la filière. En 2025,...",
  "source": "TelQuel",
  "sourceUrl": "https://telquel.ma/2026/12/24/tourisme-le-maroc-se-met-au-mandarin_2024480",
  "dateFr": "24 décembre 2026"
}

export default function NewsArticlePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumbs segments={[{ label: "Actualités", href: "/actualites" }, { label: ARTICLE.title }]} />
      <article className="mt-6 space-y-6">
        <header className="space-y-4">
          <Badge className="bg-ocean-50 text-ocean border-0">Actualité</Badge>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight">{ARTICLE.title}</h1>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {ARTICLE.dateFr}
          </div>
        </header>
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-line">{ARTICLE.summary}</p>
        </div>
        {ARTICLE.sourceUrl && (
          <div className="border-t border-border pt-6 text-sm text-muted-foreground">
            Source :{" "}
            <a href={ARTICLE.sourceUrl} target="_blank" rel="nofollow noopener noreferrer" className="hover:underline">
              {ARTICLE.source}
            </a>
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
