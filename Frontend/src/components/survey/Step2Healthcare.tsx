import { useSurveyStore, HealthMember } from "@/store/surveyStore";
import FormField, { RadioOption } from "./FormField";
import { GENDER_OPTIONS, HEALTH_ISSUE_TYPES } from "@/utils/constants";
import { validateHealthMember, hasErrors, ValidationErrors } from "@/utils/validation";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react";
import { useSwipeCards } from "@/hooks/useSwipeCards";
import SwipeMemberContainer from "./SwipeMemberContainer";

export default function Step2Healthcare() {
  const { data, updateData, addHealthMember, removeHealthMember, updateHealthMember, nextStep, prevStep } = useSurveyStore();
  const [errors, setErrors] = useState<Record<string, ValidationErrors>>({});

  const swipe = useSwipeCards({
    totalCards: data.healthMembers.length,
    onAddCard: addHealthMember,
  });

  const handleNext = () => {
    if (data.hasHealthIssues === "No" || data.hasHealthIssues === "") {
      if (!data.hasHealthIssues) return;
      nextStep();
      return;
    }
    const newErrors: Record<string, ValidationErrors> = {};
    data.healthMembers.forEach((m) => {
      const e = validateHealthMember(m);
      if (hasErrors(e)) newErrors[m.id] = e;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0 && data.healthMembers.length > 0) nextStep();
  };

  const handleGateChange = (val: string) => {
    updateData({ hasHealthIssues: val });
    if (val === "Yes" && data.healthMembers.length === 0) {
      addHealthMember();
    }
  };

  const activeMember = data.healthMembers[swipe.activeIndex];

  return (
    <div className="survey-card space-y-5">
      <div className="mb-2">
        <h2 className="text-lg font-semibold text-foreground">Healthcare</h2>
        <p className="text-sm text-muted-foreground">Health issues in the household</p>
      </div>

      <FormField label="Is anyone facing health issues?" required>
        <div className="flex gap-6 pt-1">
          {["Yes", "No"].map((v) => (
            <RadioOption key={v} name="healthGate" value={v} label={v} checked={data.hasHealthIssues === v} onChange={handleGateChange} />
          ))}
        </div>
      </FormField>

      {data.hasHealthIssues === "Yes" && (
        <div className="space-y-4">
          <SwipeMemberContainer
            activeIndex={swipe.activeIndex}
            total={data.healthMembers.length}
            onTouchStart={swipe.onTouchStart}
            onTouchMove={swipe.onTouchMove}
            onTouchEnd={swipe.onTouchEnd}
            setActiveIndex={swipe.setActiveIndex}
          >
            {activeMember && (
              <MemberCard
                key={activeMember.id}
                member={activeMember}
                index={swipe.activeIndex}
                representativeName={data.representativeName}
                errors={errors[activeMember.id] || {}}
                onUpdate={(u) => updateHealthMember(activeMember.id, u)}
                onRemove={() => removeHealthMember(activeMember.id)}
                canRemove={data.healthMembers.length > 1}
              />
            )}
          </SwipeMemberContainer>
          <button
            onClick={() => { addHealthMember(); swipe.setActiveIndex(data.healthMembers.length); }}
            className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-primary/30 text-primary rounded-lg py-2.5 text-sm font-medium hover:border-primary/60 transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Another Member
          </button>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button onClick={prevStep} className="flex-1 flex items-center justify-center gap-1 border border-border rounded-lg py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button onClick={handleNext} className="flex-1 flex items-center justify-center gap-1 bg-primary text-primary-foreground rounded-lg py-3 text-sm font-medium hover:opacity-90 transition-opacity">
          Next: Education <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function MemberCard({
  member, index, representativeName, errors, onUpdate, onRemove, canRemove,
}: {
  member: HealthMember; index: number; representativeName: string; errors: ValidationErrors;
  onUpdate: (u: Partial<HealthMember>) => void; onRemove: () => void; canRemove: boolean;
}) {
  const personOptions = [representativeName || "Representative", "Other"];

  const handlePersonSelect = (val: string) => {
    if (val === "Other") {
      onUpdate({ patientName: "", isOther: true });
    } else {
      onUpdate({ patientName: val, isOther: false });
    }
  };

  return (
    <div className="member-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">Patient {index + 1}</span>
        {canRemove && (
          <button onClick={onRemove} className="text-muted-foreground hover:text-destructive transition-colors p-1">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <FormField label="Select Patient" required error={errors.patientName}>
        <select className="form-input" value={member.isOther ? "Other" : member.patientName} onChange={(e) => handlePersonSelect(e.target.value)}>
          <option value="">Select...</option>
          {personOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </FormField>

      {member.isOther && (
        <>
          <FormField label="Patient Name" required error={errors.patientName}>
            <input className="form-input" placeholder="Full name" value={member.patientName} onChange={(e) => onUpdate({ patientName: e.target.value })} />
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Age" required error={errors.age}>
              <input className="form-input" type="number" value={member.age} onChange={(e) => onUpdate({ age: e.target.value ? Number(e.target.value) : "" })} />
            </FormField>
            <FormField label="Gender" required error={errors.gender}>
              <div className="space-y-1.5 pt-1">
                {GENDER_OPTIONS.map((g) => (
                  <RadioOption key={g} name={`hgender-${member.id}`} value={g} label={g} checked={member.gender === g} onChange={(v) => onUpdate({ gender: v })} />
                ))}
              </div>
            </FormField>
          </div>
        </>
      )}

      <FormField label="Health Issue Type" required error={errors.healthIssueType}>
        <select className="form-input" value={member.healthIssueType} onChange={(e) => onUpdate({ healthIssueType: e.target.value })}>
          <option value="">Select...</option>
          {HEALTH_ISSUE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </FormField>

      {member.healthIssueType === "Other" && (
        <FormField label="Specify Health Issue" required error={errors.otherHealthIssue}>
          <input className="form-input" value={member.otherHealthIssue} onChange={(e) => onUpdate({ otherHealthIssue: e.target.value })} />
        </FormField>
      )}

      <FormField label="Additional Morbidity / Problems?" required error={errors.additionalMorbidityDetails}>
        <div className="flex gap-6 pt-1">
          {["Yes", "No"].map((v) => (
            <RadioOption key={v} name={`morbidity-${member.id}`} value={v} label={v} checked={member.hasAdditionalMorbidity === v} onChange={(val) => onUpdate({ hasAdditionalMorbidity: val })} />
          ))}
        </div>
      </FormField>

      {member.hasAdditionalMorbidity === "Yes" && (
        <FormField label="Details of Additional Morbidity" required error={errors.additionalMorbidityDetails}>
          <input className="form-input" value={member.additionalMorbidityDetails} onChange={(e) => onUpdate({ additionalMorbidityDetails: e.target.value })} />
        </FormField>
      )}
    </div>
  );
}
