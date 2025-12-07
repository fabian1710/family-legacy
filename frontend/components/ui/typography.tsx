import { cn } from "@/lib/utils";
import { VariantProps, cva } from "class-variance-authority";
import React from "react";

const typographyVariants = cva("text-foreground", {
  variants: {
    variant: {
      h1: "scroll-m-20 text-4xl font-serif font-extrabold tracking-tight lg:text-5xl",
      h2: "scroll-m-20 border-b pb-2 text-3xl font-serif font-semibold tracking-tight first:mt-0",
      h3: "scroll-m-20 text-2xl font-serif font-semibold tracking-tight",
      h4: "scroll-m-20 text-xl font-serif font-semibold tracking-tight",
      p: "leading-7 [&:not(:first-child)]:mt-6 font-sans",
      blockquote: "mt-6 border-l-2 pl-6 italic font-serif",
      list: "my-6 ml-6 list-disc [&>li]:mt-2 font-sans",
      lead: "text-xl text-muted-foreground font-sans",
      large: "text-lg font-semibold font-sans",
      small: "text-sm font-medium leading-none font-sans",
      muted: "text-sm text-muted-foreground font-sans",
    },
  },
  defaultVariants: {
    variant: "p",
  },
});

export interface TypographyProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType;
}

export function Typography({
  className,
  variant,
  as,
  ...props
}: TypographyProps) {
  const Comp = as || (variant === "p" || variant === "lead" || variant === "large" || variant === "small" || variant === "muted" ? "p" : variant || "p");
  
  return (
    // @ts-ignore
    <Comp
      className={cn(typographyVariants({ variant, className }))}
      {...props}
    />
  );
}
