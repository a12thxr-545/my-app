
import Link from "next/link";
export default function Home() {

  return (
    <main>
      <h1>
        Welcome to "รหัสนักศึกษา ชื่อ นามสกุล" Shop
      </h1>
      <Link href="/product/book">Book</Link>
    </main>
  );
}
