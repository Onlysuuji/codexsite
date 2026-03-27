const MULTIPLIER = BigInt("0x5DEECE66D");
const ADDEND = BigInt(11);
const MASK = (BigInt(1) << BigInt(48)) - BigInt(1);

export class JavaRandom {
  private seed = BigInt(0);

  constructor(seed: number | bigint) {
    this.setSeed(seed);
  }

  setSeed(seed: number | bigint) {
    const normalized = BigInt.asIntN(64, BigInt(seed));
    this.seed = (normalized ^ MULTIPLIER) & MASK;
  }

  next(bits: number) {
    this.seed = (this.seed * MULTIPLIER + ADDEND) & MASK;
    return Number(this.seed >> BigInt(48 - bits));
  }

  nextInt(bound: number) {
    if (bound <= 0) {
      throw new Error("bound must be positive");
    }

    if ((bound & -bound) === bound) {
      return Math.floor((bound * this.next(31)) / 0x80000000);
    }

    let bits: number;
    let value: number;

    do {
      bits = this.next(31);
      value = bits % bound;
    } while (bits - value + (bound - 1) < 0);

    return value;
  }

  nextFloat() {
    return this.next(24) / (1 << 24);
  }
}
