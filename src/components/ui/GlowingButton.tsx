import React from 'react';
import type { ComponentProps } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

type MotionButtonProps = ComponentProps<typeof motion.button>;
type MotionAnchorProps = ComponentProps<typeof motion.a>;

export interface GlowingButtonProps extends Omit<MotionButtonProps, 'ref'> {
  href?: string;
  className?: string;
  target?: string;
  rel?: string;
}

export const GlowingButton = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, GlowingButtonProps>(
  ({ className, children, href, ...props }, ref) => {
    const baseClasses = cn(
      "relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-300 rounded-full",
      "bg-gradient-to-r from-blue-700 to-blue-500",
      "shadow-[0_0_20px_rgba(29,78,216,0.5)] hover:shadow-[0_0_40px_rgba(29,78,216,0.8)]",
      "hover:-translate-y-1 overflow-hidden group",
      className
    );

    const innerGlow = (
      <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-400 to-blue-300 opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-full"></div>
    );

    if (href) {
      const anchorProps = props as unknown as MotionAnchorProps;

      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={baseClasses}
          {...anchorProps}
        >
          {innerGlow}
          <span className="relative z-10">{children as React.ReactNode}</span>
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={baseClasses}
        {...props}
      >
        {innerGlow}
        <span className="relative z-10">{children as React.ReactNode}</span>
      </motion.button>
    );
  }
);
GlowingButton.displayName = 'GlowingButton';
