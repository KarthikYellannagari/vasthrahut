export default function FullWidthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="container">{children}</main>;
}
