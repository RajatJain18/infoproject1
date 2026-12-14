const Tenant = require('../models/Tenant');

exports.createTenant = async (req, res) => {
  try {
    const tenant = await Tenant.create(req.body);
    res.status(201).json({ success: true, tenant });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'Subdomain or tenantId already exists' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllTenants = async (req, res) => {
  const tenants = await Tenant.find();
  res.status(200).json({ success: true, tenants });
};