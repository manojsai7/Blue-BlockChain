import { createConfig, http } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { polygonMumbai } from 'wagmi/chains';

export const wagmiConfig = createConfig({
  chains: [polygonMumbai],
  transports: {
    [polygonMumbai.id]: http(process.env.NEXT_PUBLIC_MUMBAI_RPC_URL || 'https://polygon-mumbai-bor.publicnode.com'),
  },
  connectors: [injected()],
});
