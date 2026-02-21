import { STEP_LABELS } from "@/utils/constants";
import { Check } from "lucide-react";
import { useSurveyStore } from "@/store/surveyStore";

interface ProgressBarProps {
  currentStep: number;
}

export default function ProgressBar({ currentStep }: ProgressBarProps) {
  const setStep = useSurveyStore((s) => s.setStep);

  return (
    <div className="w-full mb-8">
      <div className="flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-step-pending" />
        {/* Active line */}
        <div
          className="absolute top-4 left-0 h-0.5 bg-step-completed transition-all duration-500 ease-out"
          style={{ width: `${(currentStep / (STEP_LABELS.length - 1)) * 100}%` }}
        />
        {STEP_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(i)}
            className="relative z-10 flex flex-col items-center cursor-pointer group bg-transparent border-none p-0"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300 ${
                i < currentStep
                  ? "bg-success text-success-foreground"
                  : i === currentStep
                  ? "bg-primary text-primary-foreground ring-4 ring-primary/20"
                  : "bg-step-pending text-muted-foreground group-hover:ring-2 group-hover:ring-primary/20"
              }`}
            >
              {i < currentStep ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <span
              className={`mt-2 text-xs font-medium whitespace-nowrap transition-colors ${
                i <= currentStep ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
