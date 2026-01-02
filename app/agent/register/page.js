'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { registerAgent } from '../auth/actions';

export default function AgentRegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    async function handleSubmit(formData) {
        setLoading(true);
        setError('');
        const res = await registerAgent(formData);
        if (res.success) {
            router.push('/agent');
        } else {
            setError(res.message);
        }
        setLoading(false);
    }

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '2rem 1rem' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h1 className="h2">Agent Registration</h1>
                <p style={{ color: 'var(--color-text-muted)' }}>Join us to empower local farmers.</p>
            </header>

            {error && <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}

            <form action={handleSubmit} className="card" style={{ display: 'grid', gap: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                    <input name="name" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email Address</label>
                    <input name="email" type="email" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Password</label>
                    <input name="password" type="password" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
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
                    {loading ? 'Creating Account...' : 'Register as Agent'}
                </button>
            </form>
        </div>
    );
}
