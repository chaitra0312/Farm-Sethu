import Link from 'next/link';
import { Users, UserPlus } from 'lucide-react';
import { db } from "@/lib/db";

export default async function AgentDashboard() {
    // Mock Agent View - Showing all farmers for demo
    const farmers = await db.user.findMany({
        where: { role: 'FARMER' },
        select: { id: true, name: true, farmName: true, phone: true, trustScore: true }
    });

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 className="h2">Agent Dashboard</h1>
                <Link href="/agent/register-farmer" className="btn btn-primary">
                    <UserPlus size={18} /> Onboard Farmer
                </Link>
            </header>

            <section>
                <h2 className="h3" style={{ marginBottom: '1rem' }}><Users size={20} style={{ display: 'inline', marginRight: '0.5rem' }} /> Managed Farmers</h2>
                <div style={{ display: 'grid', gap: '1rem' }}>
                    {farmers.map(farmer => (
                        <div key={farmer.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 className="h3" style={{ fontSize: '1.2rem', margin: 0 }}>{farmer.name}</h3>
                                <p style={{ color: 'var(--color-text-muted)' }}>{farmer.farmName} • {farmer.phone}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontWeight: 'bold' }}>Trust: {farmer.trustScore}</div>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-primary)', cursor: 'pointer' }}>View Activity</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
