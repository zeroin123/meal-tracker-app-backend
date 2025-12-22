import { addIngredientRoute } from './addIngredientRoute.js';
import { addMealsRoute } from './addMealsRoute.js';
import { deleteIngredientRoute } from './deleteIngredientRoute.js';
import { deleteMealRoute } from './deleteMealRoute.js';
import { getIngredientsRoute } from './getIngredientsRoute.js';
import { getMealsRoute } from './getMealsRoute.js';
import { getShoppingListRoute } from './getShoppingListRoute.js';
import { searchRecipesRoute } from './searchRecipesRoute.js';

export const routes = [
    addIngredientRoute,
    addMealsRoute,
    deleteIngredientRoute,
    deleteMealRoute,
    getIngredientsRoute,
    getMealsRoute,
    getShoppingListRoute,
    searchRecipesRoute,
];

export default routes;