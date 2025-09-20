import { useAccount, useConnect } from 'wagmi';

export default function Market() {
  const { connectors, connect } = useConnect();
  const { address, isConnected } = useAccount();

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-semibold">Marketplace</h1>
      {!isConnected ? (
        <div className="mt-4 space-x-2">
          {connectors.map((c) => (
            <button key={c.id} className="px-3 py-2 bg-black text-white" onClick={() => connect({ connector: c })}>
              Connect {c.name}
            </button>
          ))}
        </div>
      ) : (
        <p className="mt-2 text-gray-600">Connected: {address}</p>
      )}
      <div className="mt-6">
        <p className="text-gray-700">Listings will appear here after backend integration.</p>
      </div>
    </main>
  );
}
