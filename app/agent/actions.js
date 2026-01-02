'use server'

import { db } from "@/lib/db";

export async function registerFarmer(formData) {
    const name = formData.get('name');
    const phone = formData.get('phone');
    const farmName = formData.get('farmName');
    const address = formData.get('address');

    // Create mock email from phone for this demo
    const email = `farmer${phone}@farmsethu.com`;

    await db.user.create({
        data: {
            name,
            phone,
            email,
            password: 'temp', // Mock
            role: 'FARMER',
            farmName,
            address,
            isOrganic: true // Default for demo
        }
    });

    return { success: true };
}
