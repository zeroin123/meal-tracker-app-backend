import {deleteIngredient, getIngredients} from '../db/index.js';   
export const deleteIngredientRoute = {
    method: 'delete',
    path: '/ingredients/:id',
    handler: async (req, res) => {
        const {id} = req.params;
        await deleteIngredient(id);
        const updatedIngredients = await getIngredients();
        res.status(200).json(updatedIngredients);
    },
};