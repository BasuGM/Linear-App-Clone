export const getAssetPath = (path: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/linear-app-clone' : '';
  return `${basePath}${path}`;
};
