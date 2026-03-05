import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type UiSettingKey =
  | 'enableSignature'
  | 'midPrice'
  | 'lastPrice'
  | 'oraclePrice'
  | 'indexPrice'
  | 'displayQuickTrading'
  | 'showPositions'
  | 'showActiveOrders'
  | 'showConditionalOrders'
  | 'showTpSl'
  | 'orderPlacementConfirmation'
  | 'reverseConfirmation'
  | 'createTpSlInKline'
  | 'closePositionInKline'
  | 'changeTpSlTriggerInKline'
  | 'changeOrderPriceInKline'
  | 'changeOrderTriggerPriceInKline'
  | 'cancelOrderInKline';

export type UiSettingsState = Record<UiSettingKey, boolean>;

type UiSettingsStore = {
  settings: UiSettingsState;
  setSetting: (key: UiSettingKey, value?: boolean) => void;
  resetSettings: () => void;
};

const defaultSettings: UiSettingsState = {
  enableSignature: false,
  midPrice: false,
  lastPrice: false,
  oraclePrice: false,
  indexPrice: false,
  displayQuickTrading: false,
  showPositions: true,
  showActiveOrders: true,
  showConditionalOrders: false,
  showTpSl: false,
  orderPlacementConfirmation: false,
  reverseConfirmation: false,
  createTpSlInKline: false,
  closePositionInKline: false,
  changeTpSlTriggerInKline: false,
  changeOrderPriceInKline: false,
  changeOrderTriggerPriceInKline: false,
  cancelOrderInKline: false,
};

export const useUiSettings = create<UiSettingsStore>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      setSetting: (key, value) => {
        const current = get().settings[key];
        set({
          settings: {
            ...get().settings,
            [key]: value ?? !current,
          },
        });
      },
      resetSettings: () => {
        set({ settings: defaultSettings });
      },
    }),
    {
      name: 'ui-settings',
      version: 1,
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
