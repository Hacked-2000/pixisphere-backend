const Inquiry = require('../models/Inquiry');
const PartnerProfile = require('../models/PartnerProfile');

class InquiryService {
  async createInquiry(clientId, { category, date, budget, city, referenceImageUrl, tags }) {
    const inquiry = new Inquiry({
      client: clientId,
      category,
      date,
      budget,
      city,
      referenceImageUrl,
      tags: tags || []
    });
    await inquiry.save();

    // Simple matching: find partners with matching service/tag
    const partners = await PartnerProfile.find({ 
      status: 'verified', 
      services: { $in: [category] } 
    }).populate('user');
    
    const assigned = partners.slice(0, 5).map(p => p.user._id);
    inquiry.assignedTo = assigned;
    await inquiry.save();
    
    return { message: 'inquiry created and matched', inquiry };
  }

  async getClientInquiries(clientId) {
    const inquiries = await Inquiry.find({ client: clientId })
      .sort({ createdAt: -1 });
    return { inquiries };
  }

  async getMatchedInquiries(userId) {
    const profile = await PartnerProfile.findOne({ user: userId });
    const inquiries = await Inquiry.find({ 
      tags: { $in: profile ? profile.services : [] }, 
      status: 'new' 
    }).sort({ createdAt: -1 });
    return { inquiries };
  }
}

module.exports = new InquiryService();
