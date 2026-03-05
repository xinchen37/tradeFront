import { type MouseEventHandler, useCallback, useMemo, useState } from 'react';
import { NavLink, type To } from 'react-router';
import { useNavigate } from 'react-router';

import { Avatar, CircularProgress, Divider, List, ListItem, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Popover from '@mui/material/Popover';

// import Popper from '@mui/material/Popper';

import type { UseConnectionReturnType } from 'wagmi';

import { commonUserChangeUser } from '@/api/common';
import IconAdd from '@/assets/icons/icon-add.svg?react';
import IconBell from '@/assets/icons/icon-bell.svg?react';
import IconBrandLabel from '@/assets/icons/icon-brand-label.svg?react';
import IconBrand from '@/assets/icons/icon-brand.svg?react';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import IconCopy from '@/assets/icons/icon-copy.svg?react';
import IconDefaultWallet from '@/assets/icons/icon-default-wallet.svg';
import IconDisconnect from '@/assets/icons/icon-disconnect.svg?react';
import IconPhone from '@/assets/icons/icon-phone.svg?react';
import IconSelected from '@/assets/icons/icon-selected.svg?react';
import IconSetting from '@/assets/icons/icon-setting.svg?react';
import { walletConnectConfig } from '@/common';
import DepositWithdrawalDialog from '@/components/DepositWithdrawalDialog';
import ConnectWalletButton from '@/components/WalletButton';
import { useAccount } from '@/hooks';
import { useToast } from '@/hooks/ui/useToast';
import SettingsDrawer from '@/layouts/components/SettingsDrawer';
import { useUserData } from '@/stores';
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
  setToken,
  userName,
  setAccountName,
}: {
  connection: UseConnectionReturnType;
  account: `0x${string}` | undefined;
  setToken: (token: string) => void;
  userName: string | null;
  setAccountName: (name: string | null) => void;
  logout: () => void;
}) => {
  const navigate = useNavigate();
  const { userList, updateAccountAssetList } = useUserData();

  const [curUserName, setCurUserName] = useState(userName || account);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const { openToast } = useToast();

  const handleClose = useCallback(() => {
    setAnchorEl(null);
  }, [setAnchorEl]);

  const handleOpenMenu: MouseEventHandler<HTMLDivElement> = useCallback((e) => {
    setAnchorEl(e.currentTarget);
  }, []);

  // 添加复制功能
  const handleCopyAccount = useCallback(
    async (text: string | undefined) => {
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        openToast('Copied to clipboard');
        // 可以添加提示信息
      } catch (err) {
        console.error('Failed to copy text: ', err);
      }
    },
    [openToast],
  );

  // 切换账户
  const [switchLoading, setSwitchLoading] = useState<Record<string, boolean>>({});
  const handleSwitchAccount = useCallback(
    async ({ name, isMain }: { name: string; isMain: boolean }) => {
      if (name === curUserName) return;
      try {
        setSwitchLoading((prev) => ({
          ...prev,
          [name]: true,
        }));
        const { data } = await commonUserChangeUser({ name, toMain: isMain });
        setToken(data);
        setCurUserName(name);
        setAccountName(name);
        updateAccountAssetList();
        window.location.reload();
      } catch (error) {
        const err = error as ServerError;
        openToast(err.msg);
      } finally {
        setSwitchLoading((prev) => ({
          ...prev,
          [name]: false,
        }));
      }
    },
    [curUserName, openToast, setAccountName, setToken, updateAccountAssetList],
  );

  // 当前主账户
  const mainAccount = useMemo(() => {
    const main = userList?.find((item) => item.isMain);
    return {
      ...main,
      name: account,
    };
  }, [userList, account]);

  // 子账户集合
  const subAccounts = useMemo(() => {
    return userList?.filter((item) => !item.isMain) || [];
  }, [userList]);

  const open = useMemo(() => Boolean(anchorEl), [anchorEl]);

  const popperId = useMemo(() => (open ? 'account-simple-popover' : undefined), [open]);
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
      <Box
        className="flex cursor-pointer items-center gap-x-1"
        onClick={handleOpenMenu}
        aria-describedby={popperId}
      >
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

      <Popover
        anchorEl={anchorEl}
        id={popperId}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            sx: () => ({
              border: `1px solid transparent`,
              transform: 'translateY(10px) !important',
            }),
          },
        }}
      >
        <Box className="bg-layer-dark flex w-60 flex-col rounded-lg px-4 py-2">
          {/* 主帐户 */}
          <Box
            key="main-account"
            className="main-account flex items-center justify-between gap-x-2"
          >
            <Box className="flex-1 flex-col gap-y-1">
              <Box>
                <Typography
                  component={'span'}
                  className="text-[12px]"
                  sx={(t) => ({
                    color: t.palette.text.secondary,
                  })}
                >
                  Main Account
                </Typography>
              </Box>
              <Box className="flex items-center gap-x-2">
                <Typography
                  component={'span'}
                  className="cursor-pointer text-[14px] font-semibold"
                  onClick={() => {
                    handleSwitchAccount({
                      name: account as string,
                      isMain: true,
                    });
                  }}
                >
                  {limitWords(account as string, 6, -4)}
                </Typography>
                <Box className="cursor-pointer" onClick={() => handleCopyAccount(account)}>
                  <IconCopy />
                </Box>
              </Box>
            </Box>

            {(!userName || userName === mainAccount?.name) && (
              <Box>
                {switchLoading[mainAccount?.name ?? ('main' as string)] ? (
                  <CircularProgress size={16} color="primary" />
                ) : (
                  <IconSelected />
                )}
              </Box>
            )}
          </Box>

          {/***  子帐户 */}
          <Box className="sub-accounts">
            <List className="flex flex-col gap-y-1">
              {subAccounts.length > 0 ? (
                <>
                  {subAccounts.map((el, index) => (
                    <ListItem
                      className="flex cursor-pointer items-center justify-between gap-x-2 pt-0 pr-0 pb-0 pl-0"
                      key={el.name}
                      onClick={() =>
                        handleSwitchAccount({
                          name: el.name,
                          isMain: el.isMain,
                        })
                      }
                    >
                      <Box className="flex-1">
                        <Box className="flex-col gap-y-1">
                          <Box>
                            <Typography
                              component={'span'}
                              className="text-[12px]"
                              sx={(t) => ({
                                color: t.palette.text.secondary,
                              })}
                            >
                              Sub {index + 1}
                            </Typography>
                          </Box>
                          <Box className="flex items-center">
                            <Typography component={'span'} className="text-[12px]">
                              {el.name}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                      {userName === el.name && (
                        <Box className="flex-none">
                          {switchLoading[el?.name as string] ? (
                            <CircularProgress size={16} color="primary" />
                          ) : (
                            <IconSelected />
                          )}
                        </Box>
                      )}
                    </ListItem>
                  ))}
                </>
              ) : (
                <ListItem className="pt-0 pr-0 pb-0 pl-0">
                  <Box className="flex min-h-12 items-center">
                    <Typography
                      className="text-[12px]"
                      sx={(t) => ({
                        color: t.palette.text.secondary,
                      })}
                    >
                      No sub-accounts added yet.
                    </Typography>
                  </Box>
                </ListItem>
              )}
            </List>
          </Box>

          {/** add sub-account */}
          <Box
            className="mb-6 flex cursor-pointer items-center gap-x-2"
            sx={(t) => ({
              color: t.palette.text.primary,
            })}
            onClick={() => {
              navigate({ pathname: '/subAccount' }, { replace: true });
            }}
          >
            <IconAdd />
            <Typography className="text-[12px] font-medium">Add sub account</Typography>
          </Box>

          <Divider
            sx={() => ({
              borderColor: `rgba(102, 102, 102, 0.3)`,
            })}
          />

          {/** disconnect */}
          <Box onClick={logout} className="mt-5 flex cursor-pointer items-center gap-x-2 pb-2">
            <IconDisconnect />
            <Typography
              className="text-[12px] font-medium"
              sx={(t) => ({
                color: t.palette.primary.main,
              })}
            >
              Disconnect
            </Typography>
          </Box>
        </Box>
      </Popover>
    </>
  );
};

export default function Header() {
  const { connection, isLogin, accountAddress, logout, setToken, setUserName, userName } =
    useAccount();
  const [openDepositDialog, setOpenDepositDialog] = useState(false);
  const [openSettingDrawer, setOpenSettingDrawer] = useState(false);
  const isMoreMenu = false;
  const MenuList: { label: string; to: To }[] = [
    {
      label: 'Trade',
      to: '/trade',
    },
    {
      label: 'Portfolio',
      to: '/portfolio',
    },
    // {
    //   label: 'subAccount',
    //   to: '/subAccount',
    // },
    // {
    //   label: 'Vaults',
    //   to: '/vaults',
    // },
    // {
    //   label: 'Referrals',
    //   to: '/referrals',
    // },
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
        {isMoreMenu && <MoreMenu />}
      </Box>
      <Box className="flex items-center gap-x-6 px-4 pr-2">
        {isLogin ? (
          <>
            <Button
              size="small"
              className="font-bold"
              onClick={() => setOpenDepositDialog(true)}
              color="primary"
            >
              Deposit
            </Button>
            <AccountMenu
              connection={connection}
              account={accountAddress}
              logout={logout}
              userName={userName}
              setToken={setToken}
              setAccountName={setUserName}
            />
            <DepositWithdrawalDialog
              open={openDepositDialog}
              type="Deposit"
              onClose={() => setOpenDepositDialog(false)}
            />
          </>
        ) : (
          <ConnectWalletButton />
        )}

        <IconButton>
          <IconPhone />
        </IconButton>
        <IconButton>
          <IconBell />
        </IconButton>
        <IconButton onClick={() => setOpenSettingDrawer(true)}>
          <IconSetting />
        </IconButton>
        <SettingsDrawer open={openSettingDrawer} onClose={() => setOpenSettingDrawer(false)} />
      </Box>
    </Box>
  );
}
