/**
 * Detected base path in which the application is hosted.
 *
 * This is a workaround to get hosting in subdirectories to work.
 * All the static files should use relative paths.
 *
 * It strips the trailing slash to allow clean concatenation in the API: `${BASE_PATH}/api/v2`.
 * That is, if this is the root, it returns '' instead of '/'.
 */
export const BASE_PATH = new URL(document.baseURI).pathname.replace(/\/$/, '');
