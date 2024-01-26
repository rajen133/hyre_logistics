import { PreferenceInterface } from "./preference.interface";

export interface Role {
  id: string;
  role: string;
  slug: string;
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

export interface UserInterface {
  email: string;
  id: string;
  image: string;
  is_admin: number;
  name: string;
  permissions: any[]; // Change 'any[]' to the appropriate type if you have more information about this property.
  role: Role;
  role_id: string;
  status: number;
  tenant: Partial<Tenant>;
  tenant_id: string;
  preference?: PreferenceInterface;
}
