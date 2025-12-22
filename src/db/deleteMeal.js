import {ObjectId} from 'mongodb';
import Meal from '../models/Meal.js';

export const deleteMeal = async (id) => {
    await Meal.deleteOne({_id: new ObjectId(id)});
}