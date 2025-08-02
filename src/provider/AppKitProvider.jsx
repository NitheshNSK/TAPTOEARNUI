import { createAppKit } from "@reown/appkit/react";
import { FC, ReactNode } from "react";

import { WagmiProvider } from "wagmi";
import { bscTestnet } from "@reown/appkit/networks";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";

// 0. Setup queryClient
const queryClient = new QueryClient();

// 1. Get projectId from https://cloud.reown.com
const projectId = import.meta.env.VITE_API_WALLET_CONNECT_PROJECTID;

// 2. Create a metadata object - optional
const metadata = {
  name: "Drishti GAME",
  description:
    "Drishti GAME is a play-to-earn game where you can earn $Drishti tokens by playing and referring friends.",
  url: "",
  icons: [""],
};

// 3. Set the networks
export const networks = [bscTestnet];

// 4. Create Wagmi Adapter
const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId,
  ssr: true,
});

// 5. Create modal
createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  metadata,
  features: {
    email: false,
    socials: false,
    analytics: true, // Optional - defaults to your Cloud configuration
  },
  themeMode: "dark",
});

export function AppKitProvider({ children }) {
  return (
    <WagmiProvider config={wagmiAdapter.wagmiConfig}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}
