import { useQuery } from "@tanstack/react-query";
import { fetchSettings, DEFAULT_SETTINGS } from "@/lib/queries";

export function useSettings() {
  const q = useQuery({ queryKey: ["site_settings"], queryFn: fetchSettings, staleTime: 60_000 });
  return q.data ?? DEFAULT_SETTINGS;
}
