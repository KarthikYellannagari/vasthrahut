export default function FullWidthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="container flex-1 bg-background/80 backdrop-blur-sm">
      {children}
    </main>
  );
}
