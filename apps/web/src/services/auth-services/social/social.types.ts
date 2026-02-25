export interface AuthQueryParam extends Record<string, string> {
  redirect: string;
}

export interface RedirectionResponse {
  redirect: string;
}

export interface GoogleAuthPayload extends Record<string, string> {
  access_token: string;
}

export interface FacebookAuthPayload extends Record<string, string> {
  access_token: string;
}

export interface DiscordAuthPayload extends Record<string, string> {
  code: string;
  redirect_uri: string;
}

export interface GoogleOneTapAuthPayload extends Record<string, string> {
  credential: string;
}

export interface AppleAuthPayload extends Record<string, string> {
  authorizationCode: string;
  redirect_uri: string;
}
