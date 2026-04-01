const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const User = require('./models/User');
const FormTemplate = require('./models/FormTemplate');
const FormSubmission = require('./models/FormSubmission');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/korion_db')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Could not connect to MongoDB:', err));

// Register Endpoint
app.post('/api/register', async (req, res) => {
  const { name, email, password, assignedTemplateId } = req.body;

  try {
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'El usuario ya existe.' });
    }

    // Role logic: 
    // 1. If registering via shared form link (assignedTemplateId exists) -> Always client
    // 2. Otherwise: First user is admin, sub-sequent users are clients
    const userCount = await User.countDocuments();
    let role = 'client';
    if (!assignedTemplateId && userCount === 0) {
      role = 'admin';
    }

    const newUser = new User({
      name,
      email,
      password,
      role,
      assignedTemplates: assignedTemplateId ? [assignedTemplateId] : []
    });
    await newUser.save();

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      user: { id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Login Endpoint
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email y contraseña requeridos.' });
  }

  try {
    const user = await User.findOne({ email, password }); // Plain text password for demo

    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    res.json({
      message: 'Login exitoso',
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

// Products Endpoint (Mock)
app.get('/api/products', (req, res) => {
  const products = [
    {
      id: 1,
      name: "Cámara PTZ Exterior 360°",
      price: 125.00,
      category: "hardware",
      image: "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 2,
      name: "Sensor de Movimiento PIR",
      price: 45.00,
      category: "hardware",
      image: "https://images.unsplash.com/photo-1558002038-109177ecf390?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 3,
      name: "Cerradura Inteligente WiFi",
      price: 180.00,
      category: "hardware",
      image: "https://images.unsplash.com/photo-1558002038-109177ecf390?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" // Placeholder
    },
    {
      id: 4,
      name: "Asistente de Voz Hub",
      price: 89.99,
      category: "hardware",
      image: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 5,
      name: "Software de Gestión",
      price: 50.00,
      category: "software",
      image: "https://placehold.co/400?text=Software"
    }
  ];
  res.json(products);
});

// === FORM MANAGEMENT API ===

// 1. Create a Form Template (Admin)
app.post('/api/templates', async (req, res) => {
  try {
    const { title, description, fields, createdBy } = req.body;
    const newTemplate = new FormTemplate({ title, description, fields, createdBy });
    await newTemplate.save();
    res.status(201).json(newTemplate);
  } catch (error) {
    res.status(500).json({ message: 'Error creating template', error });
  }
});

// 2. Get All Templates
app.get('/api/templates', async (req, res) => {
  try {
    const templates = await FormTemplate.find().sort({ createdAt: -1 });
    res.json(templates);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching templates', error });
  }
});

// 3. Get Client Assigned Templates
app.get('/api/client/templates', async (req, res) => {
  try {
    const userId = req.query.userId;
    if (!userId) return res.status(400).json({ message: 'User ID required' });

    const user = await User.findById(userId).populate('assignedTemplates');
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Also fetch any "public" or "default" templates if you had any logic for that
    // For now just return assigned ones
    res.json(user.assignedTemplates || []);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching client templates', error });
  }
});

// 3. Get Single Template by ID
app.get('/api/templates/:id', async (req, res) => {
  try {
    const template = await FormTemplate.findById(req.params.id);
    if (!template) return res.status(404).json({ message: 'Template not found' });
    res.json(template);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching template', error });
  }
});

// 4. Submit a Form
app.post('/api/submissions', async (req, res) => {
  try {
    console.log('Submission Body:', req.body);
    const { templateId, userId, answers } = req.body;
    const submission = new FormSubmission({ templateId, userId, answers });
    await submission.save();
    res.status(201).json({ message: 'Submission received', submission });
  } catch (error) {
    console.error('Submission Error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Datos incompletos o inválidos', error: error.message });
    }
    console.error('Submission Error:', error);
    res.status(500).json({ message: 'Error submitting form', error: error.toString(), details: error });
  }
});

// 5. Update Template
app.put('/api/templates/:id', async (req, res) => {
  try {
    const { title, description, fields } = req.body;
    const updated = await FormTemplate.findByIdAndUpdate(
      req.params.id,
      { title, description, fields },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Error updating template', error });
  }
});

// 6. Delete Template
app.delete('/api/templates/:id', async (req, res) => {
  try {
    await FormTemplate.findByIdAndDelete(req.params.id);
    res.json({ message: 'Template deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting template', error });
  }
});

// 7. Get Submissions (Admin)
// Optional: Filter by templateId via query param
app.get('/api/submissions', async (req, res) => {
  try {
    const { templateId } = req.query;
    const filter = templateId ? { templateId } : {};

    // Populate user and template info
    const submissions = await FormSubmission.find(filter)
      .populate('userId', 'name email')
      .populate('templateId', 'title fields themeColor')
      .sort({ createdAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching submissions', error });
  }
});

// 8. Get All Users (Admin)
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
