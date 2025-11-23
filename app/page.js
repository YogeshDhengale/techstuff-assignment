import Link from "next/link";

export default function Home() {
  return <><h1>Root Layout Page</h1>
    <Link href="/poke">Go to Pokemon Page</Link>
  </>;
}
