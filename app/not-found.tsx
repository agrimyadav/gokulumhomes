import { TransitionLink } from "@/components/layout/PageTransition";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80vh] max-w-page flex-col justify-center page-x pt-32">
      <p className="label text-taupe-ink">Page not found</p>
      <h1 className="mt-6 font-display text-h1">
        This room is <em>empty</em>.
      </h1>
      <p className="mt-6 max-w-text text-lead text-taupe-ink">The page you were looking for has moved or no longer exists.</p>
      <TransitionLink href="/#homes" className="btn btn-solid mt-10 self-start">
        See our homes
      </TransitionLink>
    </section>
  );
}
