'use client'

import { useState } from 'react';
import { submitOrder } from './actions';
import { QrCode, Truck, CreditCard } from 'lucide-react';

export default function LoadProductPage({ product }) {
    const [paymentMethod, setPaymentMethod] = useState('COD');
    const [quantity, setQuantity] = useState(1);
    const [submitting, setSubmitting] = useState(false);

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <div className="card">
                <div style={{ height: '300px', backgroundColor: '#ECEFF1', borderRadius: 'var(--radius-md) var(--radius-md) 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '2rem', color: '#90A4AE' }}>{product.name}</span>
                </div>
                <div style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                        <div>
                            <h1 className="h2">{product.name}</h1>
                            <p style={{ color: 'var(--color-text-muted)' }}>Sold by {product.farmer.name} ({product.farmer.farmName})</p>
                        </div>
                        <div className="h1" style={{ color: 'var(--color-primary)', fontSize: '2rem' }}>
                            ₹{product.price}<span style={{ fontSize: '1rem', color: 'var(--color-text-muted)' }}>/{product.unit}</span>
                        </div>
                    </div>

                    <p style={{ marginBottom: '2rem', lineHeight: '1.6' }}>
                        {product.description || 'No description available.'}
                    </p>

                    <div style={{ padding: '1.5rem', backgroundColor: '#FAFAFA', borderRadius: 'var(--radius-md)', border: '1px solid #EEEEEE' }}>
                        <h3 className="h3" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Order Details</h3>

                        <form action={(formData) => { setSubmitting(true); submitOrder(formData); }}>
                            <input type="hidden" name="productId" value={product.id} />

                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', fontWeight: 600 }}>Quantity ({product.unit})</label>
                                <input
                                    name="quantity"
                                    type="number"
                                    min="0.5"
                                    max={product.quantity}
                                    step="0.5"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                                />
                            </div>

                            {/* Payment Section */}
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: 600 }}>Payment Method</label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

                                    {/* COD Option */}
                                    <label style={{ cursor: 'pointer' }}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="COD"
                                            checked={paymentMethod === 'COD'}
                                            onChange={() => setPaymentMethod('COD')}
                                            style={{ display: 'none' }}
                                        />
                                        <div style={{
                                            padding: '1rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: `2px solid ${paymentMethod === 'COD' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                            backgroundColor: paymentMethod === 'COD' ? '#F1F8E9' : 'white',
                                            textAlign: 'center',
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'
                                        }}>
                                            <Truck size={24} />
                                            <span style={{ fontWeight: 500 }}>Cash on Delivery</span>
                                        </div>
                                    </label>

                                    {/* Online Option */}
                                    <label style={{ cursor: 'pointer' }}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="ONLINE"
                                            checked={paymentMethod === 'ONLINE'}
                                            onChange={() => setPaymentMethod('ONLINE')}
                                            style={{ display: 'none' }}
                                        />
                                        <div style={{
                                            padding: '1rem',
                                            borderRadius: 'var(--radius-sm)',
                                            border: `2px solid ${paymentMethod === 'ONLINE' ? 'var(--color-primary)' : 'var(--color-border)'}`,
                                            backgroundColor: paymentMethod === 'ONLINE' ? '#F1F8E9' : 'white',
                                            textAlign: 'center',
                                            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem'
                                        }}>
                                            <CreditCard size={24} />
                                            <span style={{ fontWeight: 500 }}>Online / QR</span>
                                        </div>
                                    </label>
                                </div>

                                {/* QR Code Display */}
                                {paymentMethod === 'ONLINE' && (
                                    <div style={{ marginTop: '1.5rem', textAlign: 'center', padding: '1rem', border: '1px dashed var(--color-primary)', borderRadius: 'var(--radius-sm)', backgroundColor: '#fff' }}>
                                        <p style={{ marginBottom: '1rem', fontWeight: 600 }}>Scan to Pay ₹{(product.price * quantity).toFixed(2)}</p>
                                        <div style={{ margin: '0 auto', width: '150px', height: '150px', backgroundColor: '#212121', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', borderRadius: '8px' }}>
                                            <QrCode size={80} />
                                        </div>
                                        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#666' }}>Mock Payment Gateway</p>
                                    </div>
                                )}
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
                                {submitting ? 'Processing...' : (paymentMethod === 'ONLINE' ? 'Verify & Place Order' : 'Confirm Order')}
                            </button>
                        </form>

                        <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '1rem', textAlign: 'center' }}>
                            {product.quantity} {product.unit} currently available.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
