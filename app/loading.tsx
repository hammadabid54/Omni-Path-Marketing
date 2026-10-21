import { Section } from "@/components/ui/section";

/**
 * Route-level loading fallback.
 *
 * The fallback reserves at least one viewport of height. Without it the
 * fallback renders a short page (skeleton + footer), and when the streamed
 * page content replaces it the footer — which is visible in the viewport at
 * that moment — jumps to the bottom of the document. That single swap was
 * worth ~0.26 CLS on mobile. Keeping the footer below the fold while the
 * skeleton is painted removes the shift.
 */
export default function Loading() {
  return (
    <Section className="min-h-screen">
      <div className="container-page">
        <div className="space-y-6 max-w-3xl">
          <div className="skeleton h-8 w-1/3" />
          <div className="skeleton h-16 w-3/4" />
          <div className="skeleton h-4 w-full" />
          <div className="skeleton h-4 w-5/6" />
          <div className="grid grid-cols-3 gap-4 mt-10">
            <div className="skeleton h-32 rounded-2xl" />
            <div className="skeleton h-32 rounded-2xl" />
            <div className="skeleton h-32 rounded-2xl" />
          </div>
        </div>
      </div>
    </Section>
  );
}
