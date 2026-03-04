import { useCallback, useState } from 'react';

import { useConfig } from 'wagmi';
import { getPublicClient } from 'wagmi/actions';

const formatRange = (seconds: number) => {
  if (seconds < 10) return '≈ a few seconds';
  if (seconds < 60) {
    return `≈ ${Math.max(seconds - 5, 1)}–${seconds + 10} seconds`;
  }
  const min = Math.floor(seconds / 60);
  return `≈ ${min}–${min + 1} minutes`;
};

type Speed = 'fast' | 'normal' | 'slow';

interface EstimateResult {
  estimatedSeconds: number;
  range: string;
  blockTime: number;
  blocks: number;
}

export const useEstimateTxTime = () => {
  const config = useConfig();

  const [loading, setLoading] = useState(false);

  const estimate = useCallback(
    async ({
      speed = 'normal',
      chainId,
    }: {
      speed: Speed;
      chainId: number;
    }): Promise<EstimateResult> => {
      const publicClient = await getPublicClient(config, { chainId });
      if (!publicClient) {
        throw new Error('Public client not ready');
      }

      setLoading(true);

      try {
        /**
         * 1️⃣ 计算平均出块时间（最近 2 个块）
         */
        const latest = await publicClient.getBlock();
        const prev = await publicClient.getBlock({
          blockNumber: latest.number - 1n,
        });

        let blockTime = Number(latest.timestamp - prev.timestamp);

        // 极端兜底（防止 RPC 异常）
        if (!blockTime || blockTime <= 0) {
          blockTime = 2;
        }

        /**
         * 2️⃣ 不同速度对应等待区块数
         */
        const blocks = speed === 'fast' ? 1 : speed === 'normal' ? 2 : 3;

        /**
         * 3️⃣ 最终时间
         */
        const estimatedSeconds = blockTime * blocks;

        return {
          estimatedSeconds,
          blockTime,
          blocks,
          range: formatRange(estimatedSeconds),
        };
      } finally {
        setLoading(false);
      }
    },
    [config],
  );

  return {
    estimate,
    loading,
  };
};
