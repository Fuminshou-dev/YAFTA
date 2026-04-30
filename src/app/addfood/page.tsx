"use client"
import Link from "next/link";
import Button from "../components/button";

export default function AddFood() {
    const handleAddFood = () => {
        console.log("Add food")
    }
    return (
        <div className="w-full h-full flex flex-col items-center justify-center mx-auto max-w-2xl">
            <h1 className="text-4xl font-bold">Add Food</h1>
            <form className="w-full flex flex-col items-center justify-center gap-2">
                <select name="food" id="food" className="w-full p-2 border border-gray-300 rounded-md">
                    <option className="text-white bg-black" value="1">Food 1</option>
                    <option className="text-white bg-black" value="2">Food 2</option>
                    <option className="text-white bg-black" value="3">Food 3</option>
                </select>
                <input type="number" placeholder="Enter amount of food in grams" className="w-full p-2 border border-gray-300 rounded-md" />
                <Button text="Add" onClick={handleAddFood} />
            </form>
            <Link href="/" className="text-lg font-bold border border-gray-300 rounded-md p-2 mt-4  ">Home</Link>
        </div>
    )
}