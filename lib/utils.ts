export const getAssetPath = (path: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/linear-launch-clone' : '';
  return `${basePath}${path}`;
};
