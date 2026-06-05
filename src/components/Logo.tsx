import Image from "next/image";
import { asset } from "@/lib/asset";

type LogoProps = {
  size?: number;
  showText?: boolean;
  className?: string;
};

export default function Logo({
  size = 44,
  showText = true,
  className = "",
}: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <Image
        src={asset("/logo.svg")}
        alt="לוגו הראל מזור — טסרקט"
        width={size}
        height={size}
        className="shrink-0"
        priority
      />
      {showText && (
        <div className="flex flex-col">
          <span className="text-xl font-bold text-primary sm:text-2xl">
            הראל מזור
          </span>
          <span className="text-xs text-muted sm:text-sm">
            מורה פרטי למתמטיקה ומדעים
          </span>
        </div>
      )}
    </div>
  );
}
