"use client";

import { Loader2 } from "lucide-react";
import { GoogleLogin, type CredentialResponse } from "@react-oauth/google";

type GoogleSignInProps = {
  loading: boolean;
  onStart?: () => void;
  onSuccess: (credential: string) => void | Promise<void>;
  onError: () => void;
  text: "signin_with" | "signup_with";
};

export function GoogleSignIn({
  loading,
  onStart,
  onSuccess,
  onError,
  text,
}: GoogleSignInProps) {
  async function handleSuccess(res: CredentialResponse) {
    if (!res.credential) {
      onError();
      return;
    }
    onStart?.();
    await onSuccess(res.credential);
  }

  return (
    <div className="relative flex min-h-[44px] justify-center">
      <div className={loading ? "pointer-events-none opacity-40" : undefined}>
        <GoogleLogin
          onSuccess={handleSuccess}
          onError={onError}
          text={text}
          shape="rectangular"
          theme="outline"
          useOneTap={false}
          use_fedcm_for_button={false}
        />
      </div>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-white/80 text-sm text-[var(--muted)] dark:bg-slate-800/80">
          <Loader2 className="h-4 w-4 animate-spin" />
        </div>
      )}
    </motion.div>
  );
}
