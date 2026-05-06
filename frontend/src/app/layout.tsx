import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Chatbot from "@/components/Chatbot";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <title>مطبخ أسماء | AI Meal Planner</title>
      </head>
      <body className="antialiased bg-[var(--background)] text-[var(--foreground)] font-sans">
        <AppProvider>
          <LayoutShell>{children}</LayoutShell>
        </AppProvider>
      </body>
    </html>
  );
}

function LayoutShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[var(--color-secondary)] relative">
        {children}
        <Chatbot />
      </main>
    </div>
  );
}
