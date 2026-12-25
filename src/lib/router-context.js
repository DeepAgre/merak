import { createContext, useContext } from 'react';

const normalize = (value) => {
  const path = (value || '/').split(/[?#]/)[0].replace(/\/+$/, '');
  return path || '/';
};

export const RouterContext = createContext({ path: '/', navigate: () => {} });
export const useRouter = () => useContext(RouterContext);
export const readPath = () => normalize(window.location.pathname);
