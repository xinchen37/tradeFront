import { useState } from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

import { commonUserSubAdd } from '@/api/common/index';
import ClearableTextfield from '@/components/ClearableTextField';
// import Typography from '@mui/material/Typography';

// import IconBrand from '@/assets/icons/icon-brand.svg?react';
import Dialog, { type Props as DialogProps } from '@/components/Dialog';
import { useUserData } from '@/stores/useUserData';

type Props = DialogProps;

export default function AddSubAccount({ ...props }: Props) {
  const [inputValue, setInputValue] = useState('');

  const { updateSubAccountBalanceList, subAccountBalanceList } = useUserData();
  const nonPrimaryUsers = subAccountBalanceList.filter((item) => item.userType !== 1);

  const handleChange = (value: string) => {
    setInputValue(value);
  };
  const handleClose = () => {
    setInputValue(''); // 清空输入框
    props.onClose?.(); // 调用父组件传入的关闭回调
  };

  // 单独封装的确认方法
  const handleConfirm = async () => {
    if (!inputValue.trim()) {
      console.warn('Input value is empty');
      return; // 输入为空时直接返回，不调用接口
    }

    try {
      await commonUserSubAdd({ name: inputValue }); // 调用接口
      handleClose();
      updateSubAccountBalanceList();
      useUserData.getState().updateUserList();
    } catch (error) {
      console.error('Failed to add sub account:', error);
    }
  };
  return (
    <Dialog {...props}>
      <Box className="flex w-[360px] flex-col items-center gap-y-2 pt-4 pb-4">
        <ClearableTextfield
          label={
            <Box className="flex items-center gap-x-2">Sub{nonPrimaryUsers?.length + 1}'s name</Box>
          }
          fullWidth
          value={inputValue}
          onChange={handleChange}
        />
      </Box>
      <Box className="flex gap-x-4">
        <Button color="inherit" size="large" onClick={handleClose}>
          Cancel
        </Button>
        <Button color="primary" size="large" onClick={handleConfirm}>
          Confirm
        </Button>
      </Box>
    </Dialog>
  );
}
