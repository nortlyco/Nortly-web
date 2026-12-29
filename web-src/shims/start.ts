export function createServerFn(_o?: unknown) { return { handler: <F>(fn: F) => fn }; }
