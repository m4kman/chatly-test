'use client';

import type { FC } from 'react';
import { UploadIcon } from '@repo/icons/upload-icon';
import { XIcon } from '@repo/icons/x';
import { Button } from '@repo/ui/button';
import { cn } from '@repo/ui/cn';
import { getCDNUrl } from '@repo/utils/cdn';
import Image from 'next/image';

import { INITIALS_ID, useTeamIconPicker } from './use-team-icon-picker';

export interface TeamIconPickerProps {
  onChange: (blob: Blob) => void;
  teamName: string;
  teamIcons: string[];
  disabled?: boolean;
}

export const TeamIconPicker: FC<TeamIconPickerProps> = ({
  onChange,
  teamName,
  teamIcons,
  disabled,
}) => {
  const {
    selectedId,
    uploadPreview,
    handleUploadClick,
    handleFileChange,
    handleIconSelect,
    handleInitialsSelect,
    handleRemoveUpload,
    fileInputRef,
    initials,
  } = useTeamIconPicker({
    teamName,
    onChange,
  });

  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-label-sm text-secondary">Team Icon</p>
      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />

        <div className="group relative">
          <Button
            aria-label="Upload custom icon"
            variant="secondary"
            size="icon-lg"
            shape="pill"
            type="button"
            disabled={disabled}
            onClick={handleUploadClick}
            className={cn(
              'relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 transition-colors',
              {
                'border-inverse bg-fill-inverse text-inverse':
                  selectedId === 'upload',
                'border-secondary bg-fill-secondary text-primary hover:bg-fill-secondary-hover':
                  selectedId !== 'upload',
              }
            )}
          >
            {uploadPreview ? (
              <Image
                src={uploadPreview}
                alt="Uploaded icon"
                width={48}
                height={48}
                className="absolute inset-0 size-full rounded-full object-cover"
              />
            ) : (
              <UploadIcon className="size-5" />
            )}
          </Button>

          {uploadPreview && (
            <Button
              variant="icon-secondary"
              size="none"
              shape="pill"
              disabled={disabled}
              onClick={handleRemoveUpload}
              aria-label="Remove uploaded icon"
              className="absolute -top-1 -right-1 left-auto size-[18px] opacity-0 transition-opacity group-hover:opacity-100 [&>svg]:size-3 [&>svg]:stroke-[1.125px] [&>svg]:text-primary"
            >
              <XIcon />
            </Button>
          )}
        </div>

        {teamIcons.map((icon) => (
          <button
            key={icon}
            type="button"
            disabled={disabled}
            onClick={() => handleIconSelect(icon)}
            className={cn(
              'flex size-12 shrink-0 items-center justify-center rounded-full border-2 text-label-lg font-semibold text-white transition-colors',
              selectedId === icon
                ? 'border-inverse'
                : 'border-transparent hover:border-secondary'
            )}
            aria-label={`${icon} icon`}
          >
            <Image
              src={getCDNUrl(icon)}
              alt={icon}
              width={48}
              height={48}
              className="size-full rounded-full object-contain"
            />
          </button>
        ))}
        {initials && (
          <button
            type="button"
            disabled={disabled}
            onClick={handleInitialsSelect}
            className={cn(
              'flex size-12 shrink-0 items-center justify-center rounded-full border-2 bg-surface-brand text-label-lg font-semibold transition-colors',
              {
                'border-inverse text-brand': selectedId === INITIALS_ID,
                'border-transparent text-brand-disabled hover:border-secondary':
                  selectedId !== INITIALS_ID,
              }
            )}
            aria-label={`Team initials: ${initials}`}
          >
            {initials}
          </button>
        )}
      </div>
    </div>
  );
};
