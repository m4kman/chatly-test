import type { FeatureFlags } from '@repo/types/remote-config';

import crypto from 'node:crypto';
import { HEADER_KEYS } from '@repo/constants/header-keys';
import { clientEnv } from '@repo/env/client';
import { serverEnv } from '@repo/env/server';
import { headers } from 'next/headers';

import { getMe } from '@/services/auth-services/user';
import { chatbaseServices } from '@/services/chatbase';
import { getUserPersona, updateUserPersona } from '@/services/persona';

import { getAuthHeader } from '@/utils/auth/common';
import { SupportWidgetClient } from './widget/support-widget-client';

export const SupportWidgetWrapper = async ({
  chatbaseFeatureFlag,
}: {
  chatbaseFeatureFlag: FeatureFlags;
}) => {
  const bearerToken = (await headers()).get(HEADER_KEYS.TOKEN);

  let user = null;
  try {
    user = await getMe(getAuthHeader(bearerToken));
  } catch {
    return null;
  }

  if (!user) {
    return null;
  }

  let userIdHash = '';

  if (user && bearerToken && chatbaseFeatureFlag?.chatbase?.isEnabled) {
    const requiredContactData = {
      external_id: user.id,
      name: user.name,
      email: user.email,
      stripe_accounts: [
        {
          label: user.name,
          stripe_email: user.email,
          stripe_id: user.stripeCustomerId ?? '',
        },
      ],
    };

    const personaResult = await getUserPersona(bearerToken);
    let persona;
    if (personaResult.code !== 'error') {
      persona = personaResult.data.result.persona;
    }

    const doesChatbaseContactExists =
      persona && Object.keys(persona).find((p) => p === 'chatbaseContact');

    const isStripeIdUpdated =
      persona &&
      doesChatbaseContactExists &&
      persona.chatbaseContact?.stripe_accounts?.[0]?.stripe_id ===
        requiredContactData.stripe_accounts[0].stripe_id;

    if (
      doesChatbaseContactExists &&
      persona?.chatbaseContact &&
      !isStripeIdUpdated
    ) {
      await chatbaseServices.updateContact({
        chatbotId: clientEnv.NEXT_PUBLIC_CHATBASE_CHATBOT_ID,
        contactId: persona.chatbaseContact.id,
        contactData: requiredContactData,
      });

      await updateUserPersona(
        {
          ...persona,
          chatbaseContact: {
            ...requiredContactData,
            id: persona.chatbaseContact.id,
          },
        },
        bearerToken
      );
    } else if (!doesChatbaseContactExists) {
      const createdContact = await chatbaseServices.addChatbaseContact({
        chatbotId: clientEnv.NEXT_PUBLIC_CHATBASE_CHATBOT_ID,
        contactData: [requiredContactData],
      });

      if (createdContact.code !== 'error') {
        await updateUserPersona(
          {
            ...persona,
            chatbaseContact: {
              ...requiredContactData,
              id: createdContact.data.data[0].id,
            },
          },
          bearerToken
        );
      }
    }

    const secret = serverEnv.CHATBASE_SECRET_KEY;

    userIdHash = crypto
      .createHmac('sha256', secret)
      .update(user.id)
      .digest('hex');
  }

  return <SupportWidgetClient userIdHash={userIdHash} />;
};
