import { NavLink, type To } from 'react-router';

import { Box, IconButton } from '@mui/material';

import IconBell from '@/assets/icons/icon-bell.svg?react';
import IconBrandLabel from '@/assets/icons/icon-brand-label.svg?react';
import IconBrand from '@/assets/icons/icon-brand.svg?react';
import IconPhone from '@/assets/icons/icon-phone.svg?react';
import IconSetting from '@/assets/icons/icon-setting.svg?react';
import ConnectWalletButton from '@/components/WalletButton';

export default function Header() {
  const MenuList: { label: string; to: To }[] = [
    {
      label: 'Trade',
      to: '/',
    },
    {
      label: 'Portfolio',
      to: '/x',
    },
    {
      label: 'Vaults',
      to: '/b',
    },
    {
      label: 'Referrals',
      to: '/c',
    },
  ];

  return (
    <Box className="flex h-14 items-center">
      <Box className="flex items-center gap-x-2 px-5">
        <IconBrand />
        <IconBrandLabel />
      </Box>
      <Box className="flex flex-1 items-center gap-x-2 overflow-hidden px-6">
        {MenuList.map((menu) => (
          <NavLink
            key={menu.label}
            to={menu.to}
            className={({ isActive }) =>
              `${isActive ? 'text-primary' : ''} typography-subtitle1 px-4 py-2 font-medium!`
            }
          >
            {menu.label}
          </NavLink>
        ))}
      </Box>
      <Box className="flex items-center gap-x-6 px-4 pr-2">
        <ConnectWalletButton />
        <IconButton>
          <IconPhone />
        </IconButton>
        <IconButton>
          <IconBell />
        </IconButton>
        <IconButton>
          <IconSetting />
        </IconButton>
      </Box>
    </Box>
  );
}
