import { type MouseEventHandler, useCallback, useMemo, useState } from 'react';
import { NavLink, type To } from 'react-router';

import { Avatar, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';

import type { UseConnectionReturnType } from 'wagmi';

import IconBell from '@/assets/icons/icon-bell.svg?react';
import IconBrandLabel from '@/assets/icons/icon-brand-label.svg?react';
import IconBrand from '@/assets/icons/icon-brand.svg?react';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import IconDefaultWallet from '@/assets/icons/icon-default-wallet.svg';
import IconPhone from '@/assets/icons/icon-phone.svg?react';
import IconSetting from '@/assets/icons/icon-setting.svg?react';
import { walletConnectConfig } from '@/common';
import ConnectWalletButton from '@/components/WalletButton';
import { useAccount } from '@/hooks/useAccount';
import { limitWords } from '@/utils';

function MoreMenu() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleOpenMenu: MouseEventHandler<HTMLDivElement> = useCallback((e) => {
    setAnchorEl(e.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, [setAnchorEl]);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  return (
    <>
      <Box
        className="typography-subtitle1 flex cursor-pointer items-center gap-x-2 px-4 py-2"
        onClick={handleOpenMenu}
      >
        More
        <IconChevronOutline />
      </Box>
      <Popover anchorEl={anchorEl} open={open} onClose={handleClose}>
        <Box className="bg-layer-dark flex flex-col rounded-lg px-4 py-2">
          <Box>1.111</Box>
          <Box>1.111</Box>
        </Box>
      </Popover>
    </>
  );
}

/**
 * 用户登录后的账户信息
 * @param param0
 * @returns
 */
const AccountMenu = ({
  connection,
  account,
  logout,
}: {
  connection: UseConnectionReturnType;
  account: `0x${string}` | undefined;
  logout: () => void;
}) => {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, [setAnchorEl]);

  const handleOpenMenu: MouseEventHandler<HTMLDivElement> = useCallback((e) => {
    setAnchorEl(e.currentTarget);
  }, []);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);
  const walletLogo = useMemo(() => {
    let icon = IconDefaultWallet;
    if (connection.isConnected && connection.connector) {
      const wallet = walletConnectConfig.find((wallet) => wallet.id === connection.connector?.id);

      if (wallet) icon = wallet.icon;
    }
    return icon;
  }, [connection]);

  return (
    <>
      <Box className="flex cursor-pointer items-center gap-x-1" onClick={handleOpenMenu}>
        <Box className="flex h-5 w-5 flex-none items-center justify-center overflow-hidden">
          <Avatar src={walletLogo} style={{ maxWidth: '100%', height: 'auto' }} />
        </Box>
        <Box className="flex-1">
          <Typography className="font-bold">{limitWords(account as string, 6, -4)}</Typography>
        </Box>
        <Box className="flex-none">
          <IconChevronOutline />
        </Box>
      </Box>

      <Popover anchorEl={anchorEl} open={open} onClose={handleClose}>
        <Box className="bg-layer-dark flex flex-col rounded-lg px-4 py-2">
          <Box onClick={logout}>Disconnect</Box>
        </Box>
      </Popover>
    </>
  );
};

export default function Header() {
  const { connection, isLogin, accountAddress, logout } = useAccount();
  const MenuList: { label: string; to: To }[] = [
    {
      label: 'Trade',
      to: '/',
    },
    {
      label: 'Portfolio',
      to: '/portfolio',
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
    <Box className="flex h-14 shrink-0 items-center">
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
        <MoreMenu />
      </Box>
      <Box className="flex items-center gap-x-6 px-4 pr-2">
        {isLogin ? (
          <AccountMenu connection={connection} account={accountAddress} logout={logout} />
        ) : (
          <ConnectWalletButton />
        )}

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
