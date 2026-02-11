import { useEffect } from 'react';

import { socketEvent } from '@/common/mqtt';
import { wsManager } from '@/lib/ws/web-socket-manager';
import '@/lib/ws/web-socket-manager';
import { useUserData } from '@/stores';

export const useWsUserDataSync = () => {
  const token = useUserData((s) => s.token);
  const setWsCurAccountAsset = useUserData((s) => s.setWsCurAccountAsset);

  useEffect(() => {
    if (!token) return;

    const subscribe = () => {
      wsManager.sendMessage({
        method: 'UNSUBSCRIBE',
        event: socketEvent.contractAccount,
      });

      wsManager.sendMessage({
        method: 'UNSUBSCRIBE',
        event: socketEvent.userMessage,
      });

      wsManager.sendMessage({
        method: 'SUBSCRIBE',
        platform: 'soju',
        event: socketEvent.contractAccount,
        token,
      });

      wsManager.sendMessage({
        method: 'SUBSCRIBE',
        platform: 'soju',
        event: socketEvent.userMessage,
        token,
      });
    };

    const connectionSub = wsManager.connectionStatus$.subscribe((connected) => {
      if (connected) {
        subscribe();
      }
    });

    return () => {
      connectionSub.unsubscribe();
    };
  }, [token]);

  useEffect(() => {
    const accountAssetsSub = wsManager.accountAssets$.subscribe((data) => {
      setWsCurAccountAsset(data);
    });

    return () => {
      accountAssetsSub.unsubscribe();
    };
  }, [setWsCurAccountAsset]);
};
