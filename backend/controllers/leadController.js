const Lead = require('../models/Lead');

// @desc    Get all leads with filtering and search
// @route   GET /api/leads
// @access  Private
exports.getLeads = async (req, res) => {
  try {
    const { status, source, search, sortBy } = req.query;
    let query = {};

    if (status) query.status = status;
    if (source) query.source = source;

    if (search) {
      query.$or = [
        { firstName: { $regex: search, $options: 'i' } },
        { lastName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    let sort = { createdAt: -1 };
    if (sortBy === 'value') sort = { value: -1 };
    if (sortBy === 'name') sort = { firstName: 1 };

    const leads = await Lead.find(query).sort(sort).populate('assignedTo', 'username email');

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
// @access  Private
exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedTo', 'username email');

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new lead
// @route   POST /api/leads
// @access  Private
exports.createLead = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, company, source } = req.body;

    if (!firstName || !lastName || !email) {
      return res.status(400).json({ success: false, message: 'First name, last name, and email are required' });
    }

    const lead = await Lead.create({
      firstName,
      lastName,
      email,
      phone,
      company,
      source: source || 'website',
    });

    res.status(201).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update lead
// @route   PUT /api/leads/:id
// @access  Private
exports.updateLead = async (req, res) => {
  try {
    let lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    // Update allowed fields
    const allowedFields = ['firstName', 'lastName', 'phone', 'company', 'status', 'value', 'assignedTo', 'nextFollowUp', 'tags'];
    const { firstName, lastName, phone, company, status, value, assignedTo, nextFollowUp, tags } = req.body;

    if (firstName) lead.firstName = firstName;
    if (lastName) lead.lastName = lastName;
    if (phone) lead.phone = phone;
    if (company) lead.company = company;
    if (status) lead.status = status;
    if (value !== undefined) lead.value = value;
    if (assignedTo) lead.assignedTo = assignedTo;
    if (nextFollowUp) lead.nextFollowUp = nextFollowUp;
    if (tags) lead.tags = tags;

    await lead.save();

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete lead
// @route   DELETE /api/leads/:id
// @access  Private
exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Lead deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add note to lead
// @route   POST /api/leads/:id/notes
// @access  Private
exports.addNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: 'Note text is required' });
    }

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    lead.notes.push({
      text,
      createdBy: req.user.username || 'Admin',
    });

    await lead.save();

    res.status(201).json({
      success: true,
      lead,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get CRM analytics
// @route   GET /api/leads/analytics/summary
// @access  Private
exports.getAnalytics = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: 'new' });
    const contactedLeads = await Lead.countDocuments({ status: 'contacted' });
    const convertedLeads = await Lead.countDocuments({ status: 'converted' });
    const lostLeads = await Lead.countDocuments({ status: 'lost' });
    const totalValue = await Lead.aggregate([
      { $match: { status: 'converted' } },
      { $group: { _id: null, total: { $sum: '$value' } } },
    ]);

    res.status(200).json({
      success: true,
      analytics: {
        totalLeads,
        newLeads,
        contactedLeads,
        convertedLeads,
        lostLeads,
        totalValue: totalValue[0]?.total || 0,
        conversionRate: totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(2) : 0,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
