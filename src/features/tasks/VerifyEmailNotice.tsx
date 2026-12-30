import { useQueryClient } from "@tanstack/react-query";
import { sendEmailVerification } from "firebase/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { authMessage } from "@/features/auth/authErrors";
import { useAuth } from "@/features/auth/useAuth";

// Shown only when older tasks are waiting for this email address.
export const VerifyEmailNotice = () => {
  const { user } = useAuth();
  const client = useQueryClient();
  if (!user) return null;

  const send = () =>
    sendEmailVerification(user)
      .then(() => toast.success(`Verification link sent to ${user.email}`))
      .catch((error) => toast.error(authMessage(error)));

  const check = async () => {
    try {
      await user.reload();
      if (!user.emailVerified) {
        toast.error("This email is not verified yet. Open the link we sent you first.");
        return;
      }
      await user.getIdToken(true); // the server reads the result from the token
      await client.invalidateQueries({ queryKey: ["private", "tasks"] });
    } catch (error) {
      toast.error(authMessage(error));
    }
  };

  return (
    <div className="mb-8 rounded-lg border border-ongoing bg-card p-4">
      <p className="font-semibold">You have older tasks saved under this email</p>
      <p className="mt-1 text-muted-foreground">Verify {user.email} to see them here.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" onClick={send}>
          Send verification link
        </Button>
        <Button size="sm" variant="outline" onClick={check}>
          I have verified it
        </Button>
      </div>
    </div>
  );
};
