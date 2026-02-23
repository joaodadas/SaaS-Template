import * as React from 'react';
import { cn } from '@/lib/utils';

const SOFT_SHADOW =
  '0px 0px 0px 1px rgba(0,0,0,0.06), 0px 1px 2px -1px rgba(0,0,0,0.06), 0px 2px 4px 0px rgba(0,0,0,0.04)';

function Surface({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="surface"
      className={cn('rounded-xl bg-[#efefef] p-2', className)}
      style={{ boxShadow: SOFT_SHADOW }}
      {...props}
    />
  );
}

function SurfaceHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="surface-header"
      className={cn('flex items-center gap-1.5 px-2 pb-2 pt-0.5', className)}
      {...props}
    />
  );
}

export { Surface, SurfaceHeader };
