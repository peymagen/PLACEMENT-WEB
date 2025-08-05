// Gender constants and types
export const Gender = {
  M: "Male",
  F: "Female",
  O: "Other",
} as const;

export type GenderKey = keyof typeof Gender; // "M" | "F" | "O"
export type GenderValue = (typeof Gender)[GenderKey]; // "Male" | "Female" | "Other"

// ✅ Runtime constant
export const GenderOptions: GenderKey[] = Object.keys(Gender) as GenderKey[];

//Blood Group constants and types
export const BloodGroup = {
  A_POS: "A+",
  A_NEG: "A-",
  B_POS: "B+",
  B_NEG: "B-",
  AB_POS: "AB+",
  AB_NEG: "AB-",
  O_POS: "O+",
  O_NEG: "O-",
} as const;

export type BloodGroupKey = keyof typeof BloodGroup;
export type BloodGroupValue = (typeof BloodGroup)[BloodGroupKey];

// ✅ Runtime constant
export const BloodGroupOptions: BloodGroupKey[] = Object.keys(
  BloodGroup
) as BloodGroupKey[];

//Branch constants and types
export const Branch = {
  CSE: "Computer Science and Engineering",
  ECE: "Electronics and Communication Engineering",
  EE: "Electrical Engineering",
  ME: "Mechanical Engineering",
  CE: "Civil Engineering",
  IT: "Information Technology",
  CH: "Chemical Engineering",
  BT: "Biotechnology",
} as const;

export type BranchKey = keyof typeof Branch;
export type BranchValue = (typeof Branch)[BranchKey];

// ✅ Runtime constant
export const BranchOptions: BranchKey[] = Object.keys(Branch) as BranchKey[];

//Class constants and types
export const Class = {
  "10": "Class 10",
  "12": "Class 12",
  DIPLOMA: "Diploma",
  BACHELORS: "Bachelors",
  MASTERS: "Masters",
} as const;

export type ClassKey = keyof typeof Class;
export type ClassValue = (typeof Class)[ClassKey];

// ✅ Runtime constant
export const ClassOptions: ClassKey[] = Object.keys(Class) as ClassKey[];

//Job Type
export const JobType = {
  INTERN: "Internship",
  FTE: "Full Time Employement",
  "INTERN+FTE": "Internship + FTE",
} as const;

export type JobTypeKey = keyof typeof JobType;
export type JobTypeValue = (typeof JobType)[JobTypeKey];

// ✅ Runtime constant
export const JobTypeOptions: JobTypeKey[] = Object.keys(
  JobType
) as JobTypeKey[];

// Object to FormData conversion utility
export function objectToFormData(obj: Record<string, unknown>): FormData {
  const formData = new FormData();

  Object.entries(obj).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return; // Skip null or undefined values
    }
    if (Array.isArray(value)) {
      value.forEach((v, i) => {
        formData.append(`${key}[${i}]`, v);
      });
    } else if (value instanceof File) {
      formData.append(key, value);
    } else if (typeof value === "object" && value !== null) {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, value?.toString() ?? "");
    }
  });

  return formData;
}

export const skillTypes = ["Technical", "Interpersonal", "Language", "Other"];

export const activityTypes = [
  "Internship",
  "Project",
  "Seminar",
  "Workshop",
  "Publication",
  "Research",
];
export function capitalizeFirstLetter(str: string) {
  return str?.charAt(0).toUpperCase() + str?.slice(1).toLowerCase();
}
