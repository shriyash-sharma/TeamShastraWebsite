import type { Metadata } from "next";
import Link from "next/link";
import { cities } from "@/lib/seo/cities";
import { features, localSeoFeatureSlugs } from "@/lib/seo/features";
import { solutions } from "@/lib/seo/solutions";
import { buildCityFeatureSlug } from "@/lib/seo/slugs";
import { pageMetadata } from "@/lib/site";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";

export const metadata: Metadata = pageMetadata(
  "/solutions",
  "Workforce & Field Service Solutions India | TeamShastra",
  "Find the TeamShastra page for the job you need done: dispatching technicians, GST bills, attendance, work orders, field expenses or your own trade."
);

export default function SolutionsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="page-hero">
        <div className="section-inner">
          <PageBreadcrumbs label="Solutions" path="/solutions" />
          <span className="eyebrow">Solutions</span>
          <h1>Workforce and field service solutions for India</h1>
          <p className="page-lead">
            Industry-specific and feature-focused solutions for field service, GST invoicing, attendance, technician management, work orders, and expenses — with links to city pages across India.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <h2>Feature solutions</h2>
          <div className="card-grid">
            {features.map((feature) => (
              <article className="card" key={feature.slug}>
                <h3>{feature.headline}</h3>
                <p>{feature.description}</p>
                {localSeoFeatureSlugs.includes(feature.slug) ? (
                  <nav className="seo-index-links" aria-label={`${feature.name} city links`}>
                    <Link href={`/${buildCityFeatureSlug(feature.slug, "mumbai")}`}>Mumbai</Link>
                    <Link href={`/${buildCityFeatureSlug(feature.slug, "delhi")}`}>Delhi</Link>
                    <Link href={`/${buildCityFeatureSlug(feature.slug, "bengaluru")}`}>Bengaluru</Link>
                    <Link href={`/${buildCityFeatureSlug(feature.slug, "pune")}`}>Pune</Link>
                    <Link href="/locations">All cities</Link>
                  </nav>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="section-inner">
          <h2>Industry solutions</h2>
          <div className="card-grid">
            {solutions.map((solution) => (
              <article className="card" key={solution.slug}>
                <h3><Link href={`/${solution.slug}`}>{solution.title}</Link></h3>
                <p>{solution.metaDescription}</p>
                <nav className="seo-index-links" aria-label={`${solution.title} city links`}>
                  {solution.relatedCitySlugs.slice(0, 4).map((citySlug) => {
                    const city = cities.find((c) => c.slug === citySlug);
                    return city ? (
                      <Link key={citySlug} href={`/${buildCityFeatureSlug("field-service-management", citySlug)}`}>
                        {city.name}
                      </Link>
                    ) : null;
                  })}
                </nav>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-inner seo-prose">
          <h2>Feature and industry guides</h2>
          <p>
            Read a detailed guide for <Link href="/features">every TeamShastra feature</Link>, or find the page for{" "}
            <Link href="/industries">your type of field service business</Link>, from CCTV installers to lift maintenance.
          </p>
        </div>
      </section>

      <section className="section alt">
        <div className="section-inner seo-prose">
          <h2>Browse by city</h2>
          <p>Find workforce management and field service pages for your city.</p>
          <p><Link href="/locations">View all {cities.length} cities →</Link></p>
        </div>
      </section>
    </main>
  );
}
