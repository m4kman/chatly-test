import type { FC, PropsWithChildren } from 'react';

export const TableCell: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="flex h-12 w-[102px] flex-col items-center justify-center gap-2 tablet:gap-3 laptop:max-h-16 laptop:min-h-14 laptop:w-[132px] laptop:gap-4 desktop:w-[166px] desktop:gap-6">
      {children}
    </div>
  );
};
