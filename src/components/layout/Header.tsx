import '../layout/Header.scss';
import { type FocusEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AUTH_CHANGE_EVENT, getAdminSession } from '../../services/leadsApi';

const services = [
  {
    icon: '/assets/mega-icons/ai-color.svg',
    label: 'AI Development',
    href: '/services/ai-development',
    description: 'AI assistants, RAG pipelines, automation workflows, and domain intelligence.',
  },
  {
    icon: '/assets/mega-icons/web-color.svg',
    label: 'Custom Software',
    href: '/services/custom-software',
    description: 'Business applications, internal portals, dashboards, APIs, and integrations.',
  },
  {
    icon: '/assets/generated-icons/web.svg',
    label: 'Web Applications',
    href: '/services/web-applications',
    description: 'Modern React, Next.js, and Node.js web apps engineered for speed and scale.',
  },
  {
    icon: '/assets/mega-icons/mobile-color.svg',
    label: 'Mobile Applications',
    href: '/services/mobile-applications',
    description: 'Mobile apps and reliable backend APIs for customers, teams, and operations.',
  },
  {
    icon: '/assets/mega-icons/saas-color.svg',
    label: 'SaaS Development',
    href: '/services/saas-development',
    description: 'Multi-tenant subscription platforms, RBAC portals, billing, and cloud apps.',
  },
  {
    icon: '/assets/workflow-icons/launch-color.svg',
    label: 'Cloud & Enterprise',
    href: '/services/cloud-enterprise',
    description: 'Cloud infrastructure, enterprise systems, IT consulting, and dedicated teams.',
  },
];

function ProductIcon({ id }: { id: 'jervixone' | 'email-campaign' }) {
  if (id === 'email-campaign') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7 8.5 5.8L20.5 7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </svg>
  );
}

const products: Array<{
  id: 'jervixone' | 'email-campaign';
  label: string;
  href: string;
  description: string;
  icon: string;
}> = [
  {
    id: 'jervixone',
    label: 'JervixOne',
    href: '/solutions',
    description: 'Workforce, HR & Organization OS',
    icon: '/assets/mega-icons/saas-color.svg',
  },
  {
    id: 'email-campaign',
    label: 'JervixMail',
    href: '/products/jervixmail',
    description: 'Templates, Groups, CSV & Bulk Mail',
    icon: '/assets/mega-icons/marketing-color.svg',
  },
];

const Header = () => {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginMenuOpen, setLoginMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => Boolean(getAdminSession()));
  const loginMenuRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLLIElement>(null);
  const productsMenuRef = useRef<HTMLLIElement>(null);
  const megaCloseTimerRef = useRef<number | null>(null);
  const productsCloseTimerRef = useRef<number | null>(null);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const closeLoginMenu = () => setLoginMenuOpen(false);

  const clearMegaTimer = useCallback(() => {
    if (megaCloseTimerRef.current !== null) {
      window.clearTimeout(megaCloseTimerRef.current);
      megaCloseTimerRef.current = null;
    }
  }, []);

  const clearProductsTimer = useCallback(() => {
    if (productsCloseTimerRef.current !== null) {
      window.clearTimeout(productsCloseTimerRef.current);
      productsCloseTimerRef.current = null;
    }
  }, []);

  const closeMegaMenuNow = useCallback(() => {
    clearMegaTimer();
    setMegaMenuOpen(false);
    if (
      document.activeElement instanceof HTMLElement &&
      megaMenuRef.current?.contains(document.activeElement)
    ) {
      document.activeElement.blur();
    }
  }, [clearMegaTimer]);

  const closeProductsMenuNow = useCallback(() => {
    clearProductsTimer();
    setProductsMenuOpen(false);
    if (
      document.activeElement instanceof HTMLElement &&
      productsMenuRef.current?.contains(document.activeElement)
    ) {
      document.activeElement.blur();
    }
  }, [clearProductsTimer]);

  const openMegaMenu = useCallback(() => {
    clearMegaTimer();
    closeProductsMenuNow();
    setMegaMenuOpen(true);
  }, [clearMegaTimer, closeProductsMenuNow]);

  const openProductsMenu = useCallback(() => {
    clearProductsTimer();
    closeMegaMenuNow();
    setProductsMenuOpen(true);
  }, [clearProductsTimer, closeMegaMenuNow]);

  const scheduleCloseMegaMenu = useCallback(() => {
    clearMegaTimer();
    megaCloseTimerRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
      megaCloseTimerRef.current = null;
    }, 220);
  }, [clearMegaTimer]);

  const scheduleCloseProductsMenu = useCallback(() => {
    clearProductsTimer();
    productsCloseTimerRef.current = window.setTimeout(() => {
      setProductsMenuOpen(false);
      productsCloseTimerRef.current = null;
    }, 220);
  }, [clearProductsTimer]);

  const handleMegaBlur = useCallback(
    (event: FocusEvent<HTMLLIElement>) => {
      if (!megaMenuRef.current?.contains(event.relatedTarget as Node | null)) {
        scheduleCloseMegaMenu();
      }
    },
    [scheduleCloseMegaMenu],
  );

  const handleProductsBlur = useCallback(
    (event: FocusEvent<HTMLLIElement>) => {
      if (!productsMenuRef.current?.contains(event.relatedTarget as Node | null)) {
        scheduleCloseProductsMenu();
      }
    },
    [scheduleCloseProductsMenu],
  );

  const closeAllNavMenusNow = useCallback(() => {
    closeMegaMenuNow();
    closeProductsMenuNow();
  }, [closeMegaMenuNow, closeProductsMenuNow]);

  useEffect(() => {
    closeMegaMenuNow();
    closeProductsMenuNow();
    setLoginMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname, closeMegaMenuNow, closeProductsMenuNow]);

  useEffect(() => {
    return () => {
      clearMegaTimer();
      clearProductsTimer();
    };
  }, [clearMegaTimer, clearProductsTimer]);

  useEffect(() => {
    if (!megaMenuOpen && !productsMenuOpen) {
      return;
    }

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (megaMenuRef.current && !megaMenuRef.current.contains(target)) {
        closeMegaMenuNow();
      }
      if (productsMenuRef.current && !productsMenuRef.current.contains(target)) {
        closeProductsMenuNow();
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMegaMenuNow();
        closeProductsMenuNow();
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [closeMegaMenuNow, closeProductsMenuNow, megaMenuOpen, productsMenuOpen]);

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
    if (!loginMenuOpen) {
      return;
    }

    const onPointerDown = (event: MouseEvent) => {
      if (loginMenuRef.current && !loginMenuRef.current.contains(event.target as Node)) {
        setLoginMenuOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLoginMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [loginMenuOpen]);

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
        <Link to="/" className="header__logo" aria-label="Jervix home">
          <img src="/assets/logo.png" alt="Jervix" />
        </Link>

        <nav className="header__nav" aria-label="Primary navigation">
          <ul>
            <li onMouseEnter={closeAllNavMenusNow}>
              <Link to="/">Home</Link>
            </li>
            <li
              ref={megaMenuRef}
              className={`header__nav-item--mega${megaMenuOpen ? ' header__nav-item--mega--open' : ''}`}
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
              onFocus={openMegaMenu}
              onBlur={handleMegaBlur}
            >
              <Link
                to="/services"
                aria-haspopup="true"
                aria-expanded={megaMenuOpen}
                onClick={closeMegaMenuNow}
              >
                Services
                <span className="header__chevron" aria-hidden="true" />
              </Link>
              <div
                className="header__mega-menu"
                role="menu"
                aria-label="Services menu"
                onMouseEnter={openMegaMenu}
              >
                <div className="header__mega-intro">
                  <div className="header__mega-intro-copy">
                    <span className="header__mega-kicker">Our Capabilities</span>
                    <strong>Software &amp; AI built to scale.</strong>
                    <p>
                      From custom SaaS and AI workflows to high-converting business websites, delivered through a clear SDLC.
                    </p>
                  </div>
                  <div className="header__mega-cta">
                    <Link
                      to="/services"
                      className="header__mega-cta-primary"
                      onClick={closeMegaMenuNow}
                    >
                      View all services
                      <span aria-hidden="true">→</span>
                    </Link>
                    <Link
                      to="/connect"
                      className="header__mega-cta-secondary"
                      onClick={closeMegaMenuNow}
                    >
                      Quick connect &amp; JervixOne
                    </Link>
                  </div>
                </div>
                <div className="header__mega-links">
                  {services.map((service) => (
                    <Link
                      to={service.href}
                      key={service.label}
                      role="menuitem"
                      className="header__mega-card"
                      onClick={closeMegaMenuNow}
                    >
                      <span className="header__mega-icon">
                        <img src={service.icon} alt="" />
                      </span>
                      <span className="header__mega-text">
                        <strong>{service.label}</strong>
                        <small>{service.description}</small>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </li>
            <li
              ref={productsMenuRef}
              className={`header__nav-item--dropdown${productsMenuOpen ? ' header__nav-item--dropdown--open' : ''}`}
              onMouseEnter={openProductsMenu}
              onMouseLeave={scheduleCloseProductsMenu}
              onFocus={openProductsMenu}
              onBlur={handleProductsBlur}
            >
              <Link
                to="/solutions"
                aria-haspopup="true"
                aria-expanded={productsMenuOpen}
                onMouseEnter={openProductsMenu}
                onClick={closeProductsMenuNow}
              >
                Products
                <span className="header__chevron" aria-hidden="true" />
              </Link>
              <div
                className="header__products-menu"
                role="menu"
                aria-label="Products menu"
                onMouseEnter={openProductsMenu}
              >
                {products.map((product) => {
                  const isActive =
                    (product.href === '/solutions' && pathname === '/solutions') ||
                    (product.href === '/products/jervixmail' &&
                      (pathname === '/products/jervixmail' ||
                        pathname === '/products/email-campaign'));
                  return (
                    <Link
                      to={product.href}
                      key={product.label}
                      role="menuitem"
                      className={`header__products-item header__products-item--${product.id}${
                        isActive ? ' is-active' : ''
                      }`}
                      onClick={closeProductsMenuNow}
                    >
                      <span className="header__products-icon">
                        <ProductIcon id={product.id} />
                      </span>
                      <span className="header__products-text">
                        <strong>{product.label}</strong>
                        <small>{product.description}</small>
                      </span>
                      <span className="header__products-arrow" aria-hidden="true">→</span>
                    </Link>
                  );
                })}
              </div>
            </li>
            <li onMouseEnter={closeAllNavMenusNow}>
              <Link to="/industries">Industries</Link>
            </li>
            <li onMouseEnter={closeAllNavMenusNow}>
              <Link to="/about">About</Link>
            </li>
            <li onMouseEnter={closeAllNavMenusNow}>
              <Link to="/brochure">Prospectus</Link>
            </li>
            <li onMouseEnter={closeAllNavMenusNow}>
              <Link to="/careers">Careers</Link>
            </li>
            <li onMouseEnter={closeAllNavMenusNow}>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>

        <div className="header__actions">
          <div
            className={`header__login-menu${loginMenuOpen ? ' header__login-menu--open' : ''}`}
            ref={loginMenuRef}
          >
            <button
              type="button"
              className="header__link-button header__login-trigger"
              aria-expanded={loginMenuOpen}
              aria-haspopup="menu"
              onClick={() => setLoginMenuOpen((value) => !value)}
            >
              <span>{isLoggedIn ? 'Account' : 'Login'}</span>
              <span className="header__chevron" aria-hidden="true" />
            </button>

            <div className="header__login-dropdown" role="menu" aria-label="Login options">
              <a
                href="https://one.jervix.com"
                target="_blank"
                rel="noopener noreferrer"
                className="header__login-option header__login-option--product"
                role="menuitem"
                onClick={closeLoginMenu}
              >
                <span className="header__login-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="8" height="8" rx="2" />
                    <rect x="13" y="3" width="8" height="8" rx="2" />
                    <rect x="3" y="13" width="8" height="8" rx="2" />
                    <path d="M13 17h8m-4-4v8" />
                  </svg>
                </span>
                <span className="header__login-copy">
                  <strong>JervixOne Login</strong>
                  <small>one.jervix.com</small>
                </span>
                <span className="header__login-arrow" aria-hidden="true">↗</span>
              </a>

              <Link
                to={isLoggedIn ? '/dashboard' : '/login'}
                className="header__login-option"
                role="menuitem"
                onClick={closeLoginMenu}
              >
                <span className="header__login-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2 4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Z" />
                    <path d="M9.5 12 11 13.5 14.5 10" />
                  </svg>
                </span>
                <span className="header__login-copy">
                  <strong>{isLoggedIn ? 'Dashboard' : 'Admin Login'}</strong>
                  <small>{isLoggedIn ? 'Open portal dashboard' : 'Sign in to portal'}</small>
                </span>
              </Link>
            </div>
          </div>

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
          <Link to="/" className="header__mobile-logo" onClick={closeMobileMenu}>
            <img src="/assets/logo.png" alt="Jervix" />
          </Link>
        </div>

        <div className="header__mobile-scroll">
          <ul className="header__mobile-list">
            <li>
              <Link to="/" onClick={closeMobileMenu}>Home</Link>
            </li>
            <li>
              <details className="header__mobile-services">
                <summary>
                  Services
                  <span className="header__chevron" aria-hidden="true" />
                </summary>
                <div>
                  {services.map((service) => (
                    <Link to={service.href} key={service.label} onClick={closeMobileMenu}>
                      <img src={service.icon} alt="" />
                      <span>{service.label}</span>
                    </Link>
                  ))}
                </div>
              </details>
            </li>
            <li>
              <details className="header__mobile-services">
                <summary>
                  Products
                  <span className="header__chevron" aria-hidden="true" />
                </summary>
                <div>
                  {products.map((product) => (
                    <Link to={product.href} key={product.label} onClick={closeMobileMenu}>
                      <img src={product.icon} alt="" />
                      <span>{product.label}</span>
                    </Link>
                  ))}
                </div>
              </details>
            </li>
            <li>
              <Link to="/industries" onClick={closeMobileMenu}>Industries</Link>
            </li>
            <li>
              <Link to="/about" onClick={closeMobileMenu}>About</Link>
            </li>
            <li>
              <Link to="/brochure" onClick={closeMobileMenu}>Prospectus</Link>
            </li>
            <li>
              <Link to="/careers" onClick={closeMobileMenu}>Careers</Link>
            </li>
            <li>
              <Link to="/contact" onClick={closeMobileMenu}>Contact</Link>
            </li>
          </ul>
        </div>

        <div className="header__mobile-footer">
          <p className="header__mobile-note">
            AI &amp; software engineering partner
          </p>
          <div className="header__mobile-actions">
            <div className="header__mobile-auth-row">
              <a
                href="https://one.jervix.com"
                target="_blank"
                rel="noopener noreferrer"
                className="header__link-button header__link-button--product"
                onClick={closeMobileMenu}
              >
                JervixOne Login
              </a>
              <Link
                to={isLoggedIn ? '/dashboard' : '/login'}
                className="header__link-button"
                onClick={closeMobileMenu}
              >
                {isLoggedIn ? 'Dashboard' : 'Login'}
              </Link>
            </div>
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
