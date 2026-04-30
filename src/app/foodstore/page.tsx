"use client"
import Link from "next/link";
import Button from "../components/button";

interface Food {
    name: string;
    calories: number;
    protein: number;
    carbohydrates: number;
    fat: number;
  }



export default function FoodStore() {
    const handleAddFood = () => {
        console.log("Add food")
    }
    return (
<div className="w-full h-full flex flex-col items-center justify-center mx-auto max-w-2xl">
      <h1 className="text-4xl font-bold">Calories Tracker</h1>
      <h2 className="text-lg font-bold">Add the food to the database to later calculate the calories.</h2>
      <h3 className="text-lg font-bold">The amount of calories should be per 100g of the food.</h3>
      <form className="w-full flex flex-col items-center justify-center gap-2">
        <input type="text" placeholder="Enter food name" className="w-full p-2 border border-gray-300 rounded-md" />
        <input type="number" placeholder="Enter protein per 100g" className="w-full p-2 border border-gray-300 rounded-md" />
        <input type="number" placeholder="Enter carbohydrates per 100g" className="w-full p-2 border border-gray-300 rounded-md" />
        <input type="number" placeholder="Enter fat per 100g" className="w-full p-2 border border-gray-300 rounded-md" />
        <Button text="Add" onClick={handleAddFood} />
      </form>
      <Link href="/" className="text-lg font-bold border border-gray-300 rounded-md p-2 mt-4">Home</Link>
    </div>
    )}