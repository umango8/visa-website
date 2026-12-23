const expApprox = (t: number): number => 1 / (1 + t + 0.48 * t * t + 0.235 * t * t * t);

type DampableTarget = Record<string, any> & {
  __damp?: Record<string, number>;
};

export function damp(
  target: DampableTarget,
  prop: string,
  to: number,
  smoothTime = 0.25,
  delta = 0.01,
  maxSpeed = Infinity,
  easing: (t: number) => number = expApprox,
  eps = 0.001
): boolean {
  const velKey = `velocity_${prop}`;
  if (target.__damp === undefined) target.__damp = {};
  if (target.__damp[velKey] === undefined) target.__damp[velKey] = 0;

  if (Math.abs(target[prop] - to) <= eps) {
    target[prop] = to;
    return false;
  }

  const st = Math.max(1e-4, smoothTime);
  const omega = 2 / st;
  const x = omega * delta;
  const exp = easing(x);

  let change = target[prop] - to;
  const originalTo = to;
  const maxChange = maxSpeed * st;
  change = Math.min(Math.max(change, -maxChange), maxChange);
  to = target[prop] - change;

  const temp = (target.__damp[velKey] + omega * change) * delta;
  target.__damp[velKey] = (target.__damp[velKey] - omega * temp) * exp;
  let output = to + (change + temp) * exp;

  if (originalTo - target[prop] > 0 === output > originalTo) {
    output = originalTo;
    target.__damp[velKey] = (output - originalTo) / delta;
  }

  target[prop] = output;
  return true;
}
