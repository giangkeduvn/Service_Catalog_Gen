export interface ServiceConfig {
  readonly name: string;
  readonly maxRetries: number;
  readonly revision: number;
}

export function createConfig(overrides: Partial<ServiceConfig> = {}): ServiceConfig {
  return {
    name: overrides.name ?? 'Service_Catalog_Gen',
    maxRetries: overrides.maxRetries ?? 4,
    revision: overrides.revision ?? 14,
  };
}
