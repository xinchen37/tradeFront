import {
  type MouseEvent,
  type MouseEventHandler,
  type ReactElement,
  cloneElement,
  useCallback,
  useMemo,
  useState,
} from 'react';

import MuiMenu from '@mui/material/Menu';
import MuiMenuItem from '@mui/material/MenuItem';

export type Props<T> = {
  value: T;
  menus: Record<string, T>;
  onChange(v: T): void;
  children: ReactElement<{
    onClick?: MouseEventHandler<Element>;
  }>;
};

export default function Menu<T>({ value, menus, onChange, children }: Props<T>) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleOpen = useCallback((event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, []);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  const trigger = useMemo(() => {
    return cloneElement(children, {
      onClick: (e: MouseEvent<HTMLElement>) => {
        children.props.onClick?.(e); // 保留原有 onClick
        handleOpen(e);
      },
    });
  }, [children, handleOpen]);

  return (
    <>
      {trigger}
      <MuiMenu open={open} onClose={handleClose} anchorEl={anchorEl}>
        {Object.entries(menus).map(([k, v]) => (
          <MuiMenuItem
            key={k}
            selected={v === value}
            onClick={() => {
              onChange(v);
              handleClose();
            }}
          >
            {k}
          </MuiMenuItem>
        ))}
      </MuiMenu>
    </>
  );
}
