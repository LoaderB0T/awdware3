export interface Environment {
  appUrl: string;
  production: boolean;
  analyticsId?: string;
}

/** The values of environment.json. The app initializer fills it before anything reads it. */
export const environment = {} as Environment;

export function initializeEnvironment(env: Environment) {
  Object.assign(environment, env);
}
