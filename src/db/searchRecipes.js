import Recipe from '../models/Recipe.js';

export const searchRecipes = async (searchString) => {  
    return await Recipe.find({ $text: { $search: searchString } });
}