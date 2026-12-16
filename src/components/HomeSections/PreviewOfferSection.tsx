import { Link } from "react-router-dom";
import { useDemoPreview } from "../../context/DemoPreviewContext";

export default function PreviewOfferSection() {
  const { openModal } = useDemoPreview();

  return (
    <section
      className="preview-offer"
      id="free-homepage-offer"
      aria-labelledby="preview-offer-heading"
    >
      <div className="page-container">
        <div className="preview-offer__box">
          <div className="preview-offer__copy">
            <span className="eyebrow">Complimentary Business Offer · ₹0 Upfront</span>
            <h2 id="preview-offer-heading">
              Book your custom business homepage <span>for free.</span>
            </h2>
            <p>
              Share your business goals with Jervix Technologies and receive a tailor-made,
              mobile-ready website homepage crafted within 24 hours—helping startups and growing
              businesses launch cleanly with zero upfront cost or obligation.
            </p>

            <div className="preview-offer__actions">
              <button
                type="button"
                className="primary-action"
                onClick={() => openModal("home_page")}
              >
                Book Free Homepage →
              </button>
              <Link to="/connect" className="secondary-action">
                Quick Connect →
              </Link>
            </div>
          </div>

          <div className="preview-offer__card" aria-label="Free homepage offer highlights">
            <div className="preview-offer__card-bar">
              <span />
              <span />
              <span />
              <em>www.jervix.com · Homepage Offer</em>
            </div>
            <div className="preview-offer__card-body">
              <span className="preview-offer__badge">Zero Upfront Cost</span>
              <strong>Custom Homepage Built in 24 Hours</strong>
              <ul>
                <li>Modern layout tailored to your brand &amp; industry</li>
                <li>Mobile-first, fast-loading &amp; SEO-ready architecture</li>
                <li>Zero payment or long-term contract required</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
