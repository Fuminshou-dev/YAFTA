export default function Button({ text, onClick }: { text: string, onClick: () => void }) {
    return (
        <button className="bg-blue-500 text-white p-2 rounded-md" onClick={onClick}>{text}</button>
    )
}