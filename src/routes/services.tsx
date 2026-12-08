import { pageHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";

import { ContactCallout, PageIntro, ServiceGrid } from "@/components/finmytri-sections";

export const Route = createFileRoute("/services")({
  head: () => pageHead("/services"),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Our Services"
        title="Financial Consulting Services"
        description="FinMy3Global helps businesses keep financial records, review performance, and plan for cash flow, growth, and compliance."
      />
      <section className="page-content">
        <div className="page-container">
          <h2 className="section-title mb-6">Explore our services</h2>
          <ServiceGrid />
        </div>
      </section>
      <ContactCallout />
    </>
  );
}