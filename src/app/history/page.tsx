import Link from "next/link";
import { mockCalorieTrackingHistory } from "../utils/mockData";
import { CalorieTrackingHistory } from "../utils/types";
import { calculateCalories } from "../utils/UtilFunctions";
// TODO: display years, months, days in history for user selection

export default function History() {
    return (
        <div className="w-full h-full flex flex-col items-center justify-center mx-auto max-w-2xl">
            <h1 className="text-4xl font-bold">History</h1>
            <div className="grid grid-cols-3 gap-4">
                {mockCalorieTrackingHistory.map((day: CalorieTrackingHistory) => (
                    <div key={day.day} className="border border-gray-300 rounded-md p-2">
                        <h2 className="text-2xl font-bold">{day.day}</h2>
                        <h2 className="text-2xl font-bold">Total Calories: {day.foods.reduce((acc, food) => acc + calculateCalories(food.protein, food.carbohydrates, food.fat), 0)}kcal</h2>
                        <Link href={`/history/${day.day}`}>View details</Link>
                    </div>
                ))}
            </div>
            <Link href="/" className="text-lg font-bold border border-gray-300 rounded-md p-2 mt-4">Home</Link>
        </div>
    )}