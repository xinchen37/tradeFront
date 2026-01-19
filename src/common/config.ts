import { createConfig, http } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { coinbaseWallet, injected, metaMask, walletConnect } from 'wagmi/connectors';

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
