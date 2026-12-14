export type Target = { readonly sdk: string, readonly hono: string };
export declare const TARGETS: ReadonlyArray<Target>;
export declare const DEFAULT_HONO_VERSIONS: ReadonlyArray<string>;
export declare const WORK_DIR: string;
export declare function targetWorkDir(target: Target): string;
