require('dotenv').config();
const connectDB = require('./config/db');
const Tenant = require('./models/Tenant');

const seedCompanyA = async () => {
  await connectDB();
  await Tenant.deleteMany({});
  await Tenant.create({
    tenantId: 'T001',
    companyName: 'ABC Ltd.',
    subdomain: 'company-a',
    dbName: 'tenant_a_db',
    status: 'active',
    branding: { primaryColor: '#2563eb', logo: '' }
  });
  console.log('Seeded Company A');
  process.exit(0);
};

seedCompanyA();