export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-semibold">Blue-Carbon Registry</h1>
      <p className="mt-2 text-gray-600">Prototype scaffold - web</p>
      <div className="mt-6 space-x-4">
        <a className="underline" href="/market">Marketplace</a>
        <a className="underline" href="/projects">Projects</a>
        <a className="underline" href="/admin">Admin</a>
      </div>
    </main>
  );
}
