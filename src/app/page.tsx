import Link from "next/link";


export default function Home() {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const dayOfMonth = String(d.getDate()).padStart(2, '0')
  const todayDateString = `${y}-${m}-${dayOfMonth}`
  return (
    <div className="w-full h-full flex flex-col items-center justify-center mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Calories Tracker</h1>
      <div className="grid grid-cols-4 gap-4 text-center">
        <Link href="/foodstore" className="text-lg font-bold border border-gray-300 rounded-md p-2 hover:bg-gray-700">Food Store</Link>
        <Link href="/addfood" className="text-lg font-bold border border-gray-300 rounded-md p-2 hover:bg-gray-700">Add food for today</Link>
        <Link href={`/history/${todayDateString}`} className="text-lg font-bold border border-gray-300 rounded-md p-2 hover:bg-gray-700">View food for today</Link>
        <Link href="/history" className="text-lg font-bold border border-gray-300 rounded-md p-2 hover:bg-gray-700">View history</Link>
      </div>
    </div>
  );  
}
