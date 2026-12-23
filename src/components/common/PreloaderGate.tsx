import type { ReactElement } from 'react';
import { useRecoilValue } from 'recoil';
import { preloaderReadyState } from '@/state/atoms';

export default function PreloaderGate({ children }: { children: ReactElement }): ReactElement | null {
  const ready = useRecoilValue(preloaderReadyState);
  return ready ? children : null;
}
