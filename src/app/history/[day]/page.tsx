"use client"
import { mockCalorieTrackingHistory } from "@/app/utils/mockData"
import { CalorieTrackingHistory, Food } from "@/app/utils/types"
import { calculateCalories } from "@/app/utils/UtilFunctions"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useState } from "react"

export default function HistoryDay() {
    const dayDateString = useParams().day
    const [dayData, setDayData] = useState<CalorieTrackingHistory | null>(mockCalorieTrackingHistory.find((day: CalorieTrackingHistory) => day.day === dayDateString) || null)
    return (
        <div className="w-full h-full flex flex-col items-center justify-center mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Today's Calorie Tracker</h1>
        <h2 className="text-2xl font-bold mb-4 text-gray-500">{dayDateString}</h2>
        <h2 className="text-2xl font-bold mb-4">Total Calories: <span className="text-gray-500">{dayData?.foods.reduce((acc: number, food: Food) => acc + calculateCalories(food.protein, food.carbohydrates, food.fat), 0)}kcal (out of <span className="underline">TODO WITH ACC AUTH</span>)</span></h2>
        <h2 className="text-2xl font-bold mb-4">Total Protein: <span className="text-gray-500">{dayData?.foods.reduce((acc: number, food: Food) => acc + food.protein, 0)}g (out of <span className="underline">TODO WITH ACC AUTH</span>)</span></h2>
        <h2 className="text-2xl font-bold mb-4">Total Carbohydrates: <span className="text-gray-500">{dayData?.foods.reduce((acc: number, food: Food) => acc + food.carbohydrates, 0)}g (out of <span className="underline">TODO WITH ACC AUTH</span>)</span></h2>
        <h2 className="text-2xl font-bold mb-4">Total Fat: <span className="text-gray-500">{dayData?.foods.reduce((acc: number, food: Food) => acc + food.fat, 0)}g (out of <span className="underline">TODO WITH ACC AUTH</span>)</span></h2>
        <ol className="text-center grid grid-cols-3 gap-4">
            {dayData?.foods.map((food: Food) => (
                <li key={food.name} className="flex flex-col items-center justify-center border border-gray-300 rounded-md p-2">
                    <h2 className="text-2xl font-bold">Food Name: <span className="text-gray-500">{food.name}</span></h2>
                    <h2 className="text-2xl font-bold">Calories: <span className="text-gray-500">{calculateCalories(food.protein, food.carbohydrates, food.fat)}kcal</span></h2>
                    <h2 className="text-2xl font-bold">Protein: <span className="text-gray-500">{food.protein}g</span></h2>
                    <h2 className="text-2xl font-bold">Carbohydrates: <span className="text-gray-500">{food.carbohydrates}g</span></h2>
                    <h2 className="text-2xl font-bold">Fat: <span className="text-gray-500">{food.fat}g</span></h2>
                    <div className="flex flex-row gap-2 items-center justify-center">
                        <button className="bg-green-500 text-white p-2 rounded-md">Edit</button>
                        <button className="bg-red-500 text-white p-2 rounded-md" onClick={() => {
                            const newFoods = dayData?.foods.filter((f: Food) => f.name !== food.name)
                            setDayData({ ...dayData, foods: newFoods })
                        }}>Remove</button>
                    </div>
                    </li>
            ))}
        </ol>
        <Link href="/" className="text-lg font-bold border border-gray-300 rounded-md p-2 mt-4">Home</Link>
        </div>
    )
}