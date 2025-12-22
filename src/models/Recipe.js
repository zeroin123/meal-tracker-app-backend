import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
  name: String,
  amount: Number,
  units: String,
});

const recipeSchema = new mongoose.Schema({
  id: String,
  name: String,
  ingredients: [ingredientSchema],
  originalRecipeLink: String,
});

export default mongoose.model("Recipe", recipeSchema);
