import type { KeyboardEvent } from 'react';
import type { UseRevisionsDropdownItemProps } from '../revisions-dropdown.types';
import { useQueryClient } from '@tanstack/react-query';

import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from '@/components/toast';
import { useUpdateRevisionNameMutation } from '@/hooks/use-docs-revisions';
import { DocsRevisionsQueryKeys } from '@/hooks/use-docs-revisions/use-docs-revisions.constant';

import { useSingleAndDoubleClick } from '@/hooks/use-single-and-double-click';
import { TOAST_MESSAGES } from '../revisions-dropdown.constants';

export const useRevisionsDropdownItem = ({
  revisionId,
  title: initialTitle,
  onSelect,
}: UseRevisionsDropdownItemProps) => {
  const [isEditable, setIsEditable] = useState(false);
  const [editableTitle, setEditableTitle] = useState(initialTitle);
  const inputRef = useRef<HTMLInputElement>(null);

  const queryClient = useQueryClient();

  const { mutate: updateRevisionNameMutation } =
    useUpdateRevisionNameMutation();

  const { handleClick, handleDoubleClick } = useSingleAndDoubleClick({
    onClick: () => {
      if (!isEditable) {
        onSelect();
      }
    },
    onDoubleClick: () => {
      setIsEditable(true);
    },
  });

  const handleKeyDown = useCallback(
    async (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter') {
        e.stopPropagation();
        setIsEditable(false);

        if (!editableTitle.trim()) {
          setEditableTitle(initialTitle);
          return;
        }

        if (editableTitle === initialTitle) return;

        updateRevisionNameMutation(
          { id: revisionId, name: editableTitle },
          {
            onSuccess: async () => {
              toast.success(TOAST_MESSAGES.TITLE_UPDATED);
              await queryClient.invalidateQueries({
                queryKey: [DocsRevisionsQueryKeys.GET_DOCS_REVISIONS],
              });
            },
            onError: () => {
              toast.error(TOAST_MESSAGES.UPDATE_FAILED);
              setEditableTitle(initialTitle);
            },
          }
        );
      }
    },
    [
      editableTitle,
      initialTitle,
      revisionId,
      updateRevisionNameMutation,
      queryClient,
    ]
  );

  useEffect(() => {
    if (isEditable) {
      inputRef.current?.focus();
    }
  }, [isEditable]);

  useEffect(() => {
    setEditableTitle(initialTitle);
  }, [initialTitle]);

  return {
    isEditable,
    setIsEditable,
    editableTitle,
    setEditableTitle,
    inputRef,
    handleClick,
    handleDoubleClick,
    handleKeyDown,
  };
};
