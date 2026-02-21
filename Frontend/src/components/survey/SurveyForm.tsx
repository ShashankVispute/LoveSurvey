import { useSurveyStore } from "@/store/surveyStore";
import { useNavigate } from "react-router-dom";
import ProgressBar from "./ProgressBar";
import StepContainer from "./StepContainer";
import Step1BasicInfo from "./Step1BasicInfo";
import Step2Healthcare from "./Step2Healthcare";
import Step3Education from "./Step3Education";
import Step4Employment from "./Step4Employment";
import { CheckCircle2, RotateCcw, ArrowLeft } from "lucide-react";

const steps = [Step1BasicInfo, Step2Healthcare, Step3Education, Step4Employment];

export default function SurveyForm() {
  const { currentStep, submitted, resetSurvey } = useSurveyStore();
  const navigate = useNavigate();

  if (submitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="survey-card text-center max-w-md w-full space-y-4">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-xl font-semibold text-foreground">Survey Submitted!</h2>
          <p className="text-sm text-muted-foreground">
            Thank you for completing the household survey. Your responses have been recorded.
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => { resetSurvey(); navigate("/dashboard"); }}
              className="inline-flex items-center gap-2 border border-border rounded-lg px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Dashboard
            </button>
            <button
              onClick={resetSurvey}
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground rounded-lg px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <RotateCcw className="w-4 h-4" /> New Survey
            </button>
          </div>
        </div>
      </div>
    );
  }

  const CurrentStepComponent = steps[currentStep];

  return (
    <div className="min-h-screen bg-background flex flex-col items-center px-4 py-8">
      <div className="w-full max-w-lg">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="p-2 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Household Survey</h1>
            <p className="text-sm text-muted-foreground">Complete all sections to submit</p>
          </div>
        </div>

        <ProgressBar currentStep={currentStep} />

        <StepContainer currentStep={currentStep}>
          <CurrentStepComponent />
        </StepContainer>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Your progress is saved automatically
        </p>
      </div>
    </div>
  );
}
