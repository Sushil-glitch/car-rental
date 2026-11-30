import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Every route change should land the visitor at the top of the new page.
 * Mounted once near the router root.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window.HTMLElement.prototype ? 'instant' : 'auto' });
  }, [pathname]);

  return null;
}
