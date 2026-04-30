import { Food, CalorieTrackingHistory } from "./types"

export const foods: Food[] = [
    {
        name: "Food 1",
        protein: 10,
        carbohydrates: 10,
        fat: 10
    },
    {
        name: "Food 2",
        protein: 20,
        carbohydrates: 20,
        fat: 20
    },
    {
        name: "Food 3",
        protein: 30,
        carbohydrates: 30,
        fat: 30
    }
]   

export const mockCalorieTrackingHistory: CalorieTrackingHistory[] = [
    {
        day: "2026-01-01",
        foods: [
            {
                name: "Food 1",
                protein: 10,
                carbohydrates: 10,
                fat: 10
            }
        ]
    },
    {
        day: "2026-01-02",
        foods: [
            {
                name: "Food 2",
                protein: 20,
                carbohydrates: 20,
                fat: 20
            }
        ]
    },
    {
        day: "2026-01-03",
        foods: [
            {
                name: "Food 3",
                protein: 30,
                carbohydrates: 30,
                fat: 30
            },
            {
                name: "Food 1",
                protein: 10,
                carbohydrates: 10,
                fat: 10
            }, 
            {
                name: "Food 2",
                protein: 20,
                carbohydrates: 20,
                fat: 20
            }
        ]
    }
]