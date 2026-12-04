import type { ReactNode } from 'react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

type AppShellProps = { children: ReactNode; className?: string };

const AppShell = ({ children, className = '' }: AppShellProps) => (
  <div className={'portfolio-shell ' + className}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <SiteNav />
    <main className="page-transition" id="main-content" tabIndex={-1}>{children}</main>
    <SiteFooter />
  </div>
);

export default AppShell;
