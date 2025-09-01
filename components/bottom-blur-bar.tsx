export function BottomBlurBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none">
      <div
        className="absolute bottom-0 h-8 w-full"
        style={{
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          mask: "linear-gradient(to top, black 0%, transparent 100%)",
          WebkitMask: "linear-gradient(to top, black 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 h-16 w-full"
        style={{
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          mask: "linear-gradient(to top, black 0%, transparent 100%)",
          WebkitMask: "linear-gradient(to top, black 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 h-24 w-full"
        style={{
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          mask: "linear-gradient(to top, black 0%, transparent 100%)",
          WebkitMask: "linear-gradient(to top, black 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 h-32 w-full"
        style={{
          backdropFilter: "blur(4px)",
          WebkitBackdropFilter: "blur(4px)",
          mask: "linear-gradient(to top, black 0%, transparent 100%)",
          WebkitMask: "linear-gradient(to top, black 0%, transparent 100%)",
        }}
      />
      <div
        className="absolute bottom-0 h-40 w-full"
        style={{
          backdropFilter: "blur(2px)",
          WebkitBackdropFilter: "blur(2px)",
          mask: "linear-gradient(to top, black 0%, transparent 100%)",
          WebkitMask: "linear-gradient(to top, black 0%, transparent 100%)",
        }}
      />
    </div>
  )
}
