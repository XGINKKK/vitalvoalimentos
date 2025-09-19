import { cn } from '@/lib/utils';
import React from 'react';

type LogoProps = {
  className?: string;
};

const Logo = ({ className }: LogoProps) => (
  <div className={cn('flex items-center gap-3', className)}>
    <svg width="32" height="32" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="8" fill="hsl(var(--primary))"/>
      <path d="M12.6667 10V30H18.3333V20.5L23.3333 30H29L22.6667 19L29 10H23.3333L18.3333 18.5L12.6667 10Z" fill="hsl(var(--primary-foreground))"/>
    </svg>
    <span className="text-xl font-bold font-headline text-foreground">
      Vitalvo Alimentos
    </span>
  </div>
);

export default Logo;
