import { useSurveyStore, EmploymentMember } from "@/store/surveyStore";
import FormField, { RadioOption, CheckboxOption } from "./FormField";
import { GENDER_OPTIONS, EMPLOYMENT_EDUCATION_LEVELS, SKILLS_OPTIONS, UNEMPLOYMENT_REASONS } from "@/utils/constants";
import { validateEmploymentMember, hasErrors, ValidationErrors } from "@/utils/validation";
import { useState } from "react";
import { ChevronLeft, Plus, Trash2, Send } from "lucide-react";
import { toast } from "sonner";
import { useSwipeCards } from "@/hooks/useSwipeCards";
import SwipeMemberContainer from "./SwipeMemberContainer";

export default function Step4Employment() {
  const { data, addEmploymentMember, removeEmploymentMember, updateEmploymentMember, prevStep, setSubmitted } = useSurveyStore();
  const [errors, setErrors] = useState<Record<string, ValidationErrors>>({});
  const [submitting, setSubmitting] = useState(false);

  const swipe = useSwipeCards({
    totalCards: data.employmentMembers.length,
    onAddCard: addEmploymentMember,
  });

  const handleSubmit = async () => {
    const newErrors: Record<string, ValidationErrors> = {};
    data.employmentMembers.forEach((m) => {
      const e = validateEmploymentMember(m);
      if (hasErrors(e)) newErrors[m.id] = e;
    });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setSubmitted(true);
    toast.success("Survey submitted successfully!");
  };

  const activeMember = data.employmentMembers[swipe.activeIndex];

  return (
    <div className="survey-card space-y-5">
      <div className="mb-2">
        <h2 className="text-lg font-semibold text-foreground">Employment</h2>
        <p className="text-sm text-muted-foreground">Unemployment details in the household</p>
      </div>

      <div className="space-y-4">
        {data.employmentMembers.length > 0 ? (
          <SwipeMemberContainer
            activeIndex={swipe.activeIndex}
            total={data.employmentMembers.length}
            onTouchStart={swipe.onTouchStart}
            onTouchMove={swipe.onTouchMove}
            onTouchEnd={swipe.onTouchEnd}
            setActiveIndex={swipe.setActiveIndex}
          >
            {activeMember && (
              <EmpMemberCard
                key={activeMember.id}
                member={activeMember}
                index={swipe.activeIndex}
                representativeName={data.representativeName}
                errors={errors[activeMember.id] || {}}
                onUpdate={(u) => updateEmploymentMember(activeMember.id, u)}
                onRemove={() => removeEmploymentMember(activeMember.id)}
                canRemove={data.employmentMembers.length > 0}
              />
            )}
          </SwipeMemberContainer>
        ) : null}
        <button
          onClick={() => { addEmploymentMember(); swipe.setActiveIndex(data.employmentMembers.length); }}
          className="w-full flex items-center justify-center gap-2 border-2 border-dashed border-primary/30 text-primary rounded-lg py-2.5 text-sm font-medium hover:border-primary/60 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Unemployed Member
        </button>
      </div>

      <div className="flex gap-3 pt-2">
        <button onClick={prevStep} className="flex-1 flex items-center justify-center gap-1 border border-border rounded-lg py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="flex-1 flex items-center justify-center gap-2 bg-success text-success-foreground rounded-lg py-3 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {submitting ? (
            <div className="w-4 h-4 border-2 border-success-foreground/30 border-t-success-foreground rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          {submitting ? "Submitting..." : "Submit Survey"}
        </button>
      </div>
    </div>
  );
}

function EmpMemberCard({
  member, index, representativeName, errors, onUpdate, onRemove, canRemove,
}: {
  member: EmploymentMember; index: number; representativeName: string; errors: ValidationErrors;
  onUpdate: (u: Partial<EmploymentMember>) => void; onRemove: () => void; canRemove: boolean;
}) {
  const personOptions = [representativeName || "Representative", "Other"];

  const handlePersonSelect = (val: string) => {
    if (val === "Other") onUpdate({ personName: "", isOther: true });
    else onUpdate({ personName: val, isOther: false });
  };

  const toggleSkill = (skill: string, checked: boolean) => {
    const current = member.skills || [];
    onUpdate({ skills: checked ? [...current, skill] : current.filter((s) => s !== skill) });
  };

  return (
    <div className="member-card">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-foreground">Member {index + 1}</span>
        {canRemove && (
          <button onClick={onRemove} className="text-muted-foreground hover:text-destructive transition-colors p-1">
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <FormField label="Select Person" required error={errors.personName}>
        <select className="form-input" value={member.isOther ? "Other" : member.personName} onChange={(e) => handlePersonSelect(e.target.value)}>
          <option value="">Select...</option>
          {personOptions.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </FormField>

      {member.isOther && (
        <>
          <FormField label="Name" required error={errors.personName}>
            <input className="form-input" value={member.personName} onChange={(e) => onUpdate({ personName: e.target.value })} />
          </FormField>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Age" required error={errors.age}>
              <input className="form-input" type="number" min={15} max={100} value={member.age} onChange={(e) => onUpdate({ age: e.target.value ? Number(e.target.value) : "" })} />
            </FormField>
            <FormField label="Gender" required error={errors.gender}>
              <div className="space-y-1.5 pt-1">
                {GENDER_OPTIONS.map((g) => (
                  <RadioOption key={g} name={`empgender-${member.id}`} value={g} label={g} checked={member.gender === g} onChange={(v) => onUpdate({ gender: v })} />
                ))}
              </div>
            </FormField>
          </div>
        </>
      )}

      <FormField label="Highest Education Level" required error={errors.highestEducation}>
        <select className="form-input" value={member.highestEducation} onChange={(e) => onUpdate({ highestEducation: e.target.value })}>
          <option value="">Select...</option>
          {EMPLOYMENT_EDUCATION_LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
      </FormField>

      <FormField label="Skills Known" required error={errors.skills}>
        <div className="space-y-2 pt-1">
          {SKILLS_OPTIONS.map((skill) => (
            <CheckboxOption key={skill} label={skill} checked={member.skills?.includes(skill) || false} onChange={(c) => toggleSkill(skill, c)} />
          ))}
        </div>
      </FormField>

      {member.skills?.includes("Other") && (
        <FormField label="Other Skills" required error={errors.otherSkills}>
          <input className="form-input" value={member.otherSkills} onChange={(e) => onUpdate({ otherSkills: e.target.value })} />
        </FormField>
      )}

      <FormField label="Main Reason for Unemployment" required error={errors.unemploymentReason}>
        <select className="form-input" value={member.unemploymentReason} onChange={(e) => onUpdate({ unemploymentReason: e.target.value })}>
          <option value="">Select...</option>
          {UNEMPLOYMENT_REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </FormField>

      {member.unemploymentReason === "Other" && (
        <FormField label="Other Reason" required error={errors.otherUnemploymentReason}>
          <input className="form-input" value={member.otherUnemploymentReason} onChange={(e) => onUpdate({ otherUnemploymentReason: e.target.value })} />
        </FormField>
      )}
    </div>
  );
}
