import "./globals.css";

export const metadata = {
  title: "Farmsethu - Farm to Fork",
  description: "Connect directly with farmers for fresh, sustainable produce.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ backgroundColor: 'var(--color-primary)', color: 'white', padding: '1rem', position: 'sticky', top: 0, show: 'block', zIndex: 100 }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="/" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Farmsethu</a>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="/market" style={{ opacity: 0.9 }}>Market</a>
              <a href="/farmer" style={{ opacity: 0.9 }}>Farmer</a>
              <a href="/agent" style={{ opacity: 0.9 }}>Agent</a>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
