// src/prototypes/number.ts

declare global {
  interface Number {
    toPercent(fractionDigits?: number): string;
  }
}

Number.prototype.toPercent = function (fractionDigits = 2) {
  return ((this as number) * 100).toFixed(fractionDigits) + '%';
};

export {};
