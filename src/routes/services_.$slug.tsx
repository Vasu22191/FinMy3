import { createFileRoute, Link, notFound } from "@tanstack/react-router";

import { PageIntro } from "@/components/finmytri-sections";
import { SiteBreadcrumbs } from "@/components/site-breadcrumbs";
import { Button } from "@/components/ui/button";
import { breadcrumbs, pageHead } from "@/lib/seo";
import { isServiceSlug, serviceContent } from "@/lib/service-content";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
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
      <SiteBreadcrumbs trail={breadcrumbs("/services", slug)} />
      <PageIntro
        eyebrow="FinMy3Global services"
        title={service.name}
        description={service.description}
      />
      <section className="page-content">
        <div className="page-container grid gap-7 md:grid-cols-2">
          <section className="content-item">
            <h2 className="text-xl font-extrabold">When you might need this service</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{service.problem}</p>
            <h3 className="mt-5 font-extrabold">Who it helps</h3>
            <p className="mt-2 leading-7 text-muted-foreground">{service.audience}</p>
          </section>
          <section className="content-item">
            <h2 className="text-xl font-extrabold">How FinMy3 can help</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-muted-foreground">
              {service.offerings.map((offering) => (
                <li key={offering}>{offering}</li>
              ))}
            </ul>
            <h3 className="mt-5 font-extrabold">What it helps you do</h3>
            <p className="mt-2 leading-7 text-muted-foreground">{service.benefit}</p>
          </section>
          <section className="content-item md:col-span-2">
            <h2 className="text-xl font-extrabold">Frequently asked questions</h2>
            {service.faq.map(([question, answer]) => (
              <div key={question} className="mt-5">
                <h3 className="font-extrabold">{question}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{answer}</p>
              </div>
            ))}
          </section>
          <section className="content-item">
            <h2 className="text-xl font-extrabold">Related services</h2>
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
          </section>
          <section className="content-item">
            <h2 className="text-xl font-extrabold">Discuss your business needs</h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              Tell us what you are working through. We can discuss the scope and timelines that
              would fit your business.
            </p>
            <Button asChild variant="brand" className="mt-4">
              <Link to="/contact">Send a business enquiry</Link>
            </Button>
          </section>
        </div>
      </section>
    </>
  );
}
