import { PRIME_FACTORS_5 as CALIFORNIA_PRIME_FACTORS } from "../../california/units/math-g5";
import { localCopy } from "./kit";

export const PRIME_FACTORS_5 = localCopy(
  CALIFORNIA_PRIME_FACTORS,
  "va-g5-prime-factors",
  ["5.NS.2", "identifying prime and composite numbers and finding prime factorizations up to 100"],
  [
    ["Which number is prime: 51, 53 or 55?", "53", ["51", "55"], "51 and 55 each have a factor other than 1 and themselves."],
    ["Which number is prime: 87, 91 or 97?", "97", ["87", "91"], "87 = 3 × 29 and 91 = 7 × 13. No prime up to 9 divides 97."],
    ["Which number is composite: 61, 67 or 69?", "69", ["61", "67"], "69 = 3 × 23, so it has more than two factors."],
    ["Which number is composite: 71, 73 or 77?", "77", ["71", "73"], "77 = 7 × 11. Both are factors other than 1 and 77."],
    ["What is the prime factorization of 54?", "2 × 3 × 3 × 3", ["2 × 27", "2 × 3 × 3"], "Split 54 into 2 × 27, then split 27 into three factors of 3."],
    ["What is the prime factorization of 60?", "2 × 2 × 3 × 5", ["6 × 10", "2 × 3 × 5"], "Start with 6 × 10 and split both factors into primes."],
    ["What is the prime factorization of 72?", "2 × 2 × 2 × 3 × 3", ["8 × 9", "2 × 2 × 3 × 3"], "8 = 2 × 2 × 2, and 9 = 3 × 3."],
    ["What is the prime factorization of 84?", "2 × 2 × 3 × 7", ["4 × 21", "2 × 3 × 7"], "4 = 2 × 2, and 21 = 3 × 7."],
    ["What is the prime factorization of 91?", "7 × 13", ["1 × 91", "3 × 31"], "91 = 7 × 13. Both factors are prime."],
    ["What is the prime factorization of 96?", "2 × 2 × 2 × 2 × 2 × 3", ["32 × 3", "2 × 2 × 2 × 2 × 3"], "Split 96 into 32 × 3. There are five factors of 2 in 32."],
    ["What is the prime factorization of 100?", "2 × 2 × 5 × 5", ["10 × 10", "2 × 5 × 5"], "100 = 10 × 10, and each 10 splits into 2 × 5."],
    ["Which prime factor is missing? 98 = 2 × 7 × ?", "7", ["2", "14"], "98 ÷ 14 = 7."],
  ],
  { parentNote: "Recognizing prime and composite numbers and using factor trees to write numbers through 100 as products of prime factors." },
);
