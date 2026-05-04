import Link from "next/link";
import { LINKS } from "./utils/consts";



export default function Home() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center mx-auto max-w-2xl">
        <h1 className="text-4xl font-bold mb-4">Calories Tracker</h1>
      <div className="grid grid-cols-4 gap-4 text-center">
        {LINKS.map((link) => (
          <Link href={link.href} key={link.href} className="text-lg font-bold border border-gray-300 rounded-md p-2 hover:bg-gray-700">{link.label}</Link>
        ))}
      </div>
    </div>
  );  
}
