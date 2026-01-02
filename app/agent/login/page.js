'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { loginAgent } from '../auth/actions';

export default function AgentLoginPage() {
    const router = useRouter();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(formData) {
        setLoading(true);
        setError('');
        const res = await loginAgent(formData);
        if (res.success) {
            router.push('/agent');
        } else {
            setError(res.message);
        }
        setLoading(false);
    }

    return (
        <div className="container" style={{ maxWidth: '400px', padding: '4rem 1rem', textAlign: 'center' }}>
            <h1 className="h2" style={{ marginBottom: '2rem' }}>Agent Login</h1>

            <form action={handleSubmit} className="card" style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
                <div>
                    <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', fontWeight: 500 }}>Email Address</label>
                    <input
                        name="email"
                        type="email"
                        required
                        style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                    />
                </div>

                <div>
                    <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', fontWeight: 500 }}>Password</label>
                    <input
                        name="password"
                        type="password"
                        required
                        style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                    />
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Logging in...' : 'Sign In'}
                </button>
            </form>

            {error && <p style={{ color: 'var(--color-error)', marginTop: '1rem' }}>{error}</p>}

            <p style={{ marginTop: '2rem', color: 'var(--color-text-muted)' }}>
                New Agent? <Link href="/agent/register" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>Create Account</Link>
            </p>
        </div>
    );
}
