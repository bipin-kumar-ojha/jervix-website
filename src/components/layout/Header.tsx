import '../layout/Header.scss';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AUTH_CHANGE_EVENT, getAdminSession } from '../../services/leadsApi';

const services = [
  {
    icon: '/assets/mega-icons/ai-color.svg',
    label: 'AI Development',
    href: '/services/ai-development',
    description: 'AI assistants, automation, workflow intelligence, and data-driven tools.',
  },
  {
    icon: '/assets/mega-icons/web-color.svg',
    label: 'Custom Software',
    href: '/services/web-development',
    description: 'Business applications, portals, dashboards, APIs, and integrations.',
  },
  {
    icon: '/assets/generated-icons/web.svg',
    label: 'Web Applications',
    href: '/services/web-development',
    description: 'Modern web apps with clean UX, secure architecture, and scalable code.',
  },
  {
    icon: '/assets/mega-icons/mobile-color.svg',
    label: 'Mobile Applications',
    href: '/services/mobile-app-development',
    description: 'Mobile experiences for customers, employees, and field teams.',
  },
  {
    icon: '/assets/mega-icons/saas-color.svg',
    label: 'SaaS Development',
    href: '/services/saas-development',
    description: 'Subscription platforms, portals, admin systems, and cloud apps.',
  },
  {
    icon: '/assets/workflow-icons/launch-color.svg',
    label: 'Cloud & Enterprise',
    href: '/contact',
    description: 'Cloud solutions, enterprise software, IT consulting, and dedicated teams.',
  },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(getAdminSession()));

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    const syncAuth = () => setIsLoggedIn(Boolean(getAdminSession()));
    window.addEventListener(AUTH_CHANGE_EVENT, syncAuth);
    window.addEventListener('storage', syncAuth);
    return () => {
      window.removeEventListener(AUTH_CHANGE_EVENT, syncAuth);
      window.removeEventListener('storage', syncAuth);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="header">
      <div className="header__container">
        <a href="/" className="header__logo" aria-label="Jervix home">
          <img src="/assets/logo.png" alt="Jervix" />
        </a>

        <nav className="header__nav" aria-label="Primary navigation">
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li className="header__nav-item--mega">
              <a href="/services" aria-haspopup="true">
                Services
                <span className="header__chevron" aria-hidden="true" />
              </a>
              <div className="header__mega-menu" role="menu">
                <div className="header__mega-intro">
                  <span>Services</span>
                  <p>AI and software engineering services for business systems.</p>
                </div>
                <div className="header__mega-links">
                  {services.map((service) => (
                    <a href={service.href} key={service.label} role="menuitem">
                      <span className="header__mega-icon">
                        <img src={service.icon} alt="" />
                      </span>
                      <span>
                        <strong>{service.label}</strong>
                        <small>{service.description}</small>
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </li>
            <li>
              <a href="/solutions">Solutions</a>
            </li>
            <li>
              <a href="/industries">Industries</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/brochure">Prospectus</a>
            </li>
            <li>
              <a href="/careers">Careers</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </nav>

        <div className="header__actions">
          <Link
            to={isLoggedIn ? '/dashboard' : '/login'}
            className="header__link-button"
          >
            {isLoggedIn ? 'Dashboard' : 'Login'}
          </Link>
          <a href="#demo" className="header__button" data-request-demo>
            Get Quote
          </a>
        </div>

        <button
          className={`header__hamburger${mobileMenuOpen ? ' header__hamburger--open' : ''}`}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((value) => !value)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        className={`header__mobile-overlay${mobileMenuOpen ? ' header__mobile-overlay--active' : ''}`}
        onClick={closeMobileMenu}
      />

      <nav
        className={`header__mobile-menu${mobileMenuOpen ? ' header__mobile-menu--open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="header__mobile-top">
          <a href="/" className="header__mobile-logo" onClick={closeMobileMenu}>
            <img src="/assets/logo.png" alt="Jervix" />
          </a>
        </div>

        <div className="header__mobile-scroll">
          <ul className="header__mobile-list">
            <li>
              <a href="/" onClick={closeMobileMenu}>Home</a>
            </li>
            <li>
              <details className="header__mobile-services">
                <summary>
                  Services
                  <span className="header__chevron" aria-hidden="true" />
                </summary>
                <div>
                  {services.map((service) => (
                    <a href={service.href} key={service.label} onClick={closeMobileMenu}>
                      <img src={service.icon} alt="" />
                      <span>{service.label}</span>
                    </a>
                  ))}
                </div>
              </details>
            </li>
            <li>
              <a href="/solutions" onClick={closeMobileMenu}>Solutions</a>
            </li>
            <li>
              <a href="/industries" onClick={closeMobileMenu}>Industries</a>
            </li>
            <li>
              <a href="/about" onClick={closeMobileMenu}>About</a>
            </li>
            <li>
              <a href="/brochure" onClick={closeMobileMenu}>Prospectus</a>
            </li>
            <li>
              <a href="/careers" onClick={closeMobileMenu}>Careers</a>
            </li>
            <li>
              <a href="/contact" onClick={closeMobileMenu}>Contact</a>
            </li>
          </ul>
        </div>

        <div className="header__mobile-footer">
          <p className="header__mobile-note">
            AI &amp; software engineering partner
          </p>
          <div className="header__mobile-actions">
            <Link
              to={isLoggedIn ? '/dashboard' : '/login'}
              className="header__link-button"
              onClick={closeMobileMenu}
            >
              {isLoggedIn ? 'Dashboard' : 'Login'}
            </Link>
            <a href="#demo" className="header__button" onClick={closeMobileMenu} data-request-demo>
              Get Quote
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
