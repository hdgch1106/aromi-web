import Image from "next/image";
import Link from "next/link";
import { SITIO_URL } from "@/lib/config";

export default function Cabecera() {
  return (
    <header className="barra">
      <Link href="/" className="logo">
        <Image src={`${SITIO_URL}/assets/aromi.png`} alt="" width={36} height={36} unoptimized />
        aromi
      </Link>
      <a href={`${SITIO_URL}/privacidad/`}>Privacidad</a>
    </header>
  );
}
