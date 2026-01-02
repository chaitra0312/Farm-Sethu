import Link from 'next/link';
import { getFarmerStats } from './actions';
import { TrendingUp, Sprout, ShoppingBag, Plus } from 'lucide-react';

export default async function FarmerDashboard() {
    const { farmer, stats, products } = await getFarmerStats();

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="h2" style={{ color: 'var(--color-primary)' }}>Welcome, {farmer.name}</h1>
                    <p style={{ color: 'var(--color-text-muted)' }}>{farmer.farmName} • {farmer.address}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div className="btn btn-secondary" style={{ fontSize: '0.9rem' }}>Trust Score: {farmer.trustScore} ⭐</div>
                </div>
            </header>

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>
                        <TrendingUp size={20} /> Total Income
                    </div>
                    <div className="h2">₹{stats.income}</div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>
                        <Sprout size={20} /> Fertilizer Credits
                    </div>
                    <div className="h2" style={{ color: 'var(--color-success)' }}>{stats.credits} pts</div>
                </div>

                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--color-text-muted)' }}>
                        <ShoppingBag size={20} /> Active Orders
                    </div>
                    <div className="h2">{stats.activeOrders}</div>
                </div>
            </div>

            {/* Products Section */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 className="h3">Your Produce</h2>
                    <Link href="/farmer/add-produce" className="btn btn-primary">
                        <Plus size={18} /> Add Crop
                    </Link>
                </div>

                <div style={{ display: 'grid', gap: '1rem' }}>
                    {products.length === 0 ? (
                        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                            <p>No produce listed yet.</p>
                        </div>
                    ) : (
                        products.map(product => (
                            <div key={product.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 className="h3" style={{ marginBottom: '0.25rem' }}>{product.name}</h3>
                                    <p style={{ color: 'var(--color-text-muted)' }}>
                                        {product.quantity} {product.unit} available • ₹{product.price}/{product.unit}
                                    </p>
                                </div>
                                <div>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        backgroundColor: product.isOrganic ? '#E8F5E9' : '#F5F5F5',
                                        color: product.isOrganic ? '#2E7D32' : '#757575',
                                        fontSize: '0.8rem',
                                        fontWeight: '600'
                                    }}>
                                        {product.isOrganic ? 'ORGANIC' : 'NON-ORGANIC'} (Inherited)
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
}
