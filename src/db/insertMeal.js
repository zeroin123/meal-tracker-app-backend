import Meal from '../models/Meal.js';

export const insertMeal = async (meal) => {
    await Meal.insertOne(meal);
}