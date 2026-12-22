export default function SiteLayout({ children }) {
  return (
    <>
      <header className="site-header">
        <span className="site-brand">GetFit</span>
      </header>
      <main className="site-main">{children}</main>
    </>
  );
}
