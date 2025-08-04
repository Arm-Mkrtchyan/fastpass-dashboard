type IsFunction<T> = T extends {
  type: 'function'
  name: string
  outputs: Array<{ internalType: 'bytes32' }>
}
  ? false
  : T extends { type: 'function'; name: string }
    ? true
    : false

type args =
  | readonly [`0x${string}`, `0x${string}`]
  | readonly [`0x${string}`]
  | readonly [`0x${string}`, bigint, bigint]
  | readonly [`0x${string}`, `0x${string}`, bigint]
  | readonly [`0x${string}`, `0x${string}`, `0x${string}`]
  | readonly [`0x${string}`, `0x${string}`, `0x${string}`, bigint]
  | readonly any[]
  | any[]

type ExtractFunctionNames<T extends args> = {
  [K in keyof T]: T[K] extends { type: 'function'; name: infer N }
    ? IsFunction<T[K]> extends true
      ? N extends string // Ensure N is a string
        ? N
        : never
      : never
    : never
}[number]

