import { useState } from 'react';

// type MouseEventHandler, useCallback, useEffect, useMemo,
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Popover from '@mui/material/Popover';
import Typography from '@mui/material/Typography';

import type { BizOwnerAllBalancesResponse } from '@/api/biz/biz-dto';
import IconChevronOutline from '@/assets/icons/icon-chevron-outline.svg?react';
import change from '@/assets/images/change.png';
import ClearableTextfield from '@/components/ClearableTextField';
// import IconBrand from '@/assets/icons/icon-brand.svg?react';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';

type Props = DialogProps & {
  data?: BizOwnerAllBalancesResponse;
};

export default function TransferDialog({ ...props }: Props) {
  const [inputValue, setInputValue] = useState('');
  const handleChange = (value: string) => {
    setInputValue(value);
  };
  const [isSwapped, setIsSwapped] = useState(false); // 控制是否交换
  // const [selectedSubAccount, setSelectedSubAccount] = useState('Sub1'); // 子账户选中值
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

  const [toAccount, setToAccount] = useState('Sub1');

  // 在 Popover 中点击选项时调用
  const handleSelectSubAccount = (account: string) => {
    setToAccount(account);
    handleClose();
  };
  return (
    <Dialog {...props}>
      <Box
        className="flex w-[360px] flex-col gap-y-2 pt-4 pb-4"
        style={{
          position: 'relative',
        }}
      >
        <Box className={`flex flex-col gap-y-2 ${isSwapped ? 'flex-col-reverse' : ''}`}>
          <Box className="border-layer flex h-[63px] w-full flex-col justify-center gap-y-2 rounded-lg border pl-4">
            <Typography className="text-[12px] text-[#999999]">From</Typography>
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
            <Typography className="text-[12px] text-[#999999]">To</Typography>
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
            {['Sub1', 'Sub2', 'Sub3'].map((account) => (
              <Box
                key={account}
                className="cursor-pointer py-2 hover:bg-[#333]"
                onClick={() => {
                  handleSelectSubAccount(account);
                  handleClose(); // 关闭 Popover
                }}
              >
                {account}
              </Box>
            ))}
          </Box>
        </Popover>
        <Typography className="item-center mt-4 flex gap-x-1 text-[14px] text-[#999999]">
          Available: <Typography className="text-[#fff]"> 100,000 USD1</Typography>
        </Typography>

        <ClearableTextfield
          label={<Box className="flex items-center gap-x-2">Amount</Box>}
          fullWidth
          value={inputValue}
          onChange={handleChange}
          slotProps={{
            input: {
              endAdornment: (
                <Box className="cursor-pointer">
                  <Typography className="text-[14px] text-[#FDDF1C]">Max</Typography>
                </Box>
              ),
            },
          }}
        />
      </Box>
      <Box className="flex gap-x-4">
        <Button color="primary" className="flex-1" size="large">
          Confirm
        </Button>
      </Box>
    </Dialog>
  );
}
