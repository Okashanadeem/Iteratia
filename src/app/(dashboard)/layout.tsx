import { Navbar } from '@/components/shared/Navbar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container max-w-screen-2xl py-6 mx-auto px-4">
        {children}
      </main>
    </div>
  );
}
