import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema({
  recipeId: String,
  plannedDate: Date,
});

export default mongoose.model('Meal', mealSchema);