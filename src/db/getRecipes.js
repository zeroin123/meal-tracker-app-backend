import Recipe from '../models/Recipe.js';

export const getRecipes = async () => {
  return await Recipe.find();
};