'use client'

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { registerCustomer } from '../auth/actions';

export default function CustomerRegisterPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const phoneParam = searchParams.get('phone') || '';
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(formData) {
        setLoading(true);
        setError('');
        const res = await registerCustomer(formData);
        if (res.success) {
            router.push('/market');
        } else {
            setError(res.message);
        }
        setLoading(false);
    }

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '2rem 1rem' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h1 className="h2">Customer Registration</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>Tell us where to deliver your fresh produce.</p>
            </header>

            {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

            <form action={handleSubmit} className="card" style={{ display: 'grid', gap: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                    <input name="name" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                    <input name="phone" defaultValue={phoneParam} required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', backgroundColor: '#f9f9f9' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Delivery Address</label>
                    <textarea name="address" rows={3} required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', fontFamily: 'inherit' }}></textarea>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>District</label>
                        <input name="district" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>State</label>
                        <input name="state" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                    </div>
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Pincode</label>
                    <input name="pincode" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '1rem' }}>
                    {loading ? 'Creating Account...' : 'Register'}
                </button>
            </form>
        </div>
    );
}
