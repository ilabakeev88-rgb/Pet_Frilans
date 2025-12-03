import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const args = process.argv.slice(2);

    if (args.length < 2) {
        console.error('Usage: npm run create-admin <email> <password>');
        process.exit(1);
    }

    const [email, password] = args;

    // Проверяем, есть ли пользователь с таким email
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        console.log(`Пользователь с email ${email} уже существует`);
        process.exit(0);
    }

    // Находим роль "ADMIN"
    let adminRole = await prisma.role.findUnique({ where: { name: 'ADMIN' } });
    if (!adminRole) {
        adminRole = await prisma.role.create({ data: { name: 'ADMIN' } });
    }

    const hash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
        data: {
            email,
            password: hash,
            roleId: adminRole.id,
        },
    });

    console.log('Админ создан:', user.email);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => prisma.$disconnect());