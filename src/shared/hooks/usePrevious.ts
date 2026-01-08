import { useRef, useEffect } from 'react';

export const useHasChanged= (val: any) => {
  const prevVal = usePrevious(val)
  return prevVal !== val
}

export const usePrevious = (value: any) => {
  const ref = useRef(value);

  useEffect(() => {
    ref.current = value;
  });

  return ref.current;
}
