import { useContext } from 'react';
import { SmoothScrollContext } from '../context/smoothScrollContext';

/**
 * Access the shared Lenis smooth-scroll helper.
 */
export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
