import { createFileRoute } from "@tanstack/react-router";
import { EmbeddedForm } from "@/components/embedded-form";
import { PageHeader } from "@/components/page-header";
import { useSiteSettings } from "@/lib/site-settings";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: "Join Us" },
      {
        name: "description",
        content:
          "Apply to join WCRN as a research intern, field volunteer, or community contributor.",
      },
      { property: "og:title", content: "Join Us — WCRN Internships & Volunteering" },
      { property: "og:description", content: "Apply to join the WCRN network." },
    ],
  }),
  component: JoinPage,
});

function JoinPage() {
  const { joinFormUrl } = useSiteSettings();

  return (
    <>
      <PageHeader
        eyebrow="Join Us"
        title="Become part of the network"
        description="Whether you're an aspiring researcher, a student, or a community observer — there's a way in. Fill out the form below and we'll be in touch."
      />

      <section className="container-wcrn py-12">
        <EmbeddedForm kind="join" url={joinFormUrl} title="WCRN application form" />
      </section>
    </>
  );
}
