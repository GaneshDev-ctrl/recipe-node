import express from "express";
import { createRecipe, deleteRecipe, getAllRecipes, getRecipeById, updateRecipe } from "../controller/recipeController.js";

const routes = express.Router();


routes.post("/create",createRecipe);
routes.get("/getRecipes",getAllRecipes);
routes.get('/`getRecipes`/:id',getRecipeById);
routes.put('/update/:id',updateRecipe);
routes.delete('/delete/:id',deleteRecipe);


export default routes;``