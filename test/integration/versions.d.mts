export type Target = { readonly sdk: string, readonly hono: string };
export declare const TARGETS: ReadonlyArray<Target>;
export declare const WORK_DIR: string;
export declare function targetWorkDir(target: Target): string;
