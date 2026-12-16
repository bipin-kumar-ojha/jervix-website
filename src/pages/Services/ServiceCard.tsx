import { Link } from "react-router-dom";
import type { ServiceSummary } from "../../data/services";

type ServiceCardProps = {
  service: ServiceSummary;
  index: number;
};

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <Link to={`/services/${service.slug}`} className="services-page__card">
      <div className="services-page__card-head">
        <div className="services-page__card-icon">
          <img src={service.icon} alt="" aria-hidden="true" width={30} height={30} />
        </div>
        <span className="services-page__card-index">{num}</span>
      </div>

      <div className="services-page__card-body">
        <span className="services-page__card-tag">{service.keyword}</span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
      </div>

      <div className="services-page__card-foot">
        <span>Explore {service.shortTitle}</span>
        <span className="services-page__card-arrow" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M3.5 8h9M8.5 3.5 13 8l-4.5 4.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
