import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAdmin } from "@/hooks/useAdmin";
import { supabase } from "@/integrations/supabase/client";
import { Loader2, LogOut, Users, Calendar, Megaphone, FileText, Inbox, UserCog, Eye, FileSignature, BookOpen, Palette } from "lucide-react";
import LeadsTab from "@/components/admin/LeadsTab";
import MembersTab from "@/components/admin/MembersTab";
import ConsultationsTab from "@/components/admin/ConsultationsTab";
import CampaignsTab from "@/components/admin/CampaignsTab";
import DocumentsTab from "@/components/admin/DocumentsTab";
import AgreementsTab from "@/components/admin/AgreementsTab";
import DigitalProductsTab from "@/components/admin/DigitalProductsTab";
import TeamTab from "@/components/admin/TeamTab";
import CollectionOperationsTab from "@/components/admin/CollectionOperationsTab";
import BrandKitTab from "@/components/admin/BrandKitTab";

type Tab = "operations" | "leads" | "members" | "consultations" | "agreements" | "digital-products" | "campaigns" | "documents" | "brand-kit" | "team";

const ALL_TABS: { id: Tab; label: string; icon: typeof Inbox; adminOnly?: boolean }[] = [
  { id: "operations", label: "Collection Operations", icon: Inbox, adminOnly: true },
  { id: "leads", label: "Leads", icon: Inbox },
  { id: "members", label: "Members", icon: Users },
  { id: "consultations", label: "Consultations", icon: Calendar },
  { id: "agreements", label: "Agreements", icon: FileSignature },
  { id: "digital-products", label: "Digital Products", icon: BookOpen },
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "brand-kit", label: "Brand Kit", icon: Palette },
  { id: "team", label: "Team", icon: UserCog, adminOnly: true },
];

const Admin = () => {
  const { user, isAdmin, isStaff, hasAccess, loading } = useAdmin();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("leads");

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><Loader2 className="animate-spin text-primary" /></div>;
  }
  if (!user) return <Navigate to="/auth" replace />;
  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-5">
        <div className="text-center max-w-md">
          <h1 className="font-display text-2xl text-foreground mb-3">Access denied</h1>
          <p className="text-foreground/50 mb-6 font-body text-sm">Your account ({user.email}) does not have access. Contact an admin to grant you access.</p>
          <button onClick={async () => { await supabase.auth.signOut(); navigate("/auth"); }} className="px-5 py-2 text-sm border border-border/50 rounded text-foreground hover:bg-card/50">Sign out</button>
        </div>
      </div>
    );
  }

  const TABS = ALL_TABS.filter((t) => !t.adminOnly || isAdmin);
  const signOut = async () => { await supabase.auth.signOut(); navigate("/auth"); };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border/30 bg-card/30 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="font-display text-lg text-foreground">CelluRae <span className="text-gradient-gold italic">Admin</span></h1>
            <p className="text-foreground/40 text-xs flex items-center gap-2">
              {user.email}
              {isStaff && !isAdmin && (
                <span className="inline-flex items-center gap-1 bg-primary/15 text-primary text-[10px] px-1.5 py-0.5 rounded">
                  <Eye size={10} /> Staff (read-only)
                </span>
              )}
            </p>
          </div>
          <button onClick={signOut} className="inline-flex items-center gap-2 text-foreground/60 hover:text-foreground text-sm">
            <LogOut size={14} /> Sign out
          </button>
        </div>
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex gap-1 overflow-x-auto">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} className={`inline-flex items-center gap-2 px-4 py-3 text-sm border-b-2 transition whitespace-nowrap ${active ? "border-primary text-foreground" : "border-transparent text-foreground/50 hover:text-foreground"}`}>
                <Icon size={14} /> {t.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
        {tab === "operations" && isAdmin && <CollectionOperationsTab />}
        {tab === "leads" && <LeadsTab />}
        {tab === "members" && <MembersTab />}
        {tab === "consultations" && <ConsultationsTab />}
        {tab === "agreements" && <AgreementsTab />}
        {tab === "digital-products" && <DigitalProductsTab />}
        {tab === "campaigns" && <CampaignsTab />}
        {tab === "documents" && <DocumentsTab />}
        {tab === "brand-kit" && <BrandKitTab />}
        {tab === "team" && isAdmin && <TeamTab />}
      </main>
    </div>
  );
};

export default Admin;
