import { useEffect, useRef } from 'react';

import Box, { type BoxProps } from '@mui/material/Box';

export interface Size {
  width: number;
  height: number;
}

type Props = Omit<BoxProps<'div'>, 'onChange'> & { onChange?(size: Size): void };

export function ResizableContainer({ children, onChange, ...props }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handle = () => {
      if (containerRef.current) {
        onChange?.({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };

    window.addEventListener('resize', handle);
    handle();
    return () => {
      window.removeEventListener('resize', handle);
    };
  }, [onChange]);

  return (
    <Box ref={containerRef} {...props}>
      {children}
    </Box>
  );
}
