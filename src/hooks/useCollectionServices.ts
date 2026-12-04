import { collectionServices, type PublicCollectionService } from "@/data/collectionServices";
export type { PublicCollectionService };

/** Static catalog (no database). Same shape as the former react-query hook. */
export function useCollectionServices() {
  return { data: collectionServices.filter(s => s.status !== "Draft"), isLoading: false, isError: false };
}
