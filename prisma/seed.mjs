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
          propertySlug: "oudegracht-214-utrecht",
          propertyTitle: "Verhuurd appartement aan de Oudegracht",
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
          propertySlug: "westzeedijk-88-rotterdam",
          propertyTitle: "Twee verhuurde woningen",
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
          propertySlug: "stratumsedijk-41-eindhoven",
          propertyTitle: "Verhuurde eengezinswoning",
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
          propertySlug: "bilderdijkstraat-120-amsterdam",
          propertyTitle: "Winkel met woningen erboven",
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

  const propertyCount = await prisma.property.count();
  if (propertyCount === 0) {
    await prisma.property.createMany({
      data: [
        {
          slug: "oudegracht-214-utrecht",
          title: "Verhuurd appartement aan de Oudegracht",
          address: "Oudegracht 214",
          city: "Utrecht",
          postalCode: "3511 NS",
          propertyType: "apartment",
          units: 1,
          price: 385000,
          rent: 1250,
          image: "/images/case-utrecht.jpg",
          status: "available",
          featured: true,
        },
        {
          slug: "westzeedijk-88-rotterdam",
          title: "Twee verhuurde woningen",
          address: "Westzeedijk 88",
          city: "Rotterdam",
          postalCode: "3016 AH",
          propertyType: "multi",
          units: 2,
          price: 465000,
          rent: 1840,
          image: "/images/case-rotterdam.jpg",
          status: "available",
          featured: true,
        },
        {
          slug: "stratumsedijk-41-eindhoven",
          title: "Verhuurde eengezinswoning",
          address: "Stratumsedijk 41",
          city: "Eindhoven",
          postalCode: "5611 NB",
          propertyType: "house",
          units: 1,
          price: 342000,
          rent: 980,
          image: "/images/case-eindhoven.jpg",
          status: "available",
          featured: false,
        },
        {
          slug: "bilderdijkstraat-120-amsterdam",
          title: "Winkel met woningen erboven",
          address: "Bilderdijkstraat 120",
          city: "Amsterdam",
          postalCode: "1053 KZ",
          propertyType: "commercial",
          units: 1,
          price: 620000,
          rent: 2650,
          image: "/images/case-amsterdam.jpg",
          status: "available",
          featured: true,
        },
        {
          slug: "herengracht-55-haarlem",
          title: "Verhuurd grachtenpand",
          address: "Herengracht 55",
          city: "Haarlem",
          postalCode: "2011 AB",
          propertyType: "house",
          units: 2,
          price: 545000,
          rent: 2100,
          image: "/images/facade.jpg",
          status: "under-offer",
          featured: false,
        },
        {
          slug: "nieuwstraat-9-den-haag",
          title: "Verhuurd stadshuis",
          address: "Nieuwstraat 9",
          city: "Den Haag",
          postalCode: "2511 AB",
          propertyType: "house",
          units: 1,
          price: 295000,
          rent: 1150,
          image: "/images/interior.jpg",
          status: "sold",
          featured: false,
        },
      ],
    });
    console.log("Seeded 6 demo properties.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
