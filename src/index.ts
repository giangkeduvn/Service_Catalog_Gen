export interface ServiceConfig {
  readonly name: string;
  readonly maxRetries: number;
  readonly revision: number;
}

export function createConfig(overrides: Partial<ServiceConfig> = {}): ServiceConfig {
  return {
    name: overrides.name ?? 'Service_Catalog_Gen',
    maxRetries: overrides.maxRetries ?? 3,
    revision: overrides.revision ?? 33,
  };
}
