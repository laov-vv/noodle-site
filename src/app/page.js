import { redirect } from 'next/navigation';

// Root URL → redirect to default locale
export default function RootPage() {
  redirect('/uz');
}
