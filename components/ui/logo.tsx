import Link from "next/link";
import Image from "next/image";
import OASYSLogo from "@/public/OASYS_logo.svg";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0" aria-label="OASYS">
      <Image src={OASYSLogo} alt="OASYS" height={32} />
    </Link>
  );
}
