import { cn } from "@/lib/utils";
import React from "react";

type SectionProps = {
  id: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-16 md:py-24 w-screen h-screen flex flex-col justify-center", className)}>
      {children}
    </section>
  );
}
