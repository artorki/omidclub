import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpLeft, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/site';
import { BrandWordmark } from '../brand/BrandWordmark';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link
          to="/"
          aria-label={`صفحه نخست ${SITE_CONFIG.fullTitle}`}
          onClick={() => setMobileOpen(false)}
        >
          <BrandWordmark />
        </Link>

        <nav className="site-nav" aria-label="ناوبری اصلی">
          {SITE_CONFIG.navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className="site-nav__link"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link to="/membership" className="btn btn--primary btn--sm site-header__desktop-cta">
            <span>درخواست عضویت</span>
            <ArrowUpLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منوی ناوبری'}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={1.75} />
            ) : (
              <Menu size={20} strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`.trim()}
      >
        <div className="container">
          <nav className="mobile-drawer__list" aria-label="ناوبری موبایل">
            {SITE_CONFIG.navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className="mobile-drawer__link"
                onClick={() => setMobileOpen(false)}
              >
                <span>{item.label}</span>
                <ArrowUpLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              </NavLink>
            ))}
            <div style={{ paddingBlockStart: 'var(--space-4)' }}>
              <Link
                to="/membership"
                className="btn btn--primary"
                style={{ width: '100%' }}
                onClick={() => setMobileOpen(false)}
              >
                تکمیل فرم عضویت نوجوانان
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
