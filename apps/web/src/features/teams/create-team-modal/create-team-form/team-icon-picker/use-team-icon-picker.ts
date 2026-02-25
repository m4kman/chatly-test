import { getCDNUrl } from '@repo/utils/cdn';
import { getInitials } from '@repo/utils/string';
import { useCallback, useEffect, useRef, useState } from 'react';
import { generateInitialsBlob } from '@/utils/teams';

export const INITIALS_ID = 'initials';

export interface TeamIconPickerProps {
  teamName: string;
  onChange: (blob: Blob) => void;
}

export const useTeamIconPicker = ({
  teamName,
  onChange,
}: TeamIconPickerProps) => {
  const initials = getInitials(teamName);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string | null>(null);

  const fetchIconAsBlob = async (iconUrl: string): Promise<Blob> => {
    const response = await fetch(getCDNUrl(iconUrl));
    return response.blob();
  };

  const handleUploadClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      onChange(file);
      setSelectedId('upload');

      if (uploadPreview) {
        URL.revokeObjectURL(uploadPreview);
      }
      setUploadPreview(URL.createObjectURL(file));

      e.target.value = '';
    },
    [onChange, uploadPreview]
  );

  const handleIconSelect = useCallback(
    async (iconUrl: string) => {
      setSelectedId(iconUrl);
      const blob = await fetchIconAsBlob(iconUrl);
      onChange(blob);
    },
    [onChange]
  );

  const handleInitialsSelect = useCallback(async () => {
    if (!initials) return;
    setSelectedId(INITIALS_ID);
    const blob = await generateInitialsBlob(initials);
    onChange(blob);
  }, [initials, onChange]);

  const handleRemoveUpload = useCallback(() => {
    if (uploadPreview) {
      URL.revokeObjectURL(uploadPreview);
    }
    setUploadPreview(null);
    setSelectedId(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [uploadPreview]);

  const prevInitialsRef = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!initials) {
      prevInitialsRef.current = undefined;
      return;
    }

    if (initials === prevInitialsRef.current) return;
    prevInitialsRef.current = initials;

    if (selectedId !== null && selectedId !== INITIALS_ID) return;

    setSelectedId(INITIALS_ID);
    void generateInitialsBlob(initials).then(onChange);
  }, [initials, selectedId, onChange]);

  useEffect(() => {
    return () => {
      if (uploadPreview) {
        URL.revokeObjectURL(uploadPreview);
      }
    };
  }, [uploadPreview]);

  return {
    selectedId,
    uploadPreview,
    handleUploadClick,
    handleFileChange,
    handleIconSelect,
    handleInitialsSelect,
    handleRemoveUpload,
    fileInputRef,
    initials,
  };
};
