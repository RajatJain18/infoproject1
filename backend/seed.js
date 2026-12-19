require('dotenv').config();
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const { getTenantDb } = require('./config/tenantDbManager');
const Tenant = require('./models/Tenant');
const getTenantUserModel = require('./models/TenantUser');
const getProjectItemModel = require('./models/ProjectItem');
const seed = async () => {
  await connectDB();
    const mongoose = require('mongoose');
    await mongoose.connection.collection('tenants').dropIndex('slug_1').catch(() => {});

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

    // 3. Two different tasks in each company's database
  const ItemA = getProjectItemModel(getTenantDb('tenant_a_db'));
  await ItemA.deleteMany({});
  await ItemA.create([
    { title: 'ABC: Prepare Q1 budget', description: 'Finance review for ABC Ltd.', status: 'todo', priority: 'high' },
    { title: 'ABC: Update client contracts', description: 'Renew annual agreements', status: 'in-progress', priority: 'medium' }
  ]);

  const ItemB = getProjectItemModel(getTenantDb('tenant_b_db'));
  await ItemB.deleteMany({});
  await ItemB.create([
    { title: 'XYZ: Launch marketing campaign', description: 'Social media push for XYZ Pvt. Ltd.', status: 'todo', priority: 'high' },
    { title: 'XYZ: Hire two developers', description: 'Open positions for the tech team', status: 'in-progress', priority: 'low' }
  ]);

  console.log('Seeded tenants in master DB and admin users in tenant_a_db and tenant_b_db');
  process.exit(0);
};

seed();