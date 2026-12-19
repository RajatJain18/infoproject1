require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const { getTenantDb } = require('./config/tenantDbManager');
const Tenant = require('./models/Tenant');
const getTenantUserModel = require('./models/TenantUser');

const seed = async () => {
  await connectDB();

  // 1. Master database: the list of companies
  await Tenant.deleteMany({});
  await Tenant.create([
    {
      tenantId: 'T001',
      companyName: 'ABC Ltd.',
      subdomain: 'company-a',
      dbName: 'tenant_a_db',
      status: 'active',
      branding: { primaryColor: '#2563eb', logo: '' }
    },
    {
      tenantId: 'T002',
      companyName: 'XYZ Pvt. Ltd.',
      subdomain: 'company-b',
      dbName: 'tenant_b_db',
      status: 'active',
      branding: { primaryColor: '#16a34a', logo: '' }
    }
  ]);

  // 2. Each company's own database: its admin user
  const hash = await bcrypt.hash('password123', 10);

  const UserA = getTenantUserModel(getTenantDb('tenant_a_db'));
  await UserA.deleteMany({});
  await UserA.create({ name: 'Alice Admin', email: 'admin@companya.com', passwordHash: hash, role: 'admin' });

  const UserB = getTenantUserModel(getTenantDb('tenant_b_db'));
  await UserB.deleteMany({});
  await UserB.create({ name: 'Bob Admin', email: 'admin@companyb.com', passwordHash: hash, role: 'admin' });

  console.log('Seeded tenants in master DB and admin users in tenant_a_db and tenant_b_db');
  process.exit(0);
};

seed();