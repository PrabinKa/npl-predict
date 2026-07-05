import type { ClassValue } from "class-variance-authority/types";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

// class-variance-authority, usually called CVA, helps manage component variants cleanly.
// CVA lets you define variants in one structured object.

// clsx
// → Handles conditional class names.

// tailwind-merge
// → Removes Tailwind conflicts correctly.

// For example:

// cn("h-9 bg-primary", "h-12")
// becomes:
// "h-12 bg-primary"

// The later h-12 replaces h-9.

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
