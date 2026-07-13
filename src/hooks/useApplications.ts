import useSWR from "swr";
import { ApplicationService } from "services/ApplicationService";
import { createClientBrowser } from "utils/supabase/client";
import { mutate } from "swr";
import { IDBApplicationPayload } from "services/ApplicationService";

const supabase = createClientBrowser();

export function useApplications(
  userId?: string | null,
  search?: string,
  page: number = 1,
) {
  return useSWR(
    userId ? ["applications", userId, search] : null,
    ([_, id, query]) => ApplicationService.getApplications(supabase, id, query),
    {
      revalidateOnFocus: false,
    },
  );
}

export function useApplicationActions() {
  // Helper function to update the cache instantly without triggering a fetch
  const updateCache = (updater: (currentCache: any) => any) => {
    mutate(
      // 1. Find ALL cache keys that start with "applications" (handles search params)
      (key) => Array.isArray(key) && key[0] === "applications",
      // 2. Run the updater function to modify the local data
      //   (currentCache: any) => {
      //     if (!currentCache) return currentCache;
      //     return updater(currentCache);
      //   },
      // 3. DO NOT refetch from database
      { revalidate: true },
    );
  };

  const addApplication = async (formData: IDBApplicationPayload) => {
    const response = await ApplicationService.create(supabase, formData);

    if (!response.error && response.data) {
      updateCache((cache) => ({
        ...cache,
        data: [response.data[0], ...cache.data],
      }));
    }
    return response;
  };

  const removeApplication = async (appId: string) => {
    const res = await ApplicationService.deleteApplication(supabase, appId);
    updateCache((cache) => ({
      ...cache,
      data: cache.data.filter((app: any) => app.id !== appId),
    }));
    return res;
  };

  const editApplication = async (
    appId: string,
    formData: IDBApplicationPayload,
  ) => {
    const response = await ApplicationService.updateApplication(
      supabase,
      appId,
      formData,
    );

    if (!response.error && response.data) {
      updateCache((cache) => ({
        ...cache,
        data: cache.data.map((app: any) =>
          app.id === appId ? response.data[0] : app,
        ),
      }));
    }
    return response;
  };

  return { addApplication, removeApplication, editApplication };
}
