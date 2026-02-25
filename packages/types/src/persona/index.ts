import { type ChatbaseContactData } from '../chatbase';

type ImageGenTouchpoint = {
  hasInteracted: boolean;
  ids: string[];
};

export type Persona = {
  chatbaseContact?: ChatbaseContactData & { id: string };
  imageGenTouchpoints?: ImageGenTouchpoint | null;
  [key: string]: unknown;
};

export type PersonaGetResponse = {
  result: {
    persona: Persona | null;
    name: string;
    username: string;
    profileImageKey: string | null;
    productValidFor: string;
  };
};

export type PersonaUpdateResponse = PersonaGetResponse;
