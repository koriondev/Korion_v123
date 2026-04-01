const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
    label: { type: String, required: true },
    type: {
        type: String,
        required: true,
        enum: ['text', 'textarea', 'number', 'select', 'checkbox', 'radio', 'date', 'header', 'paragraph']
    },
    icon: { type: String }, // For headers: 'Lock', 'Sun', 'Wifi', etc.
    required: { type: Boolean, default: false },
    options: [{ type: String }], // For select, radio, checkbox
});

const formTemplateSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    themeColor: { type: String, default: '#2563eb' }, // Default blue-600
    fields: [fieldSchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('FormTemplate', formTemplateSchema);
