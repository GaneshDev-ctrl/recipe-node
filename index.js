import express from "express"
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from "./database/dbConfig.js";
import routes from "./routers/recipeRoutes.js"; 


dotenv.config();


const app = express();

connectDB();

app.use(express.json());

app.use(cors());

app.get('/', (req, res) => {
    res.status(200).send("Welcome to recipe app")
});


app.use("/api/recipes",routes);

const port = process.env.PORT || 5000;

app.listen(port, ()=>{
    console.log('server started');
    
})
