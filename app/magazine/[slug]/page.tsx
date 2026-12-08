import Link from "next/link";
import type { WpPost } from "@/lib/wordpress";
import { notFound } from "next/navigation";
import {
  featuredImage,
  featuredImageAlt,
  getWordPressPost,
  plainText,
  postCategories,
} from "@/lib/wordpress";

export const dynamic = "force-dynamic";

export default async function MagazineArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post: WpPost | null;

  try {
    post = await getWordPressPost(slug);
  } catch {
    notFound();
  }

  if (!post) notFound();

  const image = featuredImage(post);
  const categories = postCategories(post);
  const date = new Intl.DateTimeFormat("it-IT", {
    day: "numeric", month: "long", year: "numeric",
  }).format(new Date(post.date));

  return (
    <main className="min-h-screen bg-[#0B1720] px-5 pb-20 pt-10 text-white md:px-8">
      <article className="mx-auto max-w-4xl">
        <Link href="/magazine" className="mb-10 inline-flex text-sm text-cyan-300 hover:text-white">
          ← Tutti gli articoli
        </Link>
        <header className="mb-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300">
            Una Salita alla Volta · Magazine VeloVenice
          </p>
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-white/50">
            <time dateTime={post.date}>{date}</time>
            {categories.map((category) => (
              <span key={category.id} className="rounded-full border border-white/15 px-3 py-1">
                {category.name}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-black leading-tight md:text-5xl">
            {plainText(post.title.rendered)}
          </h1>
        </header>

        {image && (
          <div className="mb-9 overflow-hidden rounded-3xl border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={featuredImageAlt(post)} className="max-h-[560px] w-full object-cover" />
          </div>
        )}

        <section className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 md:p-9">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            Anteprima editoriale
          </p>
          <p className="text-lg leading-8 text-white/75">
            {plainText(post.excerpt.rendered) || "Leggi il contenuto completo sul sito originale."}
          </p>
          <div className="mt-8 border-t border-white/10 pt-7">
            <p className="mb-4 text-sm leading-6 text-white/55">
              Articolo pubblicato originariamente da Una Salita alla Volta.
              Per leggere il testo completo e consultare tutti i contenuti,
              visita la pubblicazione originale.
            </p>
            <a href={post.link} target="_blank" rel="noreferrer"
              className="inline-flex rounded-xl bg-cyan-300 px-6 py-3.5 text-sm font-bold text-slate-950 hover:bg-cyan-200">
              Leggi l&apos;articolo completo ↗
            </a>
          </div>
        </section>
        <p className="mt-8 text-center text-xs text-white/35">
          Due progetti indipendenti, un unico ecosistema ciclistico.
        </p>
      </article>
    </main>
  );
}
