import Ingredients from "../models/Ingredients.js";

export const getIngredients = async () => {
  return await Ingredients.find();
};