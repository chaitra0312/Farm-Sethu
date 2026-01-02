'use server'

import { db } from "@/lib/db";
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// Reuse OTP store concept (In-memory)
// In a real monorepo/structure, this would be a shared utility.
const otpStore = new Map();

export async function sendCustomerOtp(phone) {
    const otp = Math.floor(1000 + Math.random() * 9000).toString();
    otpStore.set(phone, otp);
    console.log(`[CUSTOMER OTP] For ${phone}: ${otp}`);
    return { success: true, message: "OTP Sent", debugOtp: otp };
}

export async function verifyCustomerOtp(phone, otp) {
    const storedOtp = otpStore.get(phone);

    if (!storedOtp || storedOtp !== otp) {
        return { success: false, message: "Invalid OTP" };
    }

    const customer = await db.user.findUnique({
        where: { phone: phone }
    });

    if (!customer) {
        return { success: false, needRegistration: true };
    }

    if (customer.role !== 'CUSTOMER') {
        return { success: false, message: "This phone number is registered as a different role." };
    }

    // Create Session
    const cookieStore = await cookies();
    cookieStore.set('customer_session', customer.id, { secure: true, httpOnly: true });
    otpStore.delete(phone);

    return { success: true };
}

export async function registerCustomer(formData) {
    const name = formData.get('name');
    const phone = formData.get('phone');

    const existing = await db.user.findUnique({ where: { phone } });
    if (existing) {
        return { success: false, message: "Phone number already exists." };
    }

    const newCustomer = await db.user.create({
        data: {
            name,
            phone,
            email: `customer.${phone}@farmsethu.mock`, // Auto-generated for schema constraint
            password: 'otp-customer',
            role: 'CUSTOMER',
            address: formData.get('address'),
            district: formData.get('district'),
            state: formData.get('state'),
            pincode: formData.get('pincode'),
        }
    });

    const cookieStore = await cookies();
    cookieStore.set('customer_session', newCustomer.id, { secure: true, httpOnly: true });

    return { success: true };
}
