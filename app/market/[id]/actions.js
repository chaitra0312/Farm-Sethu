'use server'

import { placeOrder } from '../actions';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function submitOrder(formData) {
    const productId = formData.get('productId');
    const quantity = parseFloat(formData.get('quantity'));
    const paymentMethod = formData.get('paymentMethod');

    const cookieStore = await cookies();
    const userId = cookieStore.get('customer_session')?.value;

    if (!userId) {
        // If no session, redirect to login with return URL (simplified for now to just login)
        redirect('/market/login');
    }

    await placeOrder(userId, productId, quantity, paymentMethod);
    redirect('/market/success');
}
