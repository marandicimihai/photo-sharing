import Image from "next/image";

export default function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Image
      className={`app-logo ${className}`}
      src="/flashbacks-icon.png"
      alt=""
      width={48}
      height={48}
      sizes="48px"
    />
  );
}
