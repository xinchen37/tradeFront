import { useState } from 'react';

import Switch from '@mui/material/Switch';

export default function SwitchPage() {
  const [featureEnabled, setFeatureEnabled] = useState(true); // 新增状态

  const label = { inputProps: { 'aria-label': '功能开关' } };

  const handleSwitchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFeatureEnabled(event.target.checked);
  };
  return (
    <Switch
      {...label}
      defaultChecked // 默认选中
      checked={featureEnabled}
      onChange={handleSwitchChange}
      sx={{
        width: 32,
        height: 18,
        padding: 0,
        '& .MuiSwitch-switchBase': {
          padding: 0,
          width: 14,
          height: 14,
          transform: 'translateX(2px) translateY(2px)', // 确保初始位置正确
          '&.Mui-checked': {
            transform: 'translateX(16px) translateY(2px)', // 移动到右边时也保持对齐
          },
        },
        '& .MuiSwitch-thumb': {
          width: 14,
          height: 14,
          borderRadius: '50%', // 强制圆形
          opacity: 1,
          backgroundColor: '#fff', // 可选：自定义颜色
        },
        '& .MuiSwitch-track': {
          borderRadius: '9px', // 让轨道也更圆润
          backgroundColor: featureEnabled ? '#FDDF1C !important' : '#333',
          opacity: '1 !important',
        },
      }}
    />
  );
}
