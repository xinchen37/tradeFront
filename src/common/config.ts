import { createConfig, http } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { coinbaseWallet, injected, metaMask, walletConnect } from 'wagmi/connectors';

import IconMetamask from '@/assets/icons/icon-metamask.svg';
import IconWalletConnect from '@/assets/icons/icon-wallet-connect.svg';
import IconOkx from '@/assets/icons/icon-wallet-okx.svg';
import IconPhantom from '@/assets/icons/icon-wallet-phantom.svg';
import IconTomo from '@/assets/icons/icon-wallet-tomo.svg';

// soju projectId
const projectId = 'df692da9e379358e097a9859efbcb56e';

export const config = createConfig({
  connectors: [injected(), walletConnect({ projectId }), metaMask(), coinbaseWallet()],
  chains: [mainnet, sepolia],
  transports: {
    [mainnet.id]: http(),
    [sepolia.id]: http(),
  },
});

export const walletConnectConfig = [
  {
    name: 'MetaMask',
    id: 'metaMaskSDK',
    installUrl: 'https://metamask.io/download',
    icon: IconMetamask,
  },
  {
    name: 'OKX Wallet',
    id: 'com.okex.wallet',
    installUrl: 'https://web3.okx.com/zh-hans/build/dev-docs/sdks/web-detect-okx-wallet',
    icon: IconOkx,
  },
  {
    name: 'Phantom',
    id: 'app.phantom',
    installUrl: 'https://phantom.com/download',
    icon: IconPhantom,
  },
  {
    name: 'TOMO',
    id: 'inc.tomo',
    installUrl:
      'https://chromewebstore.google.com/detail/tomo-wallet/pfccjkejcgoppjnllalolplgogenfojk',
    icon: IconTomo,
  },
  {
    name: 'Wallet Connect',
    id: 'walletConnect',
    installUrl: null,
    icon: IconWalletConnect,
  },
] as const;

export const SYMBOL_COINS = {
  coin1: 'trade',
  coin2: 'settle',
};

// 止盈止损触价格触发类型
export const TpSlTriggerMenus = [
  { name: 'Market', value: 2 },
  { name: 'Last', value: 1 },
] as const;

export const TpSlTriggerGainMenus = [
  { name: '$', value: 2 },
  { name: '%', value: 1 },
] as const;
