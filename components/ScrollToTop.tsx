'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToTop() {
  const pathname = usePathname();
  
  useEffect(() => {
    // Force scroll to top on route change as requested
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
