export const calculateCalories = (protein: number, carbohydrates: number, fat: number) => {
    return protein * 4 + carbohydrates * 4 + fat * 9;
}


export const getTodayDateString = () => {
    const d = new Date()
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const dayOfMonth = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${dayOfMonth}`
}