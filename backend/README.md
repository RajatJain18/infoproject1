# TenantOS Backend: Database Setup

## Requirements
- Node.js (LTS)
- MongoDB Community Server running on port 27017

## Setup
1. cd backend
2. npm install
3. Create a .env file (copy from .env.example) with:
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/tenantos_master

## Database
- Master database: tenantos_master
- Collection: tenants

## Tenant Schema
- tenantId: String, required, unique
- companyName: String, required
- subdomain: String, required, unique, lowercase, letters/numbers/hyphens only
- dbName: String, required
- status: "active" or "suspended" (default "active")
- branding.primaryColor: String (default #2563eb)
- branding.logo: String (default empty)

## Seed the database
Run `node seed.js` inside the backend folder. It deletes old tenants and adds:
- ABC Ltd. (company-a), blue #2563eb
- XYZ Pvt. Ltd. (company-b), green #16a34a

## Admin API
- GET /api/admin/tenants: list all tenants
- POST /api/admin/tenants: create a tenant

## Verification (Day 6)
- Ran node seed.js successfully (Master DB Connected, both companies seeded).
- Confirmed in MongoDB Compass: tenantos_master.tenants has 2 records (company-a, company-b).
- Duplicate subdomain on POST /api/admin/tenants returns HTTP 409.

## Postman Results
- GET /api/admin/tenants returns 200 with company-a and company-b.
- POST /api/admin/tenants with an existing subdomain returns 409 Conflict.