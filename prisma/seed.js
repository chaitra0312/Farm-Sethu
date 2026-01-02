const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Start seeding ...');

    // Clean up existing data (optional, but good for "sample products for every category")
    try {
        await prisma.review.deleteMany();
        await prisma.orderItem.deleteMany();
        await prisma.order.deleteMany();
        await prisma.product.deleteMany();
        await prisma.user.deleteMany();
    } catch (e) {
        console.log('Clean up skipped or partial');
    }

    // --- Users ---

    // 1. Admin
    await prisma.user.create({
        data: {
            email: 'admin@farmsethu.com', name: 'Super Admin', phone: '9999999999',
            password: 'admin', role: 'ADMIN',
        }
    });

    // 2. Customer
    const customer1 = await prisma.user.create({
        data: {
            email: 'customer@farmsethu.com', name: 'Priya Customer', phone: '6666666666',
            password: 'customer', role: 'CUSTOMER',
            address: 'Jubilee Hills, Hyderabad', district: 'Hyderabad', state: 'Telangana', pincode: '500033'
        }
    });

    const customer2 = await prisma.user.create({
        data: {
            email: 'ravi@customer.com', name: 'Ravi Kumar', phone: '6666666661',
            password: 'customer', role: 'CUSTOMER',
            address: 'Gachibowli, Hyderabad', district: 'Rangareddy', state: 'Telangana', pincode: '500032'
        }
    });

    // 3. Farmers
    const farmers = [];

    // Farmer 1: Organic Veg (High Trust)
    farmers.push(await prisma.user.create({
        data: {
            email: 'rajesh@farmer.com', name: 'Rajesh Reddy', phone: '7777777771',
            password: 'farmer', role: 'FARMER',
            farmName: 'Green Acres Organics', isOrganic: true, trustScore: 4.9,
            address: 'Medchal', district: 'Medchal', state: 'Telangana', pincode: '501401', village: 'Gundlapochampally',
            receivedReviews: {
                create: [
                    { rating: 5, comment: 'Best tomatoes I have ever tasted! Very fresh.', customerId: customer1.id },
                    { rating: 4, comment: 'Good quality, but delivery took a while.', customerId: customer2.id }
                ]
            }
        }
    }));

    // Farmer 2: Fruits (Medium Trust)
    farmers.push(await prisma.user.create({
        data: {
            email: 'suresh@farmer.com', name: 'Suresh Gowda', phone: '7777777772',
            password: 'farmer', role: 'FARMER',
            farmName: 'Happy Orchards', isOrganic: false, trustScore: 4.2,
            address: 'Shadnagar', district: 'Rangareddy', state: 'Telangana', pincode: '509216', village: 'Farooqnagar',
            receivedReviews: {
                create: [
                    { rating: 5, comment: 'Sweetest mangoes of the season.', customerId: customer1.id },
                ]
            }
        }
    }));

    // Farmer 3: Grains (New)
    farmers.push(await prisma.user.create({
        data: {
            email: 'venkat@farmer.com', name: 'Venkat Rao', phone: '7777777773',
            password: 'farmer', role: 'FARMER',
            farmName: 'Annapurna Grains', isOrganic: true, trustScore: 5.0,
            address: 'Siddipet', district: 'Siddipet', state: 'Telangana', pincode: '502103', village: 'Ponnal',
            receivedReviews: {
                create: [
                    { rating: 5, comment: 'High quality rice. Will buy again.', customerId: customer2.id }
                ]
            }
        }
    }));

    // Farmer 4: Leafy Greens
    farmers.push(await prisma.user.create({
        data: {
            email: 'lakshmi@farmer.com', name: 'Lakshmi Amma', phone: '7777777774',
            password: 'farmer', role: 'FARMER',
            farmName: 'Lakshmi Greens', isOrganic: true, trustScore: 4.7,
            address: 'Moinabad', district: 'Rangareddy', state: 'Telangana', pincode: '501504', village: 'Chilkur',
        }
    }));


    // --- Products ---

    const products = [
        // Vegetables
        { name: 'Red Onions', category: 'Vegetable', price: 30, quantity: 100, unit: 'KG', farmer: farmers[0], desc: 'Fresh red onions, harvested yesterday.' },
        { name: 'Organic Okra (Bhindi)', category: 'Vegetable', price: 60, quantity: 40, unit: 'KG', farmer: farmers[0], desc: 'Tender small okra, pesticide free.' },
        { name: 'Potatoes', category: 'Vegetable', price: 25, quantity: 200, unit: 'KG', farmer: farmers[1], desc: 'Large baking potatoes.' },

        // Fruits
        { name: 'Banganapalli Mangoes', category: 'Fruit', price: 120, quantity: 500, unit: 'KG', farmer: farmers[1], desc: 'Carbide-free naturally ripened mangoes.' },
        { name: 'Guava', category: 'Fruit', price: 50, quantity: 80, unit: 'KG', farmer: farmers[1], desc: 'Pink flesh guavas, very sweet.' },

        // Grains
        { name: 'Sona Masoori Rice', category: 'Grain', price: 55, quantity: 1000, unit: 'KG', farmer: farmers[2], desc: 'Aged rice, polished once.' },
        { name: 'Toor Dal', category: 'Grain', price: 140, quantity: 100, unit: 'KG', farmer: farmers[2], desc: 'Unpolished organic dal.' },

        // Leafy Greens
        { name: 'Spinach (Palak)', category: 'Leafy Green', price: 20, quantity: 50, unit: 'BUNDLE', farmer: farmers[3], desc: 'Fresh crisp spinach bunches.' },
        { name: 'Coriander', category: 'Leafy Green', price: 15, quantity: 100, unit: 'BUNDLE', farmer: farmers[3], desc: 'Aromatic local coriander.' },
    ];

    for (const p of products) {
        await prisma.product.create({
            data: {
                name: p.name,
                category: p.category,
                price: p.price,
                quantity: p.quantity,
                unit: p.unit,
                description: p.desc,
                harvestDate: new Date(),
                farmerId: p.farmer.id
            }
        });
    }

    console.log('Seeding finished with rich data.');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
