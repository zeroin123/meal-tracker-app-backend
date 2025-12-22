import mongoose from 'mongoose';

const ingredientSchema = new mongoose.Schema({
  name: String,
  amount: Number,
  units: String,
});

export default mongoose.model('Ingredients', ingredientSchema);