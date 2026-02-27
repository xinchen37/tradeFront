import { useEffect, useState } from 'react';
import { useCallback } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

import type { BizOwnerAllBalancesResponse } from '@/api/biz/biz-dto';
import { bizAssetTransfer } from '@/api/biz/index';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import change from '@/assets/images/change.png';
import { COIN, USER_ACCOUNT_TYPE } from '@/common/config';
import ClearableTextfield from '@/components/ClearableTextField';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useUserData } from '@/stores/useUserData';
import { Decimal, formatNumber } from '@/utils';

type Props = DialogProps & {
  data?: BizOwnerAllBalancesResponse | null | undefined;
};
type FormValues = {
  amount: string;
};
export default function TransferDialog({ ...props }: Props) {
  const { subAccountBalanceList, updateSubAccountBalanceList, updateAccountAssetList } =
    useUserData(); // 接口数据,要打开

  const nonPrimaryUsers = subAccountBalanceList.filter((item) => item.userType !== 1); // 接口数据,要打开
  const [toAccount, setToAccount] = useState(props.data?.userName || nonPrimaryUsers[0]?.userName);
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    return nonPrimaryUsers.findIndex((user) => user.userName === toAccount);
  });
  useEffect(() => {
    if (props.data?.userName) {
      setToAccount(props.data.userName);
    }
  }, [props.data]);
  // 3. 当 nonPrimaryUsers 变化且当前 toAccount 为空时，设置默认值
  useEffect(() => {
    if (!toAccount && nonPrimaryUsers.length > 0) {
      setToAccount(nonPrimaryUsers[0].userName);
    }
    const index = nonPrimaryUsers.findIndex((user) => user.userName === toAccount);
    setCurrentIndex(index);
  }, [nonPrimaryUsers, toAccount]);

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
  const {
    control,
    setValue,
    clearErrors,
    trigger,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      amount: '',
    },
  });
  const amount = useWatch({ control, name: 'amount' });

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
    : subAccountBalanceList
        .find((user) => user.userType === 1)
        ?.balances?.reduce(
          (total, balance) =>
            total +
            balance.balanceDetails.reduce(
              (sum, detail) => sum + (Number(detail.avbAmount) || 0),
              0,
            ),
          0,
        ) || 0;

  // 最大值
  const handlerMax = useCallback(() => {
    setValue('amount', availableAmount.toString());
  }, [availableAmount, setValue]);
  const handleConfirm = async () => {
    const isValid = await trigger();

    // 如果验证未通过，直接返回
    if (!isValid) {
      console.warn('Form validation failed');
      return;
    }
    const amountNum = Number(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      console.warn('Transfer amount must be greater than 0');
      // 可以在这里添加提示信息给用户，例如使用 toast 或 alert
      return;
    }
    setLoading(true);

    try {
      const response = await bizAssetTransfer({
        fromAccountType: USER_ACCOUNT_TYPE,
        toAccountType: USER_ACCOUNT_TYPE,
        transferAmt: amount,
        subUserName: toAccount,
        isToMain: isSwapped ? true : false,
        coin: COIN,
      });
      console.log('Transfer successful:', response);
      // 关闭弹窗或其他后续操作
      props.onClose?.();
      updateSubAccountBalanceList();
      updateAccountAssetList();
    } catch (error) {
      console.error('Transfer failed:', error);
      // 处理错误，例如显示提示信息
    } finally {
      setLoading(false);
    }
  };

  const validateAmount = useCallback(
    (value: string) => {
      if (!value) return 'Amount is required';
      const num = Number(value);
      if (isNaN(num) || num <= 0) return 'Insufficient balance';
      if (Decimal(value).gt(availableAmount))
        return `Maximum transfer amount is: ${availableAmount}`;
      return true;
    },
    [availableAmount],
  );
  const [loading, setLoading] = useState(false);

  return (
    <Dialog
      {...props}
      onClose={() => {
        props.onClose?.(); // 调用父组件的 onClose
        setIsSwapped(false); // 重置 isSwapped
        reset({ amount: '' });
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
                <Typography className="text-[10px] text-[#999999]">
                  Sub{currentIndex + 1}
                </Typography>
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
          <Box className="bg-layer-dark mt-1 flex w-[360px] flex-col rounded-lg px-4 py-2">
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
        <Box className="mt-4 flex items-center gap-x-1">
          <Typography className="item-center flex text-[14px] text-[#999999]">
            Available:{' '}
          </Typography>
          <Typography className="text-[14px] text-[#ffffff]">
            {' '}
            {formatNumber(availableAmount, { decimals: 0 })} USD1
          </Typography>
        </Box>

        <Box className="flex flex-col gap-y-2">
          <Controller
            name="amount"
            control={control}
            rules={{
              validate: validateAmount,
            }}
            render={({ field }) => (
              <ClearableTextfield
                label="Amount"
                value={field.value}
                numberOpts={{
                  decimals: 4,
                }}
                inputMode="decimal"
                onFocus={() => {
                  clearErrors();
                }}
                onChange={(v) => {
                  setValue('amount', v);
                }}
                slotProps={{
                  input: {
                    endAdornment: (
                      <Typography
                        variant="subtitle2"
                        color="primary"
                        className="cursor-pointer"
                        onClick={handlerMax}
                      >
                        Max
                      </Typography>
                    ),
                  },
                }}
              />
            )}
          />
          {errors.amount?.message && (
            <Box>
              <Typography color="error" className="text-[12px] font-normal" variant="subtitle2">
                {errors.amount?.message}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
      <Box className="flex gap-x-4">
        <Button
          color="primary"
          loading={loading}
          className="flex-1"
          size="large"
          onClick={handleConfirm}
        >
          Confirm
        </Button>
      </Box>
    </Dialog>
  );
}
