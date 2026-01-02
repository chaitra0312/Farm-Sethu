import Link from 'next/link';
import { getMarketProducts } from './actions';
import { Filter, Star, Leaf, MapPin, Quote } from 'lucide-react';

export default async function MarketPage(props) {
    const searchParams = await props.searchParams;
    const category = searchParams.category || 'All';
    const products = await getMarketProducts(category);

    const categories = [
        { id: 'All', label: 'All (అన్ని)' },
        { id: 'Vegetable', label: 'Vegetable (కూరగాయలు)' },
        { id: 'Fruit', label: 'Fruit (పండ్లు)' },
        { id: 'Grain', label: 'Grain (ధాన్యాలు)' },
        { id: 'Leafy Green', label: 'Leafy Green (ఆకుకూరలు)' }
    ];

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h1 className="h2" style={{ color: 'var(--color-primary)' }}>Fresh Market</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>Direct from local farmers to your doorstep.</p>
            </header>

            {/* Categories */}
            <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                {categories.map(cat => (
                    <Link
                        key={cat.id}
                        href={`/market?category=${cat.id}`}
                        style={{
                            padding: '0.5rem 1rem',
                            borderRadius: '2rem',
                            border: '1px solid var(--color-border)',
                            backgroundColor: category === cat.id ? 'var(--color-primary)' : 'var(--color-surface)',
                            color: category === cat.id ? 'white' : 'var(--color-text)',
                            whiteSpace: 'nowrap',
                            fontSize: '0.9rem'
                        }}
                    >
                        {cat.label}
                    </Link>
                ))}
            </div>

            {/* Product Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {products.map(product => {
                    // Get basic review info
                    const reviews = product.farmer.receivedReviews || [];
                    const topReview = reviews.length > 0 ? reviews[0] : null;

                    return (
                        <Link href={`/market/${product.id}`} key={product.id} className="card" style={{ textDecoration: 'none', transition: 'transform 0.2s', display: 'flex', flexDirection: 'column' }}>
                            {/* Product Header */}
                            <div style={{
                                height: '160px',
                                backgroundColor: '#ECEFF1',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#90A4AE',
                                fontSize: '1.2rem',
                                fontWeight: 500
                            }}>
                                {product.name}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <h3 className="h3" style={{ fontSize: '1.25rem', margin: 0 }}>{product.name}</h3>
                                <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>₹{product.price}<small>/{product.unit}</small></span>
                            </div>

                            {/* Farmer Info */}
                            <div style={{
                                backgroundColor: '#FAFAFA',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-sm)',
                                marginBottom: '1rem',
                                border: '1px solid #EEEEEE'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                    <span style={{ fontWeight: 500, fontSize: '0.95rem' }}>{product.farmer.farmName}</span>
                                    <span style={{ fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '2px', backgroundColor: '#FFF8E1', color: '#FBC02D', padding: '1px 4px', borderRadius: '4px' }}>
                                        <Star size={12} fill="#FBC02D" /> {product.farmer.trustScore}
                                    </span>
                                </div>
                                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                    <MapPin size={12} /> {product.farmer.district}, {product.farmer.state}
                                </div>
                                {product.farmer.isOrganic && (
                                    <div style={{ marginTop: '0.25rem', color: '#2E7D32', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Leaf size={12} /> Certified Organic
                                    </div>
                                )}
                            </div>

                            {/* Review Snippet */}
                            {topReview ? (
                                <div style={{ fontSize: '0.85rem', color: '#666', fontStyle: 'italic', display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
                                    <Quote size={16} style={{ flexShrink: 0, opacity: 0.5 }} />
                                    <div>
                                        "{topReview.comment}"
                                    </div>
                                </div>
                            ) : (
                                <div style={{ fontSize: '0.85rem', color: '#AAA', fontStyle: 'italic', marginTop: 'auto' }}>
                                    No reviews yet.
                                </div>
                            )}
                        </Link>
                    );
                })}
                {products.length === 0 && (
                    <p style={{ color: 'var(--color-text-muted)' }}>No products found in this category.</p>
                )}
            </div>
        </div>
    );
}
