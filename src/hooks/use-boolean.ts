import { useCallback, useState } from 'react';

export default function useBoolean(initial = false) {
  const [value, setValue] = useState(initial);
  const onTrue = useCallback(() => setValue(true), []);
  const onFalse = useCallback(() => setValue(false), []);
  const onToggle = useCallback(() => setValue((prev) => !prev), []);
  return { value, onTrue, onFalse, onToggle };
}
