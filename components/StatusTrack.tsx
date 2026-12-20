export function StatusTrack({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="status-track">
      {steps.map((step, index) => (
        <li key={step} className={index <= current ? "done" : ""} aria-current={index === current ? "step" : undefined}>
          {step}
        </li>
      ))}
    </ol>
  );
}
