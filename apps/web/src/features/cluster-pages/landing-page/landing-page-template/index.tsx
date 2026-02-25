import type { AiChatPageTemplates } from '@/types/strapi/cluster-pages';
import { AiChatTemplate } from '@/features/cluster-pages/landing-page/landing-page-template/ai-chat';
import {
  LandingPageTemplate as LandingPageTemplateEnum,
  LandingPageTemplateName,
} from '@/features/cluster-pages/landing-page/landing-page.constants';

import { AiDocumentGeneratorTemplate } from './ai-document-generator';
import { AiImageGeneratorTemplate } from './ai-image-generator';

interface LandingPageTemplateProps {
  animatedFooterBgVideoUrl: string;
  slug: string;
  template: AiChatPageTemplates['template'][number];
  templateName: string;
}

export const LandingPageTemplate = ({
  animatedFooterBgVideoUrl,
  slug,
  template,
  templateName,
}: LandingPageTemplateProps) => {
  switch (template.__component) {
    case LandingPageTemplateEnum.AI_CHAT:
      return (
        <AiChatTemplate
          slug={slug}
          template={template}
          animatedFooterBgVideoUrl={animatedFooterBgVideoUrl}
        />
      );
    case LandingPageTemplateEnum.AI_IMAGE_GENERATOR:
      return <AiImageGeneratorTemplate template={template} />;
    case LandingPageTemplateEnum.AI_DOCUMENT_GENERATOR:
      return (
        <AiDocumentGeneratorTemplate
          template={template}
          isCategoryPage={
            templateName ===
            LandingPageTemplateName.AI_DOCUMENT_GENERATOR_CATEGORY
          }
        />
      );

    default:
      return null;
  }
};
