const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
  name: { type: String, required: true },
  path: { type: String, required: true },
  accessLevel: { 
    type: String, 
    enum: ['Public', 'Internal', 'Confidential'], 
    default: 'Internal' 
  },
  owner: { type: String, required: true },
  encrypted: { type: Boolean, default: false },
  watermarked: { type: Boolean, default: false },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('File', fileSchema);
