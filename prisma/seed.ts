import { PrismaClient } from '@prisma/client'
import { MOCK_CARS } from '../src/lib/mockData'

const prisma = new PrismaClient()

async function main() {
  // Create default admin (password is 'admin123' without real hashing for demo purposes, usually you'd use bcrypt)
  await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      passwordHash: 'admin123', // In a real app, hash this!
      role: 'superadmin'
    },
  })

  // Insert Mock Cars
  for (const mock of MOCK_CARS) {
    const car = await prisma.car.create({
      data: {
        title: mock.title,
        brand: mock.brand,
        model: mock.model,
        year: mock.year,
        price: mock.price,
        mileage: mock.mileage,
        governorate: mock.governorate,
        status: mock.status,
        description: mock.description,
        features: JSON.stringify(mock.specs),
        images: {
          create: mock.images?.map((url, idx) => ({
            imageUrl: url,
            isMain: idx === 0,
            displayOrder: idx
          })) || [{ imageUrl: mock.imageUrl, isMain: true, displayOrder: 0 }]
        }
      }
    })
    console.log(`Created car: ${car.title}`)
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
