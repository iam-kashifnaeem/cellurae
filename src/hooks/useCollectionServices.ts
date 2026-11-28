import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { ServiceStatus } from "@/lib/collectionRules";
export interface PublicCollectionService {
  slug: string; name: string; description: string; audience: string; status: ServiceStatus;
  service_location: string; booking_method: string; price_cents: number | null; duration_minutes: number | null;
  preparation_instructions: string; availability: string; cta_destination: string;
}
export function useCollectionServices() {
  return useQuery({ queryKey: ["collection-services"], queryFn: async () => {
    const { data, error } = await supabase.from("collection_services").select("slug,name,description,audience,status,service_location,booking_method,price_cents,duration_minutes,preparation_instructions,availability,cta_destination").order("name");
    if (error) throw error;
    return (data ?? []) as PublicCollectionService[];
  }, staleTime: 30_000 });
}