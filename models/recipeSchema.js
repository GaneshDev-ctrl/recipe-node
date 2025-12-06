import mongoose from "mongoose";

const recipeSchema = mongoose.Schema({
    name: {
        type: String,
        requried:true
    },

    procedure: {
        type: String,
        requried:true
    },

    ingredients: {
        type: String,
        requried: true
    }
    
})

const recipes = mongoose.model('recipes', recipeSchema);

export default recipes;