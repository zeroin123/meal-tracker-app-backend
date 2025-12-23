import { insertMeal, getPopulatedMeals } from '../db/index.js';

export const addMealsRoute = {
    method: 'post',
    path: '/meals',
    handler: async (req, res) => {
        const {date, recipeId} = req.body;
        const meal = {recipeId,plannedDate: date};
        await insertMeal(meal);
        const updatedMeals = await getPopulatedMeals();
        res.status(200).json(updatedMeals);
    },
};