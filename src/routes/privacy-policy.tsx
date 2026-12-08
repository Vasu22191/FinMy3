import { breadcrumbs, pageHead } from "@/lib/seo";
import { SiteBreadcrumbs } from "@/components/site-breadcrumbs";
import { AnalyticsPreference } from "@/components/analytics";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy")({
  head: () => pageHead("/privacy-policy"),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <>
      <SiteBreadcrumbs trail={breadcrumbs("/privacy-policy")} />
    <section className="page-content">
      <div className="page-container max-w-4xl">
        <p className="eyebrow">FinMy3</p>
        <h1 className="section-title mt-3">Privacy Policy</h1>
        <p className="mt-5 leading-7 text-muted-foreground">This page explains how FinMy3 uses the information you share through its business enquiry form.</p>
        <div className="mt-8 grid gap-7">
          <AnalyticsPreference />
          <section>
            <h2 className="text-lg font-extrabold text-foreground">Information you provide</h2>
            <p className="mt-2 leading-7 text-muted-foreground">The enquiry form requests your name, business email, phone number, company, country, service interest, and message so that we can understand and respond to your enquiry.</p>
          </section>
          <section>
            <h2 className="text-lg font-extrabold text-foreground">How information is used</h2>
            <p className="mt-2 leading-7 text-muted-foreground">The information is used to review and respond to your request. When the form is connected, submissions are sent to the configured destination through its Apps Script Web App. The spreadsheet is not intended to be publicly accessible.</p>
          </section>
          <section>
            <h2 className="text-lg font-extrabold text-foreground">External services</h2>
            <p className="mt-2 leading-7 text-muted-foreground">If you choose to contact FinMy3 through WhatsApp, that conversation is handled by WhatsApp and subject to its own privacy terms.</p>
          </section>
          <section>
            <h2 className="text-lg font-extrabold text-foreground">Privacy questions</h2>
            <p className="mt-2 leading-7 text-muted-foreground">Use the <a className="underline" href="/contact">contact page</a> to ask about the information you have shared.</p>
          </section>
          <section>
            <h2 className="text-lg font-extrabold text-foreground">Sensitive information</h2>
            <p className="mt-2 leading-7 text-muted-foreground">Please do not send passwords, bank account credentials, payment card details, or other sensitive financial records through this website form.</p>
          </section>
        </div>
      </div>
    </section>
    </>
  );
}
