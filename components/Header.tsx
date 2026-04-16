export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-700 to-blue-600 text-white px-6 py-5 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-4xl font-bold tracking-tight">
            <span className="text-yellow-300">🚌</span>
            <span className="ml-3 text-2xl">FreshBus</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="border-2 border-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-blue-700 transition-colors duration-150">
            T&C
          </button>
          <button className="text-3xl hover:text-blue-100 transition-colors duration-150">
            📞
          </button>
        </div>
      </div>
    </header>
  );
}
