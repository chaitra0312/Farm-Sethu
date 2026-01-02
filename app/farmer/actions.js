'use server'

import { db } from "@/lib/db";

// Mock Session for Prototype
const MOCK_FARMER_EMAIL = 'farmer@farmsethu.com';

export async function getFarmerStats() {
    const farmer = await db.user.findUnique({
        where: { email: MOCK_FARMER_EMAIL },
        include: {
            products: true,
            orders: true, // This relationship in schema might be user->orders (customer). Farmer orders are via products?
            // Actually schema: key requirement "Farmer... View: Pre-orders & demand".
            // OrderItem -> Product -> Farmer.
        }
    });

    if (!farmer) throw new Error("Farmer not found");

    // Calculate detailed stats
    // Find all order items for this farmer's products
    const products = await db.product.findMany({
        where: { farmerId: farmer.id },
        include: {
            orderItems: {
                include: {
                    order: true
                }
            }
        }
    });

    let totalIncome = 0;
    let activeOrdersCount = 0;
    let wasteSavedKg = 0; // Derived from unsold logic or WasteLog

    // Explicit Waste Logs
    const wasteLogs = await db.wasteLog.findMany({
        where: { farmerId: farmer.id }
    });

    const wasteCredit = wasteLogs.reduce((acc, log) => acc + log.creditEarned, 0);
    const wasteKg = wasteLogs.reduce((acc, log) => acc + log.weightKg, 0);

    // Orders Calc
    products.forEach(p => {
        p.orderItems.forEach(item => {
            totalIncome += item.price * item.quantity; // Simplified
            activeOrdersCount++;
        });
    });

    return {
        farmer,
        stats: {
            income: totalIncome,
            credits: farmer.fertilizerCredits + wasteCredit, // Total credits
            activeOrders: activeOrdersCount,
            wasteSaved: wasteKg
        },
        products: products
    };
}

export async function addProduct(formData) {
    const farmer = await db.user.findUnique({ where: { email: MOCK_FARMER_EMAIL } });

    const name = formData.get('name');
    const price = parseFloat(formData.get('price'));
    const quantity = parseFloat(formData.get('quantity'));
    const category = formData.get('category');

    await db.product.create({
        data: {
            name,
            price,
            quantity, // this is total stock available
            category,
            farmerId: farmer.id,
            harvestDate: new Date(), // Mock today
            description: formData.get('description'),
        }
    });

    return { success: true };
}
