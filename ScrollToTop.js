// client/src/ScrollToTop.js

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // This function runs every time the pathname (route) changes
    window.scrollTo(0, 0);
  }, [pathname]);

  return null; // This component doesn't render any visible content
};

export default ScrollToTop;