import {Product} from '../models/ProductModel.js';

// GET /api/products  — público, solo disponibles
const getProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = { available: true };
    if (category) filter.category = category;
    if (search)   filter.$text = { $search: search };

    const products = await Product.find(filter).sort({ category: 1, order: 1, createdAt: 1 });
    res.json({ ok: true, data: products });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

// GET /api/products/admin/all  — admin, todos
const getAllProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (search)   filter.$text = { $search: search };

    const products = await Product.find(filter).sort({ category: 1, order: 1, createdAt: 1 });
    res.json({ ok: true, data: products, total: products.length });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

// GET /api/products/:id
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ ok: false, message: 'Producto no encontrado' });
    res.json({ ok: true, data: product });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

// POST /api/products/admin
const createProduct = async (req, res) => {
  try {
    const { name, desc, price, category, image, badge, available } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ ok: false, message: 'Nombre, precio y categoría son requeridos' });
    }

    let imageUrl = image || null;
    if (req.file) imageUrl = `/uploads/${req.file.filename}`;

    const product = await Product.create({
      name, desc, price: Number(price), category,
      image: imageUrl,
      badge: badge || null,
      available: available !== undefined ? available : true,
    });

    res.status(201).json({ ok: true, message: 'Producto creado', data: product });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ ok: false, message: messages.join(', ') });
    }
    res.status(500).json({ ok: false, message: error.message });
  }
};

// PUT /api/products/admin/:id
const updateProduct = async (req, res) => {
  try {
    const { name, desc, price, category, image, badge, available } = req.body;
    const updateData = {};

    if (name      !== undefined) updateData.name      = name;
    if (desc      !== undefined) updateData.desc      = desc;
    if (price     !== undefined) updateData.price     = Number(price);
    if (category  !== undefined) updateData.category  = category;
    if (badge     !== undefined) updateData.badge     = badge || null;
    if (available !== undefined) updateData.available = available;
    if (req.file)                updateData.image     = `/uploads/${req.file.filename}`;
    else if (image !== undefined) updateData.image    = image;

    const product = await Product.findByIdAndUpdate(req.params.id, updateData, {
      new: true, runValidators: true,
    });

    if (!product) return res.status(404).json({ ok: false, message: 'Producto no encontrado' });
    res.json({ ok: true, message: 'Producto actualizado', data: product });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return res.status(400).json({ ok: false, message: messages.join(', ') });
    }
    res.status(500).json({ ok: false, message: error.message });
  }
};

// PATCH /api/products/admin/:id/toggle
const toggleAvailable = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ ok: false, message: 'Producto no encontrado' });

    product.available = !product.available;
    await product.save();

    res.json({
      ok: true,
      message: `Producto ${product.available ? 'activado' : 'desactivado'}`,
      data: product,
    });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

// DELETE /api/products/admin/:id
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ ok: false, message: 'Producto no encontrado' });
    res.json({ ok: true, message: 'Producto eliminado' });
  } catch (error) {
    res.status(500).json({ ok: false, message: error.message });
  }
};

module.exports = {
  getProducts, getAllProducts, getProductById,
  createProduct, updateProduct, toggleAvailable, deleteProduct,
};