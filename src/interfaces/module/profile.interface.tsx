import {
  BusinessPermissionEnum,
  PermissionEnum,
  PreferenceInterface,
} from "interfaces";

export interface Role {
  id: string;
  role: string;
  slug: "admin" | "staff" | "student";
}

export interface Tenant {
  id: string;
  number: string;
  name: string;
  logo: string;
  email: string;
  contact_number: string;
  address?: string;
  // Add more properties as needed
}
export interface UserTeachingDetailsInterface {
  id: string;
  sections: {
    id: string;
    subjects: string[];
  }[];
}
export interface UserInterface {
  email: string;
  id: string;
  image: string;
  is_admin: number;
  name: string;
  permissions: PermissionEnum[];
  business_permission: BusinessPermissionEnum[];
  role: Role;
  type: "admin" | "teacher" | "other_staff" | "student";
  change_password?: "force" | "recommended";
  role_id: string;
  status: number;
  tenant: Partial<Tenant>;
  tenant_id: string;
  preference?: PreferenceInterface;
  teaching_details: UserTeachingDetailsInterface[];
}
