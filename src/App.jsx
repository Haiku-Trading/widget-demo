import { HaikuWidget } from "@haiku-trade/widget";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  RainbowKitProvider,
  getDefaultConfig,
  ConnectButton,
} from "@rainbow-me/rainbowkit";
import {
  mainnet,
  arbitrum,
  base,
  bsc,
  optimism,
  polygon,
  avalanche,
  gnosis,
  scroll,
  berachain,
  sei,
  worldchain,
  katana,
} from "wagmi/chains";
import { Suspense } from "react";
import "./App.css";

// Create stable configurations outside component
const wagmiConfig = getDefaultConfig({
  appName: "Haiku Swap Widget Demo",
  projectId: "<YOUR_WAGMI_PROJECT_ID>", // Get from https://cloud.walletconnect.com
  chains: [
    arbitrum,
    base,
    bsc,
    mainnet,
    optimism,
    polygon,
    avalanche,
    gnosis,
    scroll,
    berachain,
    sei,
    worldchain,
    katana,
  ],
});

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes
    },
  },
});

function AppContent() {
  return (
    <>
      <h1 className="text-2xl font-bold">Haiku Widget Demo</h1>
      <div className="flex justify-center mb-4">
        <ConnectButton />
      </div>
      <div className="flex justify-center mb-4">
        <HaikuWidget
          widgetKey="<YOUR_HAIKU_WIDGET_KEY>"
          config={{
            theme: {
              mode: "light",
              light: { backgroundColor: "#f4f1eb", mutedBackground: "#ebe8db" },
            },
          }}
        />
      </div>
    </>
  );
}

function App() {
  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <Suspense fallback={<div>Loading...</div>}>
            <AppContent />
          </Suspense>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
