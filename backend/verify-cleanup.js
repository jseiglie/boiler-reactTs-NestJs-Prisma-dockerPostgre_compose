const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Creating expired token...');
    const user = await prisma.user.create({
        data: {
            email: `cleanup_test_${Date.now()}@example.com`,
            password: 'password',
        }
    });

    await prisma.refreshToken.create({
        data: {
            token: 'expired_token',
            userId: user.id,
            expiresAt: new Date(Date.now() - 100000), // Expired
        }
    });

    console.log('Token created. Running cleanup logic simulation...');

    // Simulate logic
    const result = await prisma.refreshToken.deleteMany({
        where: {
            expiresAt: {
                lt: new Date(),
            },
        },
    });

    console.log(`Deleted ${result.count} tokens.`);

    // Cleanup user
    await prisma.user.delete({ where: { id: user.id } });
}

main()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
