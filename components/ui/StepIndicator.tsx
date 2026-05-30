"use client";

interface Step {
  key: string;
  label: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number; // 0-indexed
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="relative flex items-start justify-between w-full">
      {/* Background track */}
      <div className="absolute top-[18px] left-[18px] right-[18px] h-0.5 bg-gray-200 z-0" />

      {/* Active track */}
      <div
        className="absolute top-[18px] left-[18px] h-0.5 bg-orange-500 z-0 transition-all duration-500 origin-left"
        style={{
          width:
            currentStep === 0
              ? "0%"
              : `calc((100% - 36px) * ${currentStep / (steps.length - 1)})`,
        }}
      />

      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isPending = index > currentStep;

        return (
          <div key={step.key} className="relative z-10 flex flex-col items-center gap-2">
            {/* Circle */}
            <div
              className={[
                "w-9 h-9 min-w-9 min-h-9 shrink-0 aspect-square rounded-full flex items-center justify-center border-2 transition-all duration-300 text-sm font-bold",
                isCompleted
                  ? "bg-orange-500 border-orange-500 text-white shadow-md shadow-orange-200"
                  : isActive
                  ? "bg-white border-orange-500 text-orange-500 shadow-md shadow-orange-100"
                  : "bg-white border-gray-300 text-gray-400",
              ].join(" ")}
            >
              {isCompleted ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <span>{index + 1}</span>
              )}
            </div>

            {/* Label */}
            <span
              className={[
                "text-xs font-semibold whitespace-nowrap",
                isActive ? "text-orange-500" : isCompleted ? "text-gray-700" : "text-gray-400",
              ].join(" ")}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
