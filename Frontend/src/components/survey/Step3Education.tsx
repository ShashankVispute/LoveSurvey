import { useSurveyStore, EducationMember } from "@/store/surveyStore";
import FormField, { RadioOption, CheckboxOption } from "./FormField";
import { GENDER_OPTIONS, EDUCATION_LEVELS, EDUCATION_ISSUES } from "@/utils/constants";
import { validateEducationMember, hasErrors, ValidationErrors } from "@/utils/validation";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { useSwipeCards } from "@/hooks/useSwipeCards";
import SwipeMemberContainer from "./SwipeMemberContainer";

export default function Step3Education() {
  const { data, updateData, addEducationMember, removeEducationMember, updateEducationMember, nextStep, prevStep } = useSurveyStore();
  const [errors, setErrors] = useState<Record<string, ValidationErrors>>({});

  const swipe = useSwipeCards({
    totalCards: data.educationMembers.length,
    onAddCard: addEducationMember,
  });

  const handleNext = () => {
    if (data.hasEducationIssues === "No" || !data.hasEducationIssues) {
      if (!data.hasEducationIssues) return;
      nextStep();
      return;
    }
    const newErrors: Record<string, ValidationErrors> = {};
    data.educationMembers.forEach((m) => {
      const e = validateEducationMember(m);
      if (hasErrors(e)) newErrors[m.id] = e;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0 && data.educationMembers.length > 0) nextStep();
  };

  const handleGateChange = (val: string) => {
    updateData({ hasEducationIssues: val });
    if (val === "Yes" && data.educationMembers.length === 0) addEducationMember();
  };

  const activeMember = data.educationMembers[swipe.activeIndex];

  return (
    <div className="survey-card space-y-5">
      <div className="mb-2">
        <h2 className="text-lg font-semibold text-foreground">Education</h2>
        <p className="text-sm text-muted-foreground">Educational issues in the household</p>
      </div>

      <FormField label="Does anyone have problems in education?" required>
        <div className="flex gap-6 pt-1">
          {["Yes", "No"].map((v) => (
            <RadioOption key={v} name="eduGate" value={v} label={v} checked={data.hasEducationIssues === v} onChange={handleGateChange} />
          ))}
        </div>
      </FormField>

      {data.hasEducationIssues === "Yes" && (
        <div className="space-y-4">
          <SwipeMemberContainer
            activeIndex={swipe.activeIndex}
            total={data.educationMembers.length}
            onTouchStart={swipe.onTouchStart}
            onTouchMove={swipe.onTouchMove}
            onTouchEnd={swipe.onTouchEnd}
            setActiveIndex={swipe.setActiveIndex}
          >
            {activeMember && (
              <EduMemberCard
                key={activeMember.id}
                member={activeMember}
                index={swipe.activeIndex}
                representativeName={data.representativeName}
                errors={errors[activeMember.id] || {}}
                onUpdate={(u) => updateEducationMember(activeMember.id, u)}
                onRemove={() => removeEducationMember(activeMember.id)}
                canRemove={data.educationMembers.length > 1}
              />
            )}
          </SwipeMemberContainer>
          <button
            onClick={() => { addEducationMember(); swipe.setActiveIndex(data.educationMembers.length); }}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-primary/30 text-primary rounded-lg py-2.5 text-sm font-medium hover:border-primary/60 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Another Person
          </button>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button onClick={prevStep} className="flex-1 flex items-center justify-center gap-1 border border-border rounded-lg py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button onClick={handleNext} className="flex-1 flex items-center justify-center gap-1 bg-primary text-primary-foreground rounded-lg py-3 text-sm font-medium hover:opacity-90 transition-opacity">
          Next: Employment <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function EduMemberCard({
  member, index, representativeName, errors, onUpdate, onRemove, canRemove,
}: {
  member: EducationMember; index: number; representativeName: string; errors: ValidationErrors;
  onUpdate: (u: Partial<EducationMember>) => void; onRemove: () => void; canRemove: boolean;
}) {
  const personOptions = [representativeName || "Representative", "Other"];

  const handlePersonSelect = (val: string) => {
    if (val === "Other") onUpdate({ childName: "", isOther: true });
    else onUpdate({ childName: val, isOther: false });
  };

  const toggleIssue = (issue: string, checked: boolean) => {
    const current = member.educationalIssues || [];
    onUpdate({ educationalIssues: checked ? [...current, issue] : current.filter((i) => i !== issue) });
  };

  return (
    <div className="member-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">Person {index + 1}</span>
        {canRemove && (
          <button onClick={onRemove} className="text-muted-foreground hover:text-destructive transition-colors p-1">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <FormField label="Select Person" required error={errors.childName}>
        <select className="form-input" value={member.isOther ? "Other" : member.childName} onChange={(e) => handlePersonSelect(e.target.value)}>
          <option value="">Select...</option>
          {personOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </FormField>

      {member.isOther && (
        <>
          <FormField label="Name" required error={errors.childName}>
            <input className="form-input" value={member.childName} onChange={(e) => onUpdate({ childName: e.target.value })} />
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Age" required error={errors.age}>
              <input className="form-input" type="number" value={member.age} onChange={(e) => onUpdate({ age: e.target.value ? Number(e.target.value) : "" })} />
            </FormField>
            <FormField label="Gender" required error={errors.gender}>
              <div className="space-y-1.5 pt-1">
                {GENDER_OPTIONS.map((g) => (
                  <RadioOption key={g} name={`egender-${member.id}`} value={g} label={g} checked={member.gender === g} onChange={(v) => onUpdate({ gender: v })} />
                ))}
              </div>
            </FormField>
          </div>
        </>
      )}

      <FormField label="Current Education Level" required error={errors.educationLevel}>
        <select className="form-input" value={member.educationLevel} onChange={(e) => onUpdate({ educationLevel: e.target.value })}>
          <option value="">Select...</option>
          {EDUCATION_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </FormField>

      <FormField label="Has educational issues?" required>
        <div className="flex gap-6 pt-1">
          {["Yes", "No"].map((v) => (
            <RadioOption key={v} name={`eduIssue-${member.id}`} value={v} label={v} checked={member.hasEducationalIssues === v} onChange={(val) => onUpdate({ hasEducationalIssues: val })} />
          ))}
        </div>
      </FormField>

      {member.hasEducationalIssues === "Yes" && (
        <FormField label="Educational Issues" required error={errors.educationalIssues}>
          <div className="space-y-2 pt-1">
            {EDUCATION_ISSUES.map((issue) => (
              <CheckboxOption key={issue} label={issue} checked={member.educationalIssues?.includes(issue) || false} onChange={(c) => toggleIssue(issue, c)} />
            ))}
          </div>
        </FormField>
      )}

      {member.educationalIssues?.includes("Other") && (
        <FormField label="Other Issue" required error={errors.otherEducationalIssue}>
          <input className="form-input" value={member.otherEducationalIssue} onChange={(e) => onUpdate({ otherEducationalIssue: e.target.value })} />
        </FormField>
      )}
    </div>
  );
}
