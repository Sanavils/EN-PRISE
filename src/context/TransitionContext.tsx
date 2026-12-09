import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  Link,
  useLocation,
  useNavigate,
  type LinkProps,
} from 'react-router-dom';
import { useSmoothScroll } from './SmoothScrollContext';

interface TransitionContextValue {
  navigateWithTransition: (to: string) => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue>({
  navigateWithTransition: () => {},
  isTransitioning: false,
});

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { scrollToTarget } = useSmoothScroll();
  const [phase, setPhase] = useState<'idle' | 'leaving' | 'entering'>('idle');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const navigateWithTransition = useCallback(
    (to: string) => {
      const [rawPath, hashPart] = to.split('#');
      const targetPath = rawPath || location.pathname;

      // Ancre sur la même page : défilement fluide direct sans voile
      if (hashPart && targetPath === location.pathname) {
        navigate(to);
        scrollToTarget(`#${hashPart}`);
        return;
      }

      if (to === `${location.pathname}${location.hash}`) {
        return;
      }

      const prefersReduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReduced) {
        navigate(to);
        return;
      }

      clearTimers();
      setPhase('leaving');

      const t1 = window.setTimeout(() => {
        navigate(to);
        setPhase('entering');

        const t2 = window.setTimeout(() => {
          setPhase('idle');
        }, 380);
        timersRef.current.push(t2);
      }, 210);

      timersRef.current.push(t1);
    },
    [location.pathname, location.hash, navigate, scrollToTarget]
  );

  return (
    <TransitionContext.Provider
      value={{
        navigateWithTransition,
        isTransitioning: phase !== 'idle',
      }}
    >
      {children}
      <div
        className={`route-veil${
          phase === 'leaving'
            ? ' is-leaving'
            : phase === 'entering'
            ? ' is-entering'
            : ''
        }`}
        aria-hidden="true"
      />
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

/**
 * Lien interne déclenchant la transition fluide entre vues et objets.
 */
export function TransitionLink({ to, onClick, ...props }: LinkProps) {
  const { navigateWithTransition } = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey ||
      props.target === '_blank'
    ) {
      return;
    }

    if (typeof to === 'string') {
      event.preventDefault();
      navigateWithTransition(to);
    }
  };

  return <Link to={to} onClick={handleClick} {...props} />;
}
