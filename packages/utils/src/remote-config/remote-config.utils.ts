import type { ServiceAccount } from 'firebase-admin';

import type {
  ExplicitParameterValue,
  RemoteConfigTemplate,
} from 'firebase-admin/remote-config';
import type {
  RemoteConfigClientState,
  RemoteConfigServerState,
} from './remote-config.types';
import { serverEnv } from '@repo/env/server';
import { remoteConfig } from 'firebase-admin';
import { cert, getApps, initializeApp } from 'firebase-admin/app';

import { REMOTE_CONFIG_CLIENT_DEFAULT_STATE } from './remote-config.client.defaults';
import { REMOTE_CONFIG_KEY_MAP } from './remote-config.keys';
import { REMOTE_CONFIG_SERVER_DEFAULT_STATE } from './remote-config.server.defaults';
import 'server-only';

const parseValue = <T>(
  parameterValue: string,
  defaultValue: T,
  shouldParseJSON = true
) => {
  try {
    return (shouldParseJSON ? JSON.parse(parameterValue) : parameterValue) as T;
  } catch {
    return defaultValue;
  }
};

const getValuesFromTemplate = (template: RemoteConfigTemplate) => {
  const parseValueWithTemplate = <T>(
    parameterKey: string,
    defaultValue: T,
    shouldParseJSON: boolean = true
  ) => {
    const parameterValue = (
      template.parameters[parameterKey]?.defaultValue as
        | ExplicitParameterValue
        | undefined
    )?.value;

    if (parameterValue)
      return parseValue(parameterValue, defaultValue, shouldParseJSON);

    return defaultValue;
  };

  const serverValues = Object.fromEntries(
    Object.entries(REMOTE_CONFIG_SERVER_DEFAULT_STATE).map(([key, value]) => [
      key,
      parseValueWithTemplate(
        REMOTE_CONFIG_KEY_MAP[key as keyof RemoteConfigServerState],
        value
      ),
    ])
  ) as RemoteConfigServerState;

  const clientValues = Object.fromEntries(
    Object.entries(REMOTE_CONFIG_CLIENT_DEFAULT_STATE).map(([key, value]) => [
      key,
      parseValueWithTemplate(
        REMOTE_CONFIG_KEY_MAP[key as keyof RemoteConfigClientState],
        value
      ),
    ])
  ) as RemoteConfigClientState;

  return {
    client: {
      ...clientValues,
    },
    server: {
      ...serverValues,
    },
  };
};

export const fetchRemoteConfigState = async () => {
  const adminConfig: ServiceAccount = {
    projectId: serverEnv.FIREBASE_PROJECT_ID,
    clientEmail: serverEnv.FIREBASE_CLIENT_EMAIL,
    privateKey: serverEnv.FIREBASE_ADMIN_PRIVATE_KEY,
  };

  if (getApps().length <= 0) {
    initializeApp({
      credential: cert(adminConfig),
    });
  }

  try {
    const template = await remoteConfig().getTemplate();

    return getValuesFromTemplate(template);
  } catch {
    return {
      client: REMOTE_CONFIG_CLIENT_DEFAULT_STATE,
      server: REMOTE_CONFIG_SERVER_DEFAULT_STATE,
    };
  }
};
