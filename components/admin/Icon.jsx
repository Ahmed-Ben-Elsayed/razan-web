import Image from "next/image";

export function Icon() {
  return (
    <Image
      src="/nav/logo.png"
      alt="Razan"
      width={160}
      height={112}
      className="h-auto max-w-full"
    />
  );
}