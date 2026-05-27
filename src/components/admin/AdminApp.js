'use client';

import { useEffect } from 'react';
import CMS from 'decap-cms-app';

export default function AdminApp() {
  useEffect(() => {
    CMS.init();
  }, []);

  return <div id="nc-root" />;
}
