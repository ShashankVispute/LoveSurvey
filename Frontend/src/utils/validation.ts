export type ValidationErrors = Record<string, string>;

export function validateStep1(data: any): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!data.representativeName?.trim()) errors.representativeName = "Name is required";
  if (!data.mobileNumber?.trim()) errors.mobileNumber = "Mobile number is required";
  else if (!/^\d{10}$/.test(data.mobileNumber)) errors.mobileNumber = "Must be 10 digits";
  if (!data.representativeAge) errors.representativeAge = "Age is required";
  else if (data.representativeAge < 18 || data.representativeAge > 120) errors.representativeAge = "Age must be 18-120";
  if (!data.representativeGender) errors.representativeGender = "Gender is required";
  if (!data.totalFamilyMembers) errors.totalFamilyMembers = "Required";
  else if (data.totalFamilyMembers < 1 || data.totalFamilyMembers > 50) errors.totalFamilyMembers = "Must be 1-50";
  if (!data.ayushmanCardStatus) errors.ayushmanCardStatus = "Required";
  if (data.ayushmanCardStatus === "Some Members Have" && !data.ayushmanMembersCount) {
    errors.ayushmanMembersCount = "Required";
  }
  return errors;
}

export function validateHealthMember(member: any): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!member.patientName?.trim()) errors.patientName = "Name is required";
  if (member.isOther) {
    if (!member.age) errors.age = "Age is required";
    if (!member.gender) errors.gender = "Gender is required";
  }
  if (!member.healthIssueType) errors.healthIssueType = "Required";
  if (member.healthIssueType === "Other" && !member.otherHealthIssue?.trim()) {
    errors.otherHealthIssue = "Please specify";
  }
  if (member.hasAdditionalMorbidity === "Yes" && !member.additionalMorbidityDetails?.trim()) {
    errors.additionalMorbidityDetails = "Please specify";
  }
  return errors;
}

export function validateEducationMember(member: any): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!member.childName?.trim()) errors.childName = "Name is required";
  if (member.isOther) {
    if (!member.age) errors.age = "Age is required";
    if (!member.gender) errors.gender = "Gender is required";
  }
  if (!member.educationLevel) errors.educationLevel = "Required";
  if (member.hasEducationalIssues === "Yes" && (!member.educationalIssues || member.educationalIssues.length === 0)) {
    errors.educationalIssues = "Select at least one";
  }
  if (member.educationalIssues?.includes("Other") && !member.otherEducationalIssue?.trim()) {
    errors.otherEducationalIssue = "Please specify";
  }
  return errors;
}

export function validateEmploymentMember(member: any): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!member.personName?.trim()) errors.personName = "Name is required";
  if (member.isOther) {
    if (!member.age) errors.age = "Age is required";
    if (!member.gender) errors.gender = "Gender is required";
  }
  if (!member.highestEducation) errors.highestEducation = "Required";
  if (!member.skills || member.skills.length === 0) errors.skills = "Select at least one";
  if (member.skills?.includes("Other") && !member.otherSkills?.trim()) {
    errors.otherSkills = "Please specify";
  }
  if (!member.unemploymentReason) errors.unemploymentReason = "Required";
  if (member.unemploymentReason === "Other" && !member.otherUnemploymentReason?.trim()) {
    errors.otherUnemploymentReason = "Please specify";
  }
  return errors;
}

export function hasErrors(errors: ValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}
