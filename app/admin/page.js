import { db } from "@/lib/db";
import { Recycle, TrendingUp, Users } from "lucide-react";

export default async function AdminDashboard() {
    const farmersCount = await db.user.count({ where: { role: "FARMER" } });
    const customersCount = await db.user.count({ where: { role: "CUSTOMER" } });
    const ordersCount = await db.order.count();

    // Fake Waste Data (or real if seeded)
    const wasteLogs = await db.wasteLog.findMany();
    const wasteSaved = wasteLogs.reduce((acc, log) => acc + log.weightKg, 0);
    const creditsDistributed = wasteLogs.reduce((acc, log) => acc + log.creditEarned, 0);

    return (
        <div className="container" style={{ padding: "2rem 1rem" }}>
            <h1 className="h2" style={{ marginBottom: "2rem" }}>Admin & Sustainability Panel</h1>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "3rem" }}>
                <div className="card">
                    <div style={{ color: "var(--color-text-muted)", marginBottom: "0.5rem" }}><Users size={20} /> Total Users</div>
                    <div className="h2">{farmersCount + customersCount}</div>
                    <div style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>{farmersCount} Farmers, {customersCount} Customers</div>
                </div>

                <div className="card">
                    <div style={{ color: "var(--color-text-muted)", marginBottom: "0.5rem" }}><TrendingUp size={20} /> Total Orders</div>
                    <div className="h2">{ordersCount}</div>
                </div>

                <div className="card">
                    <div style={{ color: "var(--color-text-muted)", marginBottom: "0.5rem" }}><Recycle size={20} /> Waste Saved</div>
                    <div className="h2" style={{ color: "var(--color-success)" }}>{wasteSaved.toFixed(1)} kg</div>
                    <div style={{ fontSize: "0.9rem", color: "var(--color-text-muted)" }}>Converted to fertilizer</div>
                </div>
            </div>

            <section className="card">
                <h2 className="h3">System Health</h2>
                <p>All systems operational. Database connected.</p>
            </section>
        </div>
    );
}
