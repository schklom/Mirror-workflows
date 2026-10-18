// Workaround to get hosting in subdirectories to work.
// All the static files should use relative paths.
const getBasePath = () => {
  const scripts = document.getElementsByTagName('script');
  for (const script of scripts) {
    if (script.src.includes('/assets/index-')) {
      const url = new URL(script.src);
      const match = url.pathname.match(/^(.*?)\/assets\//);
      return match?.[1] || '/';
    }
  }
  // Return '' instead of '/' to allow clean concatenation in the API: `${BASE_PATH}/api/v2`
  return '';
};

/**
 * Detected base path in which the application is hosted.
 *
 * If this is the root, it returns an empty string!
 */
export const BASE_PATH = getBasePath();
