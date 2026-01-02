'use client'

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { sendOtp, verifyOtpAndLogin } from '../auth/actions';

export default function FarmerLoginPage() {
    const router = useRouter();
    const [step, setStep] = useState('PHONE'); // PHONE | OTP
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [debugMsg, setDebugMsg] = useState('');

    async function handleSendOtp(e) {
        e.preventDefault();
        setError('');
        const res = await sendOtp(phone);
        if (res.success) {
            setStep('OTP');
            setDebugMsg(`(Development Mode) Your OTP is: ${res.debugOtp}`);
        } else {
            setError(res.message);
        }
    }

    async function handleVerify(e) {
        e.preventDefault();
        setError('');
        const res = await verifyOtpAndLogin(phone, otp);

        if (res.success) {
            router.push('/farmer'); // Dashboard
        } else if (res.needRegistration) {
            // Redirect to register with phone pre-filled
            const params = new URLSearchParams({ phone });
            router.push(`/farmer/register?${params.toString()}`);
        } else {
            setError(res.message);
        }
    }

    return (
        <div className="container" style={{ maxWidth: '400px', padding: '4rem 1rem', textAlign: 'center' }}>
            <h1 className="h2" style={{ marginBottom: '2rem' }}>Farmer Login</h1>

            {step === 'PHONE' ? (
                <form onSubmit={handleSendOtp} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', fontWeight: 500 }}>Phone Number</label>
                        <input
                            type="tel"
                            placeholder="Enter mobile number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)' }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Get OTP</button>
                </form>
            ) : (
                <form onSubmit={handleVerify} className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {debugMsg && <div style={{ fontSize: '0.8rem', color: 'blue', backgroundColor: '#E3F2FD', padding: '0.5rem' }}>{debugMsg}</div>}

                    <div>
                        <label style={{ display: 'block', textAlign: 'left', marginBottom: '0.5rem', fontWeight: 500 }}>Enter OTP</label>
                        <input
                            type="text"
                            placeholder="XXXX"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', textAlign: 'center', letterSpacing: '4px', fontSize: '1.2rem' }}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">Verify & Login</button>
                    <button type="button" onClick={() => setStep('PHONE')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary)' }}>Change Number</button>
                </form>
            )}

            {error && <p style={{ color: 'var(--color-error)', marginTop: '1rem' }}>{error}</p>}
        </div>
    );
}
