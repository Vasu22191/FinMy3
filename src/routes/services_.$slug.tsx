import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";

import { PageIntro } from "@/components/finmytri-sections";
import { SiteBreadcrumbs } from "@/components/site-breadcrumbs";
import { Button } from "@/components/ui/button";
import { breadcrumbs, pageHead } from "@/lib/seo";
import { isServiceSlug, serviceContent, type ServiceSlug } from "@/lib/service-content";

const retiredServices = new Map<string, ServiceSlug>([
  ["mis-reporting", "financial-reporting"],
  ["budgeting-forecasting", "virtual-cfo"],
  ["cash-flow-management", "virtual-cfo"],
  ["financial-planning-analysis", "virtual-cfo"],
]);

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    const replacement = retiredServices.get(params.slug);
    if (replacement) {
      throw redirect({
        to: "/services/$slug",
        params: { slug: replacement },
        search: true,
        statusCode: 308,
      });
    }
    if (!isServiceSlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  head: ({ loaderData }) => (loaderData ? pageHead("/services", loaderData.slug) : {}),
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const service = serviceContent[slug];

  return (
    <>
      <SiteBreadcrumbs trail={breadcrumbs(slug)} />
      <PageIntro
        eyebrow="FinMy3Global services"
        title={service.name}
        description={service.description}
      />
      <section className="page-content">
        <div className="page-container grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12">
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-extrabold">Who this is for</h2>
              <p className="mt-3 leading-7 text-muted-foreground">{service.problem}</p>
              <p className="mt-2 leading-7 text-muted-foreground">{service.audience}</p>
            </section>
            <section>
              <h2 className="text-xl font-extrabold">What we do</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">
                {service.offerings.map((offering) => (
                  <li key={offering}>{offering}</li>
                ))}
              </ul>
              <p className="mt-2 leading-7 text-muted-foreground">{service.benefit}</p>
            </section>
            <section className="border-t border-border pt-6">
              <h2 className="text-xl font-extrabold">Frequently asked questions</h2>
              {service.faq.map(([question, answer]) => (
                <div key={question} className="mt-5">
                  <h3 className="font-extrabold">{question}</h3>
                  <p className="mt-2 leading-7 text-muted-foreground">{answer}</p>
                </div>
              ))}
            </section>
          </div>
          <aside className="content-item">
            <Button asChild variant="brand">
              <Link to="/contact">Talk to FinMy3</Link>
            </Button>
            <h2 className="mt-6 font-extrabold">Related services</h2>
            <ul className="mt-3 space-y-2">
              {service.related.map((related) => (
                <li key={related}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: related }}
                    className="underline underline-offset-4"
                  >
                    {serviceContent[related].name}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
