/** Database ids are BigInt, which JSON cannot hold. */
export function plain<T>(value: T): unknown {
  return JSON.parse(JSON.stringify(value, (_, v) => (typeof v === "bigint" ? Number(v) : v)));
}
