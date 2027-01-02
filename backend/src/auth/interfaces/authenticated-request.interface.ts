import { UserRole } from '../../users/entities/user.entity';

export interface AuthenticatedRequest {
  user: {
    id: string;
    email: string;
    role: UserRole;
    organizationId: string | null;
  };
}