export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] opacity-[0.35] dark:opacity-[0.2]"
      style={{
        backgroundImage:
          "radial-gradient(rgba(11, 77, 162, 0.04) 1px, transparent 0)",
        backgroundSize: "24px 24px",
      }}
    />
  );
}
