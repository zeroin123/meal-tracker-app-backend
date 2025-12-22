import Meal from '../models/Meal.js';

export const getMeals = async () => {
  return await Meal.find().lean();
};