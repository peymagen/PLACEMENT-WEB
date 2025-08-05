declare module "*.svg" {
  import * as React from "react";
  export const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  const src: string;
  export default src;
}

declare module "*.module.css" {
  const classes: { [key: string]: string };
  export default classes;
}

interface Base {
  id?: number;
  status: number;
  created_at?: string;
  updated_at?: string;
}

interface IUser extends Base {
  username: string;
  email: string;
  role: "ADMIN" | "STUDENT" | "COMPANY";
  password: string;
}

interface IModulePermissions {
  view: boolean;
  "detail-view": boolean;
  "add-edit": boolean;
  delete: boolean;
}

interface ILoginFormInputs {
  email: string;
  password: string;
}

interface IRegisterStudentFormInputs {
  name: string;
  rollNo: string;
  email: string;
  dob: string;
}

interface IStudentDetail extends Base {
  name: string;
  rollNo: string;
  email?: string;
  image?: string | File | null;
  phone: number;
  objective: string;
  admissionYear: string;
  passingYear: string;
  semester: string;
  degree: string;
  branch: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  userId: number;
}

interface IAddress extends Base {
  line1: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  type: "PERMANENT" | "CURRENT";
  userId: number;
}

interface IParent extends Base {
  name: string;
  phone: string;
  occupation: string;
  relation: string;
  userId: number;
}

interface IPersonalDetailsFormData {
  name: string;
  rollNo: string;
  email: string;
  phone: string;
  objective: string;
  admissionYear: number;
  passingYear: number;
  semester: number;
  degree: string;
  branch: string;
  dob: string;
  gender: GenderKey;
  bloodGroup: string;
  fatherName: string;
  sameAsPermanent?: boolean;
  fatherOccupation?: string;
  fatherPhone: string;
  motherName: string;
  motherOccupation?: string;
  motherPhone?: string | null;
  permanentAddress: Partial<IAddress>;
  correspondenceAddress?: Partial<IAddress>;
}

interface IAcademic extends Base {
  class: ClassKey;
  specialization: string;
  institute: string;
  board: string;
  yoj: number;
  yop: number;
  percentage: number;
  certificate?: File | string | null;
  userId: number;
}

interface IGap extends Base {
  afterQualification: ClassKey;
  startYear: number;
  endYear: number;
  reason: string;
  userId?: number;
}

interface IFileUploadData {
  id?: number;
  userId?: number;
  title: string;
  url?: string | null; // Make url accept null
  file?: File | string; // Accept both File and string
}

interface ICoCurricular extends Base {
  type: string;
  title: string;
  role: string;
  startDate: string;
  endDate: string;
  skill: string;
  description: string;
  userId?: number;
}

interface IExtraCurricular extends Base {
  description: string;
}

interface ISkill extends Base {
  type: string;
  name: string;
}

interface IPositions extends Base {
  name: string;
  position: string;
  startDate: string;
  endDate: string;
  skill: string;
  description: string;
  userId?: number;
}

interface ILinks extends Base {
  title: string;
  url: string;
  userId?: number;
}

interface ICompanyDetailsFormData extends Base {
  name: string;
  logo: string | null;
  url: string | null;
  type: string | null;
  description: string | null;
  estd: string | null;
  size: string | null;
  address: Partial<IAddress>;
}

interface IHrDetailsFormData {
  name: string;
  position: string;
  phone: string;
  email?: string;
}

interface IEvent extends Base {
  title: string;
  description: string;
  eventDate: string;
  location: string;
  image: string | File;
  userId?: number;
}

interface INews extends Base {
  title: string;
  content: string;
  image: string | File;
  userId?: number;
}

interface ISalaryDetail {
  program: string;
  ctc: string;
  basic: string;
  joiningBonus: string;
  allowance: string;
  other: string;
  jobId: number;
}
interface ISelectionProcess {
  step: number;
  title: string;
  jobId: number;
}

interface IEligibleCourse {
  degree: string;
  branch: string;
  jobId: number;
}

interface IEligibleByMarks {
  name: string;
  marks: number;
  jobId?: number;
}

interface IJob {
  id?: number;
  title: string;
  description: string;
  type: string;
  designation: string;
  startDate: string;
  endDate: string;
  location: string;
  tentative: number;
  userId: number;
  medialRequirement: string;
}

interface IResponse {
  total?: number;
  data?: {
    accessToken: string;
    refreshToken: string;
    user?: object;
  };
  message: string;
  success: boolean;
}

interface DepartmentStat {
  branch: string;
  total: number;
}

interface DashboardData {
  stats: {
    totalStudents: number;
    placedStudents: number;
    totalCompanies: number;
    totalJobs: number;
  };
  status: {
    placed: number;
    notPlaced: number;
    inProgress: number;
  };
  department: DepartmentStat[];
  monthly: {
    month: string;
    total: number;
  }[];
}

interface IDialogProps<T = unknown> {
  isOpen: boolean;
  onClose: () => void;
  defaultValues: Partial<T>;
  mode?: "ADD" | "EDIT" | "DELETE" | "SETTING";
  onSubmitHandler: (data: Partial<T>) => void;
}

interface AdminFormData {
  id?: number;
  name: string;
  position: string;
  email: string;
  phone: string;
}

interface IDeleteDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
}
