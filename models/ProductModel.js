import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'El nombre es obligatorio'],
      trim: true,
      maxlength: [100, 'El nombre no puede superar 100 caracteres'],
    },
    desc: {
      type: String,
      trim: true,
      maxlength: [300, 'La descripción no puede superar 300 caracteres'],
      default: '',
    },
    price: {
      type: Number,
      required: [true, 'El precio es obligatorio'],
      min: [0, 'El precio no puede ser negativo'],
    },
    category: {
      type: String,
      required: [true, 'La categoría es obligatoria'],
      enum: {
        values: ['productos', 'combos', 'bebidas'],
        message: 'Categoría no válida: {VALUE}',
      },
    },
    image: {
      type: String,
      default: '/uploads/default.png',
    },
    badge: {
      type: String,
      enum: ['popular', 'nuevo', null],
      default: null,
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt automáticos
    versionKey: false,
  }
);

// Índices para búsquedas frecuentes
productSchema.index({ category: 1 });
productSchema.index({ available: 1 });

module.exports = mongoose.model('Product', productSchema);