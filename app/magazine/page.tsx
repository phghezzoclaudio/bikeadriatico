import Link from "next/link";
import type { WpPost } from "@/lib/wordpress";
import {
  featuredImage,
  featuredImageAlt,
  getWordPressPosts,
  plainText,
  postCategories,
} from "@/lib/wordpress";

export const dynamic = "force-dynamic";

function dateLabel(date: string) {
  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric", month: "long", year: "numeric",
  }).format(new Date(date));
}

export default async function MagazinePage() {
  let posts: WpPost[] = [];
  let error = "";

  try {
    posts = await getWordPressPosts(12);
  } catch (reason) {
    error = reason instanceof Error ? reason.message : "Errore di connessione a WordPress.";
  }

  return (
    <main className="min-h-screen bg-[#0B1720] px-5 pb-20 pt-10 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 border-b border-white/10 pb-9">
          <Link href="/" className="mb-8 inline-flex text-sm text-cyan-300 hover:text-white">
            ← Torna a VeloVenice
          </Link>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
            VeloVenice presenta
          </p>
          <h1 className="mb-4 text-4xl font-black tracking-tight md:text-6xl">Magazine</h1>
          <p className="text-sm text-white/60">
            <strong className="text-white/85">Una Salita alla Volta</strong>
            {" · "}Storie, esperienze e cultura ciclistica
          </p>
        </header>

        {error ? (
          <section className="rounded-3xl border border-amber-300/20 bg-amber-300/5 p-6">
            <h2 className="mb-2 text-lg font-bold">Articoli non disponibili</h2>
            <p className="mb-5 text-sm text-white/65">
              {error}. Verifichiamo la disponibilità delle API REST di WordPress.
            </p>
            <a
              href="https://unasalitaallavolta.altervista.org/wp-json/wp/v2/posts?per_page=3&_embed=1"
              target="_blank" rel="noreferrer"
              className="inline-flex rounded-xl bg-cyan-300 px-5 py-3 text-sm font-bold text-slate-950"
            >
              Verifica API WordPress
            </a>
          </section>
        ) : posts.length === 0 ? (
          <p className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white/65">
            WordPress ha risposto, ma non ha restituito articoli pubblici.
          </p>
        ) : (
          <>
            <div className="mb-7">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Dalla redazione
              </p>
              <h2 className="text-2xl font-bold md:text-3xl">Gli ultimi articoli</h2>
              <p className="mt-2 text-xs text-white/40">Contenuti aggiornati automaticamente</p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const image = featuredImage(post);
                const categories = postCategories(post);
                return (
                  <article key={post.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] transition hover:-translate-y-1 hover:border-cyan-300/40">
                    <Link href={`/magazine/${post.slug}`} className="block">
                      <div className="aspect-[16/10] overflow-hidden bg-slate-800">
                        {image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={image} alt={featuredImageAlt(post)} loading="lazy"
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm text-white/35">
                            Una Salita alla Volta
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-white/45">
                          <time dateTime={post.date}>{dateLabel(post.date)}</time>
                          {categories.slice(0, 1).map((category) => (
                            <span key={category.id} className="rounded-full border border-cyan-300/20 px-2.5 py-1 text-cyan-200">
                              {category.name}
                            </span>
                          ))}
                        </div>
                        <h3 className="mb-3 text-xl font-bold leading-snug group-hover:text-cyan-200">
                          {plainText(post.title.rendered)}
                        </h3>
                        <p className="line-clamp-3 text-sm leading-6 text-white/60">
                          {plainText(post.excerpt.rendered)}
                        </p>
                        <span className="mt-5 inline-flex gap-2 text-sm font-semibold text-cyan-300">
                          Scopri l&apos;articolo →
                        </span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          </>
        )}

        <footer className="mt-16 border-t border-white/10 pt-7 text-sm text-white/45">
          Contenuti editoriali di{" "}
          <a href="https://unasalitaallavolta.altervista.org/" target="_blank" rel="noreferrer"
            className="font-semibold text-white/75 underline underline-offset-4 hover:text-cyan-200">
            Una Salita alla Volta
          </a>. Le pubblicazioni originali restano sul sito editoriale.
        </footer>
      </div>
    </main>
  );
}
