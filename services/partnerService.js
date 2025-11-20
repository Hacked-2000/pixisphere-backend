const PartnerProfile = require('../models/PartnerProfile');
const Inquiry = require('../models/Inquiry');

class PartnerService {
  async submitOnboarding(userId, { services, aadhar, portfolio }) {
    let profile = await PartnerProfile.findOne({ user: userId });
    if (profile) {
      profile.services = services || profile.services;
      profile.aadhar = aadhar || profile.aadhar;
      profile.portfolio = portfolio || profile.portfolio;
    } else {
      profile = new PartnerProfile({ 
        user: userId, 
        services, 
        aadhar, 
        portfolio 
      });
    }
    profile.status = 'pending';
    await profile.save();
    return { message: 'onboard submitted', profile };
  }

  async getAssignedLeads(userId) {
    const leads = await Inquiry.find({ assignedTo: userId })
      .sort({ createdAt: -1 });
    return { leads };
  }

  async addPortfolioItem(userId, { url, description }) {
    const profile = await PartnerProfile.findOne({ user: userId });
    if (!profile) {
      throw new Error('Partner profile not found');
    }
    const index = profile.portfolio.length;
    profile.portfolio.push({ 
      url: url || 'https://picsum.photos/800/600', 
      description, 
      index 
    });
    await profile.save();
    return { portfolio: profile.portfolio };
  }

  async reorderPortfolioItem(userId, idx, newIndex) {
    const profile = await PartnerProfile.findOne({ user: userId });
    if (!profile) {
      throw new Error('Partner profile not found');
    }
    const item = profile.portfolio.splice(idx, 1)[0];
    profile.portfolio.splice(newIndex, 0, item);
    profile.portfolio = profile.portfolio.map((p, i) => ({ ...p, index: i }));
    await profile.save();
    return { portfolio: profile.portfolio };
  }
}

module.exports = new PartnerService();
