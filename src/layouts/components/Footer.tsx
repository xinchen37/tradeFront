import { Box, IconButton } from '@mui/material';

import IconDiscord from '@/assets/icons/icon-discord.svg?react';
import IconMedium from '@/assets/icons/icon-medium.svg?react';
import IconStreamLineSetting from '@/assets/icons/icon-stream-line-setting.svg?react';
import IconTwitter from '@/assets/icons/icon-twitter.svg?react';

export default function Header() {
  const StreamLineList: {
    label: string;
    price: string;
    amplitude: number;
  }[] = [
    {
      label: 'sol-usd1',
      price: '189.21',
      amplitude: 0.0043,
    },
    {
      label: 'sol-usd1',
      price: '189.21',
      amplitude: 0.0043,
    },
    {
      label: 'sol-usd1',
      price: '189.21',
      amplitude: 0.0043,
    },
  ];

  return (
    <Box className="flex h-9 items-center">
      <IconButton className="ml-2">
        <IconStreamLineSetting />
      </IconButton>
      <Box className="flex h-full flex-1 items-center gap-x-8 overflow-hidden">
        {StreamLineList.map(({ label, price, amplitude }, i) => (
          <Box className="flex gap-x-1" key={i}>
            <Box
              component={'span'}
              className={`typography-body3 font-medium whitespace-nowrap uppercase ${amplitude >= 0 ? 'text-long-dark' : 'text-short-dark'}`}
            >
              {label}
            </Box>
            <Box
              component={'span'}
              className="typography-body3 text-text-secondary font-medium whitespace-nowrap"
            >
              {price}
            </Box>
            <Box
              component={'span'}
              className={`typography-body3 font-medium whitespace-nowrap ${amplitude >= 0 ? 'text-long-dark' : 'text-short-dark'}`}
            >
              {amplitude >= 0 ? '+' : ''}
              {3.65}({amplitude})
            </Box>
          </Box>
        ))}
      </Box>
      <Box className="flex h-full items-center gap-x-2 px-4">
        <Box component={'span'} className="text-text-secondary cursor-pointer">
          Help&Support
        </Box>

        <IconDiscord className="cursor-pointer" />
        <IconMedium className="cursor-pointer" />
        <IconTwitter className="cursor-pointer" />
      </Box>
    </Box>
  );
}
