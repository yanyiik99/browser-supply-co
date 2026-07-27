import { useQuery, useMutation, useQueryClient, UseQueryResult, UseMutationResult } from "@tanstack/react-query";
import {
  getTemplates,
  getTemplateById,
  createTemplate,
  updateTemplate,
  deleteTemplate,
  searchTemplates,
  Template,
  CreateTemplatePayload,
} from "@/lib/api";

// Query keys for cache management
export const templateQueryKeys = {
  all: ["templates"] as const,
  lists: () => [...templateQueryKeys.all, "list"] as const,
  list: (filters: string) => [...templateQueryKeys.lists(), { filters }] as const,
  details: () => [...templateQueryKeys.all, "detail"] as const,
  detail: (id: number) => [...templateQueryKeys.details(), id] as const,
  search: (query: string) => [...templateQueryKeys.all, "search", query] as const,
};

// ============ QUERIES ============

/**
 * Hook to fetch all templates
 * @param enabled - Whether to execute the query
 */
export const useTemplates = (enabled: boolean = true): UseQueryResult<Template[], Error> => {
  return useQuery({
    queryKey: templateQueryKeys.lists(),
    queryFn: getTemplates,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    enabled,
  });
};

/**
 * Hook to fetch a single template by ID
 * @param id - Template ID
 * @param enabled - Whether to execute the query
 */
export const useTemplate = (id: number, enabled: boolean = true): UseQueryResult<Template, Error> => {
  return useQuery({
    queryKey: templateQueryKeys.detail(id),
    queryFn: () => getTemplateById(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled,
  });
};

/**
 * Hook to search templates
 * @param query - Search query string
 */
export const useSearchTemplates = (query: string): UseQueryResult<Template[], Error> => {
  return useQuery({
    queryKey: templateQueryKeys.search(query),
    queryFn: () => searchTemplates(query),
    staleTime: 3 * 60 * 1000,
    gcTime: 5 * 60 * 1000,
    enabled: query.length > 0,
  });
};

// ============ MUTATIONS ============

/**
 * Hook to create a new template
 */
export const useCreateTemplate = (): UseMutationResult<
  Template,
  Error,
  CreateTemplatePayload,
  unknown
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTemplate,
    onSuccess: () => {
      // Invalidate templates list to trigger refetch
      queryClient.invalidateQueries({ queryKey: templateQueryKeys.lists() });
    },
    onError: (error) => {
      console.error("Error creating template:", error);
    },
  });
};

/**
 * Hook to update an existing template
 */
export const useUpdateTemplate = (): UseMutationResult<
  Template,
  Error,
  { id: number; payload: Partial<CreateTemplatePayload> },
  unknown
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }) => updateTemplate(id, payload),
    onSuccess: (data) => {
      // Update cache for this specific template
      queryClient.setQueryData(templateQueryKeys.detail(data.id), data);
      // Invalidate templates list
      queryClient.invalidateQueries({ queryKey: templateQueryKeys.lists() });
    },
    onError: (error) => {
      console.error("Error updating template:", error);
    },
  });
};

/**
 * Hook to delete a template
 */
export const useDeleteTemplate = (): UseMutationResult<
  void,
  Error,
  number,
  unknown
> => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTemplate,
    onSuccess: () => {
      // Invalidate templates list to trigger refetch
      queryClient.invalidateQueries({ queryKey: templateQueryKeys.lists() });
    },
    onError: (error) => {
      console.error("Error deleting template:", error);
    },
  });
};
