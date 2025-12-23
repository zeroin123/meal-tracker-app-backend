import { addIngredientRoute } from './addIngredientRoute.js';
import { addMealsRoute } from './addMealsRoute.js';
import { deleteIngredientRoute } from './deleteIngredientRoute.js';
import { deleteMealRoute } from './deleteMealRoute.js';
import { getIngredientsRoute } from './getIngredientsRoute.js';
import { getMealsRoute } from './getMealsRoute.js';
import { getShoppingListRoute } from './getShoppingListRoute.js';
import { searchRecipesRoute } from './searchRecipesRoute.js';
import { listRecipesRoute } from './listRecipesRoute.js';

export const routes = [
    addIngredientRoute,
    addMealsRoute,
    deleteIngredientRoute,
    deleteMealRoute,
    getIngredientsRoute,
    getMealsRoute,
    getShoppingListRoute,
    searchRecipesRoute,
    listRecipesRoute,
];

export default routes;