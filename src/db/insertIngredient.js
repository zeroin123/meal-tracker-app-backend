import Ingredients from '../models/Ingredients.js';

export const insertIngredient = async (ingredient)=> {
    await Ingredients.insertOne(ingredient);
}