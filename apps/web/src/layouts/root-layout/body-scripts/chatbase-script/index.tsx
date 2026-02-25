'use client';

import type { IndividualWidgetProps } from '@repo/types/chatbase';
import type { FC } from 'react';
import { clientEnv } from '@repo/env/client';
import { handleChatbaseListener } from '@repo/utils/chatbase';
import Script from 'next/script';

import { useChatbaseWidget } from '@/hooks/use-chatbase-widget';

export const ChatbaseScript: FC<IndividualWidgetProps> = ({
  hideWidget,
  alignment,
  user,
  userIdHash = '',
  isLaptop,
}) => {
  useChatbaseWidget(hideWidget, isLaptop);

  return (
    <>
      {user && userIdHash && (
        <Script
          async
          type="text/javascript"
          id="chatbase-script-identify"
          strategy="afterInteractive"
        >
          {`
        window.chatbaseUserConfig = {
            user_id: '${user.id}', // this is the user_id, should be unique for each user
            user_hash: '${userIdHash}', // this is the hash of the user_id, should be generated on the server
            user_metadata: {
                "name": '${user.name}',
                "email": '${user.email}',
            }
          }`}
        </Script>
      )}
      <Script
        async
        type="text/javascript"
        id="chatbase-script"
        strategy="afterInteractive"
        onReady={() =>
          handleChatbaseListener({ alignment, hideWidget, isLaptop })
        }
      >
        {`(function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="${clientEnv.NEXT_PUBLIC_CHATBASE_CHATBOT_ID}";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();`}
      </Script>
    </>
  );
};
