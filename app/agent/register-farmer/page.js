'use client'

import { registerFarmer } from '../actions';
import { useRouter } from 'next/navigation';

export default function RegisterFarmerPage() {
    const router = useRouter();

    async function handleSubmit(formData) {
        await registerFarmer(formData);
        router.push('/agent');
    }

    return (
        <div className="container" style={{ maxWidth: '600px', padding: '2rem 1rem' }}>
            <h1 className="h2" style={{ marginBottom: '2rem' }}>Register New Farmer</h1>

            <form action={handleSubmit} className="card" style={{ display: 'grid', gap: '1.5rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                    <input name="name" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                    <input name="phone" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Farm Name</label>
                    <input name="farmName" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Location / Address</label>
                    <input name="address" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }} />
                </div>

                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>Create Profile</button>
            </form>
        </div>
    );
}
