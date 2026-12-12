const Tenant = require('../models/Tenant');

exports.createTenant = async (req, res) => {
  const tenant = await Tenant.create(req.body);
  res.status(201).json({ success: true, tenant });
};

exports.getAllTenants = async (req, res) => {
  const tenants = await Tenant.find();
  res.status(200).json({ success: true, tenants });
};