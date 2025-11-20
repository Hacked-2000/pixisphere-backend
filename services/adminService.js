const PartnerProfile = require('../models/PartnerProfile');
const User = require('../models/User');
const Inquiry = require('../models/Inquiry');
const { Client } = require('pg');

class AdminService {
  async getPendingVerifications() {
    const pending = await PartnerProfile.find({ status: 'pending' })
      .populate('user');
    return { pending };
  }

  async verifyPartner(profileId, { action, comment }) {
    const profile = await PartnerProfile.findById(profileId);
    if (!profile) {
      throw new Error('profile not found');
    }
    profile.status = action === 'approve' ? 'verified' : 'rejected';
    profile.adminComment = comment;
    await profile.save();
    return { message: 'updated', profile };
  }

  async getStats() {
    const clients = await User.countDocuments({ role: 'client' });
    const partners = await User.countDocuments({ role: 'partner' });
    const pending = await PartnerProfile.countDocuments({ status: 'pending' });
    const inquiries = await Inquiry.countDocuments();
    
    const stats = { 
      clients, 
      partners, 
      pending_verifications: pending, 
      inquiries 
    };

    // Optionally fetch postgres admin_stats
    if (process.env.PG_CONNECTION) {
      try {
        const client = new Client({ connectionString: process.env.PG_CONNECTION });
        await client.connect();
        const result = await client.query('SELECT key, value FROM admin_stats');
        result.rows.forEach(row => {
          stats[row.key] = row.value;
        });
        await client.end();
      } catch (err) {
        console.warn('pg stats failed', err.message);
      }
    }
    
    return { stats };
  }
}

module.exports = new AdminService();
