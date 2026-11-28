import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

type Status = "loading" | "ready" | "already" | "invalid" | "submitting" | "done" | "error";

const Unsubscribe = () => {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [status, setStatus] = useState<Status>("loading");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setStatus("invalid");
      return;
    }
    const validate = async () => {
      try {
        const res = await fetch(
          `${SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`,
          { headers: { apikey: SUPABASE_ANON_KEY } }
        );
        const data = await res.json();
        if (data?.valid === true) setStatus("ready");
        else if (data?.reason === "already_unsubscribed") setStatus("already");
        else setStatus("invalid");
      } catch {
        setStatus("invalid");
      }
    };
    validate();
  }, [token]);

  const confirm = async () => {
    if (!token) return;
    setStatus("submitting");
    try {
      const res = await fetch(
        `${SUPABASE_URL}/functions/v1/handle-email-unsubscribe`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
          },
          body: JSON.stringify({ token }),
        }
      );
      const data = await res.json();
      if (data?.success) setStatus("done");
      else if (data?.reason === "already_unsubscribed") setStatus("already");
      else {
        setStatus("error");
        setErrorMsg(data?.error || "Unable to process unsubscribe.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F2EA] flex items-center justify-center px-6">
      <div className="max-w-md w-full bg-[#1A1A1F] border border-[#C8A46B]/30 rounded-lg p-8 shadow-2xl text-center">
        <div className="text-[#C8A46B] uppercase tracking-[0.3em] text-xs mb-6">
          CelluRae
        </div>

        {status === "loading" && (
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#C8A46B]" />
            <p className="text-sm text-[#F5F2EA]/70">Checking your link…</p>
          </div>
        )}

        {status === "ready" && (
          <>
            <h1 className="text-2xl font-serif mb-3">Unsubscribe</h1>
            <p className="text-sm text-[#F5F2EA]/70 mb-6">
              You'll stop receiving emails from CelluRae at this address. You can always
              reach out to us directly anytime.
            </p>
            <button
              onClick={confirm}
              className="bg-[#C8A46B] text-[#0B0B0D] uppercase tracking-wider text-sm font-semibold px-6 py-3 rounded hover:bg-[#d4b27a] transition"
            >
              Confirm unsubscribe
            </button>
          </>
        )}

        {status === "submitting" && (
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#C8A46B]" />
            <p className="text-sm text-[#F5F2EA]/70">Processing…</p>
          </div>
        )}

        {status === "done" && (
          <>
            <CheckCircle2 className="w-12 h-12 text-[#C8A46B] mx-auto mb-3" />
            <h1 className="text-2xl font-serif mb-3">You're unsubscribed</h1>
            <p className="text-sm text-[#F5F2EA]/70">
              You'll no longer receive emails from us. Thank you.
            </p>
          </>
        )}

        {status === "already" && (
          <>
            <CheckCircle2 className="w-12 h-12 text-[#C8A46B] mx-auto mb-3" />
            <h1 className="text-2xl font-serif mb-3">Already unsubscribed</h1>
            <p className="text-sm text-[#F5F2EA]/70">
              This email is already opted out of our communications.
            </p>
          </>
        )}

        {status === "invalid" && (
          <>
            <XCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <h1 className="text-2xl font-serif mb-3">Invalid link</h1>
            <p className="text-sm text-[#F5F2EA]/70">
              This unsubscribe link is invalid or expired.
            </p>
          </>
        )}

        {status === "error" && (
          <>
            <XCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <h1 className="text-2xl font-serif mb-3">Something went wrong</h1>
            <p className="text-sm text-[#F5F2EA]/70">{errorMsg}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default Unsubscribe;
