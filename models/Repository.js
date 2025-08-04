const mongoose = require('mongoose');

const repoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: String,
  fileUrl: {
    type: String,
    required: true
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Repository', repoSchema);
