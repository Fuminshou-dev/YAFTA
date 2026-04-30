export const calculateCalories = (protein: number, carbohydrates: number, fat: number) => {
    return protein * 4 + carbohydrates * 4 + fat * 9;
}