import mongoose from "mongoose";
import { readFile } from "fs/promises";
import dotenv from "dotenv";
import Recipe from "./models/Recipe.js";

dotenv.config();

async function seed() {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected");

    const data = await readFile("recipies.json", "utf-8");
    const recipes = JSON.parse(data);

    console.log(`Inserting ${recipes.length} recipies...`);

    await Recipe.deleteMany(); // optional: clean slate
    await Recipe.insertMany(recipes);

    console.log("Seeding complete");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
}

seed();
