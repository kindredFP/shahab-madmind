const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export const blogHomeUrl = `${basePath}/`;
export const mainSiteUrl = basePath.replace(/\/blog$/, '/');

export function postUrl(postId: string) {
  return `${basePath}/${postId}/`;
}
