import { useCounter } from '../../hooks/useCounter';

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export function Counter({ target, suffix = '', prefix = '', duration = 2000, className = '' }: CounterProps) {
  const { count, ref } = useCounter(target, duration);

  return (
    <div ref={ref} className={className}>
      <span className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold gradient-text">
        {prefix}{count}{suffix}
      </span>
    </div>
  );
}
