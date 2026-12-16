import { Link, useParams } from "react-router-dom";
import { servicePages } from "../../data/services";
import ServicePageTemplate from "./ServicePageTemplate";
import "./Services.scss";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = slug ? servicePages[slug] : undefined;

  if (!service) {
    return (
      <main className="services-page">
        <section className="services-page__hero">
          <div className="services-page__hero-inner">
            <span className="services-page__badge">Jervix Technologies Services</span>
            <h1>Explore our specialized technology and digital growth services.</h1>
            <p>
              The requested service page was not found. Browse all 10 Jervix Technologies
              software, AI, web, mobile, SaaS, cloud, and digital marketing capabilities below.
            </p>
            <div className="service-detail__actions">
              <Link to="/services" className="service-detail__button service-detail__button--primary">
                View All Services
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return <ServicePageTemplate key={service.slug} service={service} />;
}
