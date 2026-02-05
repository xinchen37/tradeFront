import { useEffect, useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

import type { BizOwnerAllBalancesResponse } from '@/api/biz/biz-dto';
import { bizAssetTransfer } from '@/api/biz/index';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import change from '@/assets/images/change.png';
import ClearableTextfield from '@/components/ClearableTextField';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useUserData } from '@/stores/useUserData';
import { formatNumber } from '@/utils';

type Props = DialogProps & {
  data?: BizOwnerAllBalancesResponse | null | undefined;
};

export default function TransferDialog({ ...props }: Props) {
  const [toAccount, setToAccount] = useState(props.data?.userName || 'Sub1');
  useEffect(() => {
    if (props.data?.userName) {
      setToAccount(props.data.userName);
    }
  }, [props.data]);

  const { updateSubAccountBalanceList } = useUserData(); // 接口数据,要打开
  //  subAccountBalanceList,
  // const nonPrimaryUsers = subAccountBalanceList.filter(item => item.userType !== 1); // 接口数据,要打开
  const nonPrimaryUsers = [
    {
      userName: 'string1', //	用户名称(子用户有值)
      userType: 1, //用户类型 1-主用户 2-子用户
      accountType: 1, //	账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户；
      balances: [
        {
          coin: 'string', // 币种
          crossOverMarginLoss: '0', // 全仓超过初始保证金的亏损
          balanceDetails: [
            {
              accountType: 1, //	账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户；
              avbAmount: '1000', //	可用金额
              frozenAmount: '1000', //	冻结金额
            },
          ],
        },
      ],
    },
    {
      userName: 'string2', //	用户名称(子用户有值)
      userType: 1, //用户类型 1-主用户 2-子用户
      accountType: 1, //	账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户；
      balances: [
        {
          coin: 'string', // 币种
          crossOverMarginLoss: '0', // 全仓超过初始保证金的亏损
          balanceDetails: [
            {
              accountType: 1, //	账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户；
              avbAmount: '1100', //	可用金额
              frozenAmount: '1100', //	冻结金额
            },
          ],
        },
      ],
    },
    {
      userName: 'string3', //	用户名称(子用户有值)
      userType: 1, //用户类型 1-主用户 2-子用户
      accountType: 1, //	账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户；
      balances: [
        {
          coin: 'string', // 币种
          crossOverMarginLoss: '0', // 全仓超过初始保证金的亏损
          balanceDetails: [
            {
              accountType: 1, //	账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户；
              avbAmount: '1200', //	可用金额
              frozenAmount: '1200', //	冻结金额
            },
          ],
        },
      ],
    },
  ];
  const [inputValue, setInputValue] = useState('');
  const handleChange = (value: string) => {
    // setInputValue(value);
    const numericValue = Number(value);
    if (!isNaN(numericValue) && numericValue <= availableAmount) {
      setInputValue(value);
    }
  };
  const [isSwapped, setIsSwapped] = useState(false); // 控制是否交换
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  // 交换逻辑
  const handleSwap = () => {
    setIsSwapped((prev) => !prev); // 切换状态
  };

  // 在 Popover 中点击选项时调用
  const handleSelectSubAccount = (account: string) => {
    setToAccount(account);
    handleClose();
  };
  const handleMaxClick = () => {
    setInputValue(availableAmount.toString());
  };
  // 计算 available 值
  const availableAmount = isSwapped
    ? nonPrimaryUsers
        .find((user) => user.userName === toAccount)
        ?.balances?.reduce(
          (total, balance) =>
            total +
            balance.balanceDetails.reduce(
              (sum, detail) => sum + (Number(detail.avbAmount) || 0),
              0,
            ),
          0,
        ) || 0
    : props.data?.balances?.reduce(
        (total, balance) =>
          total +
          balance.balanceDetails.reduce((sum, detail) => sum + (Number(detail.avbAmount) || 0), 0),
        0,
      ) || 0;
  const handleConfirm = async () => {
    try {
      const response = await bizAssetTransfer({
        fromAccountType: 1,
        toAccountType: 1,
        transferAmt: inputValue,
        subUserName: toAccount,
        isToMain: isSwapped ? true : false,
        coin: 'USD1',
      });
      console.log('Transfer successful:', response);
      // 关闭弹窗或其他后续操作
      props.onClose?.();
      updateSubAccountBalanceList();
    } catch (error) {
      console.error('Transfer failed:', error);
      // 处理错误，例如显示提示信息
    }
  };
  return (
    <Dialog
      {...props}
      onClose={() => {
        props.onClose?.(); // 调用父组件的 onClose
        setIsSwapped(false); // 重置 isSwapped
      }}
    >
      <Box
        className="flex w-[360px] flex-col gap-y-2 pt-4 pb-4"
        style={{
          position: 'relative',
        }}
      >
        <Box className={`flex flex-col gap-y-2 ${isSwapped ? 'flex-col-reverse' : ''}`}>
          <Box className="border-layer flex h-[63px] w-full flex-col justify-center gap-y-2 rounded-lg border pl-4">
            <Typography className="text-[12px] text-[#999999]">
              {isSwapped ? 'To' : 'From'}
            </Typography>
            <Typography className="text-[14px]">Main Account</Typography>
          </Box>
          <Box
            className="flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-lg"
            style={{
              backgroundColor: '#FDDF1C',
              position: 'absolute',
              right: 24,
              top: 60,
            }}
            onClick={handleSwap}
          >
            <Box component={'img'} src={change} className="w-[20px] shrink-0 grow-0 select-none" />
          </Box>
          <Box
            onClick={(event) => handleClick(event)}
            className="border-layer flex h-[63px] w-full cursor-pointer flex-col justify-center gap-y-2 rounded-lg border pl-4"
          >
            <Typography className="text-[12px] text-[#999999]">
              {isSwapped ? 'From' : 'To'}
            </Typography>
            <Box className="flex items-center gap-x-2">
              <Box className="border-layer flex w-[32px] items-center justify-center rounded-sm border">
                <Typography className="text-[10px] text-[#999999]">Sub1</Typography>
              </Box>
              <Typography className="text-[14px]">{toAccount}</Typography>

              <IconChevronOutline
                className=""
                style={{
                  marginLeft: 'auto',
                  marginRight: 16,
                }}
              />
            </Box>
          </Box>
        </Box>
        <Popover anchorEl={anchorEl} open={open} onClose={handleClose}>
          <Box className="bg-layer-dark flex flex-col rounded-lg px-4 py-2">
            {nonPrimaryUsers.map((account) => (
              <Box
                key={account.userName}
                className="cursor-pointer py-2 hover:bg-[#333]"
                onClick={() => {
                  handleSelectSubAccount(account.userName);
                  handleClose(); // 关闭 Popover
                }}
              >
                {account.userName}
              </Box>
            ))}
          </Box>
        </Popover>
        <Typography className="item-center mt-4 flex gap-x-1 text-[14px] text-[#999999]">
          Available:{' '}
          <Typography className="text-[#fff]">
            {' '}
            {formatNumber(availableAmount, { decimals: 0 })} USD1
          </Typography>
        </Typography>

        <ClearableTextfield
          label={<Box className="flex items-center gap-x-2">Amount</Box>}
          fullWidth
          value={inputValue}
          onChange={handleChange}
          slotProps={{
            input: {
              endAdornment: (
                <Box className="cursor-pointer" onClick={handleMaxClick}>
                  <Typography className="text-[14px] text-[#FDDF1C]">Max</Typography>
                </Box>
              ),
            },
          }}
        />
      </Box>
      <Box className="flex gap-x-4">
        <Button color="primary" className="flex-1" size="large" onClick={handleConfirm}>
          Confirm
        </Button>
      </Box>
    </Dialog>
  );
}
