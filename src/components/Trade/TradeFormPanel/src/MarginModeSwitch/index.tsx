import Button from '@mui/material/Button';

import { useTradeOrder } from '@/stores/useTradeOrder';

/**
 * 保证金模式按钮组件
 * 用于显示和切换保证金模式（全仓或逐仓）
 */
const MarginModeButton = () => {
  const { marginType } = useTradeOrder(); // 使用交易订单相关的状态或方法（此处为空解构）
  return (
    <Button color="tertiary" size="small" className="flex-1">
      {marginType === 1 ? 'Cross' : 'Isolated'}
    </Button>
  );
};

export default MarginModeButton;
