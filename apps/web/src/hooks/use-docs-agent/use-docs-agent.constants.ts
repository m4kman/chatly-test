import { clientEnv } from '@repo/env/client';

export const DOCS_AGENT_COMPLETIONS_URL = `${clientEnv.NEXT_PUBLIC_APP_API_ENDPOINT}/doc/completions`;
