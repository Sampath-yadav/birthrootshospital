import * as React from "react";

import { cn } from "~/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => (
    <input
      type={type}
      ref={ref}
      className={cn(
        "border-line text-ink placeholder:text-charcoal flex h-10 w-full rounded-full border-[1.5px] bg-white px-4 text-sm transition-colors duration-200 outline-none hover:border-border-strong focus:border-brand-strong focus:ring-2 focus:ring-brand-strong/25",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export { Input };
