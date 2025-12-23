import {getRecipes} from '../db/index.js';

export const listRecipesRoute = {
    method: 'get',
    path: '/allrecipes',
    handler: async (req, res) => {
        const results = await getRecipes();
        res.status(200).json(results);
    },
};
