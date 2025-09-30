import { cn } from '@/lib/utils';
import React from 'react';

type LogoProps = {
  className?: string;
};

const Logo = ({ className }: LogoProps) => (
  <div className={cn('flex flex-col items-start', className)}>
    <span className="text-xl font-bold font-headline text-current">
      Vitalvo Alimentos
    </span>
    <span className="text-sm font-medium text-current/80 -mt-1">
      O Sabor que Abraça
    </span>
  </div>
);

export default Logo;
