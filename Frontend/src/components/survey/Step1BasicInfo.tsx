import { useSurveyStore } from "@/store/surveyStore";
import FormField, { RadioOption } from "./FormField";
import { GENDER_OPTIONS, AYUSHMAN_OPTIONS } from "@/utils/constants";
import { validateStep1, ValidationErrors } from "@/utils/validation";
import { useState } from "react";
import { ChevronRight } from "lucide-react";

export default function Step1BasicInfo() {
  const { data, updateData, nextStep } = useSurveyStore();
  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleNext = () => {
    const errs = validateStep1(data);
    setErrors(errs);
    if (Object.keys(errs).length === 0) nextStep();
  };

  return (
    <div className="survey-card space-y-5">
      <div className="mb-2">
        <h2 className="text-lg font-semibold text-foreground">Household Basic Information</h2>
        <p className="text-sm text-muted-foreground">Enter the representative's details</p>
      </div>

      <FormField label="Representative Full Name" required error={errors.representativeName}>
        <input
          className={`form-input ${errors.representativeName ? "form-input-error" : ""}`}
          placeholder="Enter full name"
          value={data.representativeName}
          onChange={(e) => updateData({ representativeName: e.target.value })}
          maxLength={200}
        />
      </FormField>

      <FormField label="Mobile Number" required error={errors.mobileNumber}>
        <input
          className={`form-input ${errors.mobileNumber ? "form-input-error" : ""}`}
          placeholder="10-digit mobile number"
          value={data.mobileNumber}
          onChange={(e) => updateData({ mobileNumber: e.target.value.replace(/\D/g, "").slice(0, 10) })}
          inputMode="numeric"
        />
      </FormField>

      <div className="grid grid-cols-2 gap-4">
        <FormField label="Age" required error={errors.representativeAge}>
          <input
            className={`form-input ${errors.representativeAge ? "form-input-error" : ""}`}
            type="number"
            placeholder="18-120"
            value={data.representativeAge}
            onChange={(e) => updateData({ representativeAge: e.target.value ? Number(e.target.value) : "" })}
            min={18}
            max={120}
          />
        </FormField>

        <FormField label="Gender" required error={errors.representativeGender}>
          <div className="space-y-2 pt-1">
            {GENDER_OPTIONS.map((g) => (
              <RadioOption
                key={g}
                name="gender"
                value={g}
                label={g}
                checked={data.representativeGender === g}
                onChange={(v) => updateData({ representativeGender: v })}
              />
            ))}
          </div>
        </FormField>
      </div>

      <FormField label="Total Family Members" required error={errors.totalFamilyMembers}>
        <input
          className={`form-input ${errors.totalFamilyMembers ? "form-input-error" : ""}`}
          type="number"
          placeholder="1-50"
          value={data.totalFamilyMembers}
          onChange={(e) => updateData({ totalFamilyMembers: e.target.value ? Number(e.target.value) : "" })}
          min={1}
          max={50}
        />
      </FormField>

      <FormField label="Ayushman Card Status" required error={errors.ayushmanCardStatus}>
        <div className="space-y-2 pt-1">
          {AYUSHMAN_OPTIONS.map((opt) => (
            <RadioOption
              key={opt}
              name="ayushman"
              value={opt}
              label={opt}
              checked={data.ayushmanCardStatus === opt}
              onChange={(v) => updateData({ ayushmanCardStatus: v })}
            />
          ))}
        </div>
      </FormField>

      {data.ayushmanCardStatus === "Some Members Have" && (
        <FormField label="How many members have Ayushman card?" required error={errors.ayushmanMembersCount}>
          <input
            className={`form-input ${errors.ayushmanMembersCount ? "form-input-error" : ""}`}
            type="number"
            placeholder="Number of members"
            value={data.ayushmanMembersCount}
            onChange={(e) => updateData({ ayushmanMembersCount: e.target.value ? Number(e.target.value) : "" })}
            min={1}
            max={typeof data.totalFamilyMembers === "number" ? data.totalFamilyMembers : 50}
          />
        </FormField>
      )}

      <button
        onClick={handleNext}
        className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-lg py-3 font-medium text-sm hover:opacity-90 transition-opacity"
      >
        Next: Healthcare
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
