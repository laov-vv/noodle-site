import { redirect } from 'next/navigation';

// Admin page — served from the static /admin/index.html
// Decap CMS is loaded as a standalone SPA to avoid Next.js bundling conflicts
export default function AdminRedirect() {
  redirect('/admin/index.html');
}
