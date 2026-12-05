import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const username = process.env.ADMIN_USERNAME || "admin";
const password = process.env.ADMIN_PASSWORD || "123456";

async function main() {
  const existing = await prisma.adminUser.findUnique({ where: { username } });
  if (!existing) {
    await prisma.adminUser.create({
      data: { username, passwordHash: await bcrypt.hash(password, 10) },
    });
    console.log(`Seeded admin user "${username}".`);
  } else {
    console.log(`Admin user "${username}" already exists.`);
  }

  const leadCount = await prisma.lead.count();
  if (leadCount === 0) {
    await prisma.lead.createMany({
      data: [
        {
          name: "Marieke de Vries",
          email: "m.devries@example.nl",
          phone: "06 12345678",
          street: "Oudegracht 214",
          city: "Utrecht",
          postalCode: "3511 NS",
          propertyType: "apartment",
          units: 1,
          occupancy: "rented",
          monthlyRent: 1250,
          askingPrice: 385000,
          message:
            "Huurder woont er al acht jaar en wil blijven. Ik wil het pand verkopen omdat ik ga emigreren.",
          consent: true,
          locale: "nl",
          status: "new",
        },
        {
          name: "Pieter Bakker",
          email: "p.bakker@example.nl",
          phone: "06 23456789",
          street: "Westzeedijk 88",
          city: "Rotterdam",
          postalCode: "3016 AH",
          propertyType: "house",
          units: 2,
          occupancy: "rented",
          monthlyRent: 1840,
          askingPrice: 465000,
          message: "Twee woningen, beide verhuurd. Graag een bod voor het hele pand.",
          consent: true,
          locale: "nl",
          status: "contacted",
        },
        {
          name: "Familie Jansen",
          email: "familie.jansen@example.nl",
          phone: "06 34567890",
          street: "Stratumsedijk 41",
          city: "Eindhoven",
          postalCode: "5611 NB",
          propertyType: "house",
          units: 1,
          occupancy: "partly-rented",
          monthlyRent: 980,
          askingPrice: 342000,
          message:
            "Na het overlijden van mijn vader loopt het huurcontract door. Wij willen het graag overdragen.",
          consent: true,
          locale: "nl",
          status: "qualified",
        },
        {
          name: "Sanne Visser",
          email: "s.visser@example.nl",
          phone: "06 45678901",
          street: "Bilderdijkstraat 120",
          city: "Amsterdam",
          postalCode: "1053 KZ",
          propertyType: "commercial",
          units: 1,
          occupancy: "rented",
          monthlyRent: 2650,
          askingPrice: 620000,
          message: "Winkelruimte met een huurder voor onbepaalde tijd. Graag jullie visie.",
          consent: true,
          locale: "nl",
          status: "new",
        },
        {
          name: "Thomas Hendriks",
          email: "t.hendriks@example.nl",
          phone: "06 56789012",
          street: "Grote Markt 7",
          city: "Groningen",
          postalCode: "9712 HN",
          propertyType: "apartment",
          units: 4,
          occupancy: "rented",
          monthlyRent: 4100,
          askingPrice: 890000,
          message: "Portefeuille van vier appartementen, allemaal verhuurd. Kan dat in één transactie?",
          consent: true,
          locale: "en",
          status: "closed",
        },
      ],
    });
    console.log("Seeded 5 demo leads.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
