import {ObjectId} from 'mongodb';
import Ingredient from '../models/Ingredients.js';

export const deleteIngredient = async (id) => {
    await Ingredient.deleteOne({_id: new ObjectId(id)});
}