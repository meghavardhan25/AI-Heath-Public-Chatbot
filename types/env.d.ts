declare namespace NodeJS {
  interface ProcessEnv {
    readonly NEXT_PUBLIC_API_URL?: string;
    readonly NEXT_PUBLIC_GOOGLE_CLIENT_ID?: string;
  }
}

declare const process: {
  readonly env: NodeJS.ProcessEnv;
};
