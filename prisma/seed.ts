import { faker } from '@faker-js/faker';
import { prisma } from '../server/utils/prisma';

async function main() {

    await prisma.product.deleteMany();

    const products = Array.from({ length: 1000 }).map(() => ({
        name: faker.commerce.productName(),
        description: faker.commerce.productDescription(),
        price: parseFloat(faker.commerce.price({ min: 0.50, max: 1000 })),
        stock: faker.number.int({ min: 0, max: 500 }),
        category: faker.commerce.department(),
        imageUrl: faker.image.url({ width: 400, height: 400 }),
        isPublic: faker.datatype.boolean({ probability: 0.65 }),
    }));

    await prisma.product.createMany({
        data: products,
    });

}

main()
.catch((e) => {
    process.exit(1);
})
.finally(async () => {
    await prisma.$disconnect();
});