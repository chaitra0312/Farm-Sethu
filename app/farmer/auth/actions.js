'use server'

import { db } from "@/lib/db";
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// Mock OTP Store (In-memory for prototype, use Redis/DB in prod)
const otpStore = new Map();

export async function sendOtp(phone) {
    // Generate 4-digit OTP
    const otp = Math.floor(1000 + Math.random() * 9000).toString();

    // Store OTP
    otpStore.set(phone, otp);
    console.log(`[MOCK SMS] OTP for ${phone}: ${otp}`);

    // In real app, call SMS gateway here
    return { success: true, message: "OTP Sent", debugOtp: otp };
}

export async function verifyOtpAndLogin(phone, otp) {
    const storedOtp = otpStore.get(phone);

    if (!storedOtp || storedOtp !== otp) {
        return { success: false, message: "Invalid OTP" };
    }

    // Check if user exists
    const farmer = await db.user.findUnique({
        where: { phone: phone }
    });

    if (!farmer) {
        // User needs to register
        return { success: false, needRegistration: true };
    }

    // Create Session (Mock Cookie)
    const cookieStore = await cookies();
    cookieStore.set('farmer_session', farmer.id, { secure: true, httpOnly: true });

    // Clear OTP
    otpStore.delete(phone);

    return { success: true };
}

export async function registerFarmer(formData) {
    const name = formData.get('name');
    const phone = formData.get('phone');
    const aadhaarNumber = formData.get('aadhaarNumber');

    // Check if already exists
    const existing = await db.user.findFirst({
        where: {
            OR: [
                { phone: phone },
                { aadhaarNumber: aadhaarNumber }
            ]
        }
    });

    if (existing) {
        return { success: false, message: "User with this Phone or Aadhaar already exists." };
    }

    const newFarmer = await db.user.create({
        data: {
            name,
            phone,
            email: `farmer.${phone}@farmsethu.mock`, // Auto-generate email since it's required unique in schema
            password: 'otp-based-login', // Dummy
            role: 'FARMER',

            // New Fields
            village: formData.get('village'),
            district: formData.get('district'),
            state: formData.get('state'),
            pincode: formData.get('pincode'),
            landSurveyNumber: formData.get('landSurveyNumber'),
            aadhaarNumber: aadhaarNumber,

            // Defaults
            trustScore: 5.0,
            isOrganic: false
        }
    });

    // Auto Login
    const cookieStore = await cookies();
    cookieStore.set('farmer_session', newFarmer.id, { secure: true, httpOnly: true });

    return { success: true };
}

export async function logoutFarmer() {
    const cookieStore = await cookies();
    cookieStore.delete('farmer_session');
    redirect('/');
}
