export default function Loading() {
  return (
    <main className="min-h-screen p-8">
      <div
        className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-6
      "
      >
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="
            h-56
            rounded-3xl
            bg-white/5
            animate-pulse
          "
          />
        ))}
      </div>
    </main>
  );
}