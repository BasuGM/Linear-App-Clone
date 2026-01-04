export const getAssetPath = (path: string) => {
  const basePath = process.env.NODE_ENV === 'production' ? '/Linear-App-Clone' : '';
  return `${basePath}${path}`;
};
