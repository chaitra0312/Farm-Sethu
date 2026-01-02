'use server'

import { db } from "@/lib/db";
import { cookies } from 'next/headers';

export async function loginAgent(formData) {
    const email = formData.get('email');
    const password = formData.get('password');

    const agent = await db.user.findUnique({
        where: { email }
    });

    if (!agent || agent.password !== password) { // In real app use bcrypt.compare
        return { success: false, message: "Invalid email or password" };
    }

    if (agent.role !== 'AGENT') {
        return { success: false, message: "This email is not registered as an agent." };
    }

    const cookieStore = await cookies();
    cookieStore.set('agent_session', agent.id, { secure: true, httpOnly: true });

    return { success: true };
}

export async function registerAgent(formData) {
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');

    const existing = await db.user.findUnique({ where: { email } });
    if (existing) {
        return { success: false, message: "Email already exists." };
    }

    const newAgent = await db.user.create({
        data: {
            name,
            email,
            password, // Hash in production
            role: 'AGENT',
            phone: `000000${Math.floor(Math.random() * 1000)}`, // Dummy unique phone if schema requires unique phone
            district: formData.get('district'),
            state: formData.get('state'),
            pincode: formData.get('pincode'),
            address: 'Agent Office', // Default
        }
    });

    const cookieStore = await cookies();
    cookieStore.set('agent_session', newAgent.id, { secure: true, httpOnly: true });

    return { success: true };
}
