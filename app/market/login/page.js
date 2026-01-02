'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { sendCustomerOtp, verifyCustomerOtp } from '../auth/actions';

export default function CustomerLoginPage() {
    const router = useRouter();
    const [step, setStep] = useState('PHONE');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [debugMsg, setDebugMsg] = useState('');

    async function handleSendOtp(e) {
        e.preventDefault();
        setError('');
        const res = await sendCustomerOtp(phone);
        if (res.success) {
            setStep('OTP');
            setDebugMsg(`(Dev) OTP: ${res.debugOtp}`);
        } else {
            setError(res.message);
        }
    }

    async function handleVerify(e) {
        e.preventDefault();
        const res = await verifyCustomerOtp(phone, otp);
        if (res.success) {
            router.push('/market');
        } else if (res.needRegistration) {
            const params = new URLSearchParams({ phone });
            router.push(`/market/register?${params.toString()}`);
        } else {
            setError(res.message);
        }
    }

    return (
        <div className="container" style={{ maxWidth: '400px', padding: '4rem 1rem', textAlign: 'center' }}>
            <h1 className="h2" style={{ marginBottom: '2rem' }}>Customer Login</h1>

            {step === 'PHONE' ? (
                <form onSubmit={handleSendOtp} className="card" style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Get OTP</button>
                </form>
            ) : (
                <form onSubmit={handleVerify} className="card" style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
                    {debugMsg && <div style={{ fontSize: '0.8rem', color: 'blue', backgroundColor: '#E3F2FD', padding: '0.5rem' }}>{debugMsg}</div>}

                    <div>
                        <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', fontWeight: 500 }}>Enter OTP</label>
                        <input
                            type="text"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.75rem', textAlign: 'center', letterSpacing: '4px', fontSize: '1.2rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Verify</button>
                </form>
            )}
            {error && <p style={{ color: 'var(--color-error)', marginTop: '1rem' }}>{error}</p>}
        </div>
    );
}
