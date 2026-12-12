require('dotenv').config();
const connectDB = require('./config/db');
const Tenant = require('./models/Tenant');

const seedTenants = async () => {
  await connectDB();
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
  console.log('Seeded Company A and Company B');
  process.exit(0);
};

seedTenants();