import { Role } from './role.enum';
import { AdminType } from './admintype.enum';
export interface User {
  id: string;
  name: string;
  email: string;
  password: string;  
  role: Role;
  adminType?: AdminType; // optional
}
