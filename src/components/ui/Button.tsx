import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-ink text-canvas hover:bg-ink/85 border border-ink",
  secondary:
    "bg-surface text-ink border border-line-strong hover:border-ink/40",
  ghost: "text-ink hover:bg-muted border border-transparent",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  download?: string;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "children">;

export function Button({ href, children, variant = "primary", external, download, className = "", ...rest }: Props) {
  const cls = `group inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,border-color,transform] duration-200 active:scale-[0.98] ${styles[variant]} ${className}`;

  if (external || download) {
    return (
      <a
        href={href}
        className={cls}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
