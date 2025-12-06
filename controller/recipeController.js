import recipes from '../models/recipeSchema.js';

//create recipes

export const createRecipe = async (req, res) => {
    try {

        const newRecipe = new recipes(req.body);
        await newRecipe.save();

        res.status(200).json({message:"Recipe created successfully", data:newRecipe})
        
    } catch (error) {
        res.status(503).json({message:"can not created the recipe"})
    }
}

//get all recipes


export const getAllRecipes = async (req, res) =>{
    try {
        const allRecipes = await recipes.find();
        res.status(200).json({messages:"Recipes fetched successfully", data:allRecipes})
    } catch (error) {
        res.status(503).json({message:"can not fetch recipes"})
    }
}


//Get Recipe by Id

export const getRecipeById = async (req, res) =>{
    try {
        const recipeId = req.params.id;
        const recipeById = await recipes.findById(recipeId);
        if(!recipeById){
            res.status(404).json({message:"Recipe not found"})
        }else{
            res.status(200).json({messages:"Recipes fetched successfully", data:recipeById})
        }
    } catch (error) {
         res.status(503).json({message:"can not fetch the recipe"})
    }
}


//update

export const updateRecipe = async (req, res) => {
    try {
        const recipeId = req.params.id;
        const { name, procedure, ingredients } = req.body;

        const updatedRecipe = await recipes.findByIdAndUpdate(
            recipeId,
            { name, procedure, ingredients },
            { new: true, runValidators: true } 
        );

        if (!updatedRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.status(200).json({message:"Recipe updated successfully",updatedRecipe});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Cannot update the recipe" });
    }
};

// delete

export const deleteRecipe = async (req, res) => {
    try {
        const recipeId = req.params.id;

        const deletedRecipe = await recipes.findByIdAndDelete(recipeId);

        if (!deletedRecipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.status(200).json({ message: "Recipe deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Cannot delete the recipe" });
    }
};