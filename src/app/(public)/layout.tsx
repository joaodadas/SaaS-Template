export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div>Public</div>
      <div>{children}</div>
    </div>
  );
}
