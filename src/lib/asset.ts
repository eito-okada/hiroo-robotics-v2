/** Resolve a file in /public against the deploy base (e.g. "/hiroo-robotics-v2/"). */
export const asset = (path: string) =>
    `${import.meta.env.BASE_URL}${path.replace(/^\.?\//, "")}`;
