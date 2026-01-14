import Link from "next/link";
export default function Home(){
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold">Smart Issue Board</h1>
      <Link href="/login" className="text-blue-600 underline">Login</Link>
    </div>
  );
}