import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { ROLES } from "@/constants/roles";

export default function TrainerDashboard() {
  return (
    <ProtectedRoute
      roles={[ROLES.TRAINER]}
    >
      <h1 className="text-4xl font-bold">
        Trainer Dashboard
      </h1>
    </ProtectedRoute>
  );
}