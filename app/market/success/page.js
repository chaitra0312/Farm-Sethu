import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function SuccessPage() {
    return (
        <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
            <div style={{ color: 'var(--color-success)', marginBottom: '1rem' }}>
                <CheckCircle size={64} />
            </div>
            <h1 className="h2">Order Placed Successfully!</h1>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '400px', margin: '0 auto 2rem' }}>
                Your pre-order has been sent to the farmer. You will be notified when the harvest is ready for delivery.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link href="/market" className="btn btn-secondary">Continue Shopping</Link>
                <Link href="/" className="btn btn-primary">Go Home</Link>
            </div>
        </div>
    );
}
