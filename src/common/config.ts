import { createConfig, http } from 'wagmi';
import { baseSepolia, mainnet } from 'wagmi/chains';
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
  chains: [mainnet, baseSepolia],
  transports: {
    [mainnet.id]: http(),
    [baseSepolia.id]: http(),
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

// 账户类型 1-资金账户；2-合约交易账户；3-理财账户；4-现货交易账户；
export const USER_ACCOUNT_TYPE = 2;

// 帐户币种 USD1 资产
export const COIN = 'USD1';

export const COIN_DECIMAL = 2;
