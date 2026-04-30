export interface Food {
    name: string;
    protein: number;
    carbohydrates: number;
    fat: number;
}

export interface CalorieTrackingHistory {
    day: string;
    foods: Food[];
}