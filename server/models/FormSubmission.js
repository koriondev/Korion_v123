const mongoose = require('mongoose');

const formSubmissionSchema = new mongoose.Schema({
    templateId: { type: mongoose.Schema.Types.ObjectId, ref: 'FormTemplate', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    answers: { type: mongoose.Schema.Types.Mixed }, // Fully flexible storage
    status: { type: String, default: 'submitted' },
}, { timestamps: true });

module.exports = mongoose.model('FormSubmission', formSubmissionSchema);
