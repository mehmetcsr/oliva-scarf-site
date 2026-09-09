import type { Metadata } from 'next';
import './admin.css';

export const metadata: Metadata = {
  title: 'Oliva Yönetim Paneli',
  description: 'Oliva Scarf mağaza yönetim paneli.',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
