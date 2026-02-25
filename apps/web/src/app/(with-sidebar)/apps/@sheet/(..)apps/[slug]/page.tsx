import { MINI_APP_VIEW_MODE } from '@/constants/mini-apps';
import { MiniAppSheet } from '@/features/mini-apps/mini-app-sheet';

interface AppPageProps {
  params: { slug: string };
}

const Page = async ({ params }: AppPageProps) => {
  const { slug } = params;
  return (
    <MiniAppSheet slug={slug} miniAppViewMode={MINI_APP_VIEW_MODE.SHEET} />
  );
};

export default Page;
