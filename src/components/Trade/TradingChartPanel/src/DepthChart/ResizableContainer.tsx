import { useEffect, useRef } from 'react';

import Box, { type BoxProps } from '@mui/material/Box';

export interface Size {
  width: number;
  height: number;
}

type Props = Omit<BoxProps<'div'>, 'onChange'> & { onChange?(size: Size): void };

export function ResizableContainer({ children, onChange, ...props }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const emitSize = () => {
      const node = containerRef.current;
      if (!node) return;
      onChange?.({
        width: node.clientWidth,
        height: node.clientHeight,
      });
    };

    const scheduleEmit = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      // Coalesce frequent resize events into one frame to reduce render pressure.
      rafRef.current = requestAnimationFrame(emitSize);
    };

    const observer = new ResizeObserver(scheduleEmit);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    emitSize();
    return () => {
      observer.disconnect();
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [onChange]);

  return (
    <Box ref={containerRef} {...props}>
      {children}
    </Box>
  );
}
