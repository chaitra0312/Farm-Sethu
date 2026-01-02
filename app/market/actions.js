'use server'

import { db } from '@/lib/db';

export async function getMarketProducts(category) {
    const where = {
        isSold: false, // Only unsold
        quantity: { gt: 0 } // Available stock
    };

    if (category && category !== 'All') {
        where.category = category;
    }

    const products = await db.product.findMany({
        where,
        include: {
            farmer: {
                select: {
                    name: true,
                    farmName: true,
                    trustScore: true,
                    isOrganic: true,
                    district: true,
                    state: true,
                    receivedReviews: {
                        select: {
                            rating: true,
                            comment: true
                        },
                        take: 3,
                        orderBy: { createdAt: 'desc' }
                    }
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });

    return products;
}

export async function getProductDetails(id) {
    return await db.product.findUnique({
        where: { id },
        include: {
            farmer: true
        }
    });
}

export async function placeOrder(userId, productId, quantity, paymentMethod) {
    // Mock simple order placement
    const product = await db.product.findUnique({ where: { id: productId } });

    if (!product || product.quantity < quantity) {
        throw new Error("Insufficient quantity");
    }

    // Transaction: Create Order, Create OrderItem, Decrement Product Qty
    await db.$transaction(async (tx) => {
        // 1. Create Order
        const order = await tx.order.create({
            data: {
                customerId: userId,
                totalAmount: product.price * quantity,
                status: 'PENDING',
                paymentMethod: paymentMethod, // 'COD' or 'ONLINE'
                paymentStatus: paymentMethod === 'ONLINE' ? 'PAID' : 'PENDING', // Mock immediate success for online
                items: {
                    create: {
                        productId: productId,
                        quantity: quantity,
                        price: product.price
                    }
                }
            }
        });

        // 2. Decrement Stock
        await tx.product.update({
            where: { id: productId },
            data: {
                quantity: { decrement: quantity }
            }
        });
    });

    return { success: true };
}
