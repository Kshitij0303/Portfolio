import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center py-24">
      <p className="text-label text-accent-ink">404 · no signal</p>
      <h1 className="text-section mt-4 max-w-2xl">This page isn&apos;t here.</h1>
      <p className="mt-4 max-w-md text-lg text-muted">The link may be old or mistyped. The projects are all on the home page.</p>
      <div className="mt-8">
        <Button href="/">Back to home</Button>
      </div>
    </section>
  );
}
