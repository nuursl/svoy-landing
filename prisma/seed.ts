import { db } from "../src/lib/db";
import { hashPassword } from "../src/lib/auth";
import { ensureCaseTenant, resetDemoTenant } from "../src/lib/tenant-seed";
import { SITE_CONFIG } from "../src/lib/site-config";

async function main() {
  const adminEmail = (process.env.SEED_ADMIN_EMAIL || "admin@cvoy.mooo.com").toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMeAdmin2026!";

  const existingAdmin = await db.user.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    await db.user.create({
      data: {
        email: adminEmail,
        name: "Администратор СВОЙ",
        phone: SITE_CONFIG.contacts.phoneDisplay,
        passwordHash: await hashPassword(adminPassword),
        role: "ADMIN",
      },
    });
    console.log(`Seeded platform admin: ${adminEmail}`);
  } else {
    console.log(`Admin already exists: ${adminEmail}`);
  }

  await resetDemoTenant();
  console.log("Seeded demo tenant: gril-i-doner");

  await ensureCaseTenant();
  console.log("Seeded case tenant: burger-na-raione");
}

main()
  .then(async () => {
    await db.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await db.$disconnect();
    process.exit(1);
  });
