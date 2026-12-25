import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "light" | "bronze" | "ghostLight";

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-slate text-ivory hover:bg-ink border border-transparent",
  secondary:
    "border border-slate/25 text-slate hover:border-slate hover:bg-slate hover:text-ivory",
  light:
    "bg-ivory text-obsidian hover:bg-white border border-transparent",
  bronze:
    "bg-bronze text-obsidian hover:bg-[#c8965a] border border-transparent",
  ghostLight:
    "border border-ivory/25 text-ivory hover:border-ivory/60 hover:bg-ivory/10",
};

const baseClasses =
  "group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 text-[0.94rem] font-bold tracking-tight transition-all duration-300 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bronze";

type AnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ButtonVariant;
  asButton?: false;
};

type NativeButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  asButton: true;
};

export function Button(props: AnchorProps | NativeButtonProps) {
  if (props.asButton) {
    const { variant = "primary", className, asButton: _asButton, ...rest } = props;
    void _asButton;
    return <button {...rest} className={cn(baseClasses, styles[variant], className)} />;
  }

  const { variant = "primary", className, asButton: _asButton, ...rest } = props;
  void _asButton;
  return <a {...rest} className={cn(baseClasses, styles[variant], className)} />;
}
