import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Navbar from "@/components/Navbar";
import ContactFooter from "@/components/ContactFooter";
import { CheckCircle2, Mail, ArrowLeft, MessageCircle, ArrowRight } from "lucide-react";

const TELEGRAM_URL = "https://t.me/loosewhileyoueat";

const CheckoutReturn = () => {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const purchaseType = params.get("type");
  const isCommunity = purchaseType === "community";
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    document.title = "Thank You — CelluRae";
    const i = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 md:pt-40 pb-20">
        <div className="max-w-xl mx-auto px-5 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/15 border border-primary/30 mb-6">
            <CheckCircle2 className="text-primary" size={32} />
          </div>
          <div className="text-[10px] uppercase tracking-[0.4em] text-primary/70 mb-3">Payment received</div>
          <h1 className="font-display text-3xl md:text-4xl text-foreground mb-4">
            {isCommunity ? "Welcome to the circle" : "Thank you, beautiful soul"}
          </h1>

          {isCommunity ? (
            <>
              <p className="text-foreground/70 font-body leading-relaxed mb-8">
                Your membership is confirmed. Join our private community on Telegram below — this is where weekly group sessions, live support, and lifestyle protocols happen.
              </p>

              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-gradient-gold text-primary-foreground px-7 py-4 text-xs font-body font-bold tracking-widest uppercase rounded-sm hover:opacity-90 transition-opacity glow-gold w-full sm:w-auto mb-6"
              >
                <MessageCircle size={16} />
                Join the Telegram community
                <ArrowRight size={14} />
              </a>

              <div className="bg-card/40 border border-primary/15 rounded-lg p-5 mb-8 text-left">
                <div className="flex items-start gap-3">
                  <Mail className="text-primary mt-0.5 shrink-0" size={18} />
                  <div className="text-sm text-foreground/70">
                    <div className="font-medium text-foreground mb-1">Receipt on its way</div>
                    Your payment receipt and welcome details are headed to your inbox. Annual members can book the complimentary 1:1 wellness session directly inside the community.
                  </div>
                </div>
              </div>

              <Link
                to="/"
                className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary text-xs uppercase tracking-[0.2em]"
              >
                <ArrowLeft size={12} /> Back to home
              </Link>
            </>
          ) : (
            <>
              <p className="text-foreground/70 font-body leading-relaxed mb-8">
                Your purchase is confirmed. Within the next minute, your guide{seconds > 30 ? "s are" : "(s) will be"} delivered to your inbox along with a private 72-hour download link.
              </p>

              <div className="bg-card/40 border border-primary/15 rounded-lg p-5 mb-8 text-left">
                <div className="flex items-start gap-3">
                  <Mail className="text-primary mt-0.5 shrink-0" size={18} />
                  <div className="text-sm text-foreground/70">
                    <div className="font-medium text-foreground mb-1">Check your email</div>
                    Don't see it after a few minutes? Check spam or promotions, then reach out to{" "}
                    <a href="mailto:hello@cellurae.com" className="text-primary hover:underline">hello@cellurae.com</a>.
                  </div>
                </div>
              </div>

              <Link
                to="/guides"
                className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary text-xs uppercase tracking-[0.2em]"
              >
                <ArrowLeft size={12} /> Explore more guides
              </Link>
            </>
          )}

          {sessionId && (
            <div className="mt-10 text-[10px] uppercase tracking-widest text-foreground/30 font-mono break-all">
              Ref: {sessionId.slice(-12)}
            </div>
          )}
        </div>
      </main>
      <ContactFooter />
    </div>
  );
};

export default CheckoutReturn;
