import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import {
  createBlankRevision,
  getRevisions,
  updateRevision,
  updateRevisionName,
} from '@/services/docs-services';

import {
  DocsRevisionMutationKeys,
  DocsRevisionsQueryKeys,
} from './use-docs-revisions.constant';

export const useGetRevisionsQuery = (id: string, isIdInHistory = false) => {
  return useQuery({
    queryKey: [DocsRevisionsQueryKeys.GET_DOCS_REVISIONS, id],
    queryFn: () => getRevisions(id),
    select: (data) => data.revisions,
    enabled: !!id && isIdInHistory,
  });
};

export const useUpdateRevisionMutation = () => {
  return useMutation({
    mutationKey: [DocsRevisionMutationKeys.UPDATE_DOCS_REVISION],
    mutationFn: async ({
      revisionId,
      htmlSnapshot,
    }: {
      revisionId: string;
      htmlSnapshot: string;
    }) => {
      await updateRevision(revisionId, htmlSnapshot);
    },
  });
};

export const useUpdateRevisionNameMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, name }: { id: string; name: string }) => {
      await updateRevisionName(id, name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [DocsRevisionsQueryKeys.UPDATE_DOCS_REVISION_TITLE],
      });
    },
  });
};

export const useCreateBlankRevisionMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      htmlSnapshot,
      summary,
    }: {
      id: string;
      htmlSnapshot: string;
      summary: string;
    }) => {
      await createBlankRevision(id, htmlSnapshot, summary);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [DocsRevisionsQueryKeys.CREATE_BLANK_REVISION],
      });
    },
  });
};
