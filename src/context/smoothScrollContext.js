import { createContext } from 'react';

export const SmoothScrollContext = createContext({
  lenis: null,
  scrollTo: () => {},
});
