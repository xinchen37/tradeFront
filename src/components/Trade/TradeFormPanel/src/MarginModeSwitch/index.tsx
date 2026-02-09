import { useState } from 'react';

import Button from '@mui/material/Button';

import { MARGIN_TYPE } from '@/common/trade';
import AdjustMarginDialog from '@/components/AdjustMarginDialog';
import { useUserData } from '@/stores/useUserData';

/**
 * 保证金模式按钮组件
 * 用于显示和切换保证金模式（全仓或逐仓）
 */
const MarginModeButton = ({ symbol }: { symbol: string }) => {
  const { marginType, setMarginType } = useUserData(); // 使用交易订单相关的状态或方法（此处为空解构）
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button color="tertiary" size="small" className="flex-1" onClick={() => setOpen(true)}>
        {marginType === MARGIN_TYPE.cross ? 'Cross' : 'Isolated'}
      </Button>
      <AdjustMarginDialog
        open={open}
        onClose={() => setOpen(false)}
        onFinish={() => setOpen(false)}
        marginType={marginType}
        symbol={symbol}
        setMarginType={setMarginType}
      />
    </>
  );
};

export default MarginModeButton;
