import Link from "next/link";
import { Tractor, ShoppingBasket, Users, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", padding: "2rem" }}>
      <header style={{ textAlign: "center", marginBottom: "4rem" }}>
        <h1 style={{ fontSize: "3rem", color: "var(--color-primary)" }}>Farmsethu</h1>
        <p style={{ fontSize: "1.2rem", color: "var(--color-secondary)" }}>Bridging Farmers and Consumers Directly</p>
      </header>

      <main className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "2rem"
        }}>

          {/* Farmer Card */}
          <Link href="/farmer/login" className="card" style={{ textDecoration: 'none', textAlign: 'center', transition: 'transform 0.2s' }}>
            <div style={{ color: "var(--color-primary)", marginBottom: "1rem" }}>
              <Tractor size={48} />
            </div>
            <h2 className="h3">For Farmers</h2>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
              Upload produce, manage prices, and track earnings.
            </p>
            <span className="btn btn-primary">Login / Register</span>
          </Link>

          {/* Customer Card */}
          <Link href="/market/login" className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
            <div style={{ color: "var(--color-primary)", marginBottom: "1rem" }}>
              <ShoppingBasket size={48} />
            </div>
            <h2 className="h3">For Customers</h2>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
              Discover fresh, local, organic produce near you.
            </p>
            <span className="btn btn-secondary">Login / Register</span>
          </Link>

          {/* Agent Card */}
          <Link href="/agent/login" className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
            <div style={{ color: "var(--color-primary)", marginBottom: "1rem" }}>
              <Users size={48} />
            </div>
            <h2 className="h3">For Agents</h2>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
              Onboard farmers and manage local logistics.
            </p>
            <span className="btn btn-secondary">Agent Login</span>
          </Link>

          {/* Admin Card */}
          <Link href="/admin" className="card" style={{ textDecoration: 'none', textAlign: 'center' }}>
            <div style={{ color: "var(--color-primary)", marginBottom: "1rem" }}>
              <ShieldCheck size={48} />
            </div>
            <h2 className="h3">Admin</h2>
            <p style={{ color: "var(--color-text-muted)", marginBottom: "1.5rem" }}>
              Monitor platform activity and sustainability.
            </p>
            <span className="btn btn-secondary">Admin Panel</span>
          </Link>

        </div>
      </main>
    </div>
  );
}
