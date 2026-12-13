# Multi-Language Programming Challenges

A set of 50 progressive programming challenges designed to be solved in **any of 13 languages**:
Ada, Assembly, BASIC, COBOL, Forth, Fortran, Lisp, Logo, Lua, Pascal, Pseudocode, Python, Scheme.

## How to Use

- Pick a challenge. Pick a language. Write code. Run it.
- The **Expected Output** is always visible — this is an honor system, not an auto-grader.
- Compare your output to the expected output visually. If it matches, mark it done.
- Try the same challenge in a different language for extra credit.
- Challenges with `stdin` have that input fed automatically when you click Run.

## Tiers

| Tier | Challenges | Theme |
|------|-----------|-------|
| 🟢 1 | 1–10 | Universal Basics |
| 🔵 2 | 11–20 | Control & Structure |
| 🟡 3 | 21–30 | Data & Collections |
| 🟠 4 | 31–40 | Recursion & Algorithms |
| 🔴 5 | 41–50 | Language Appreciation |

---

## 🟢 Tier 1 — Universal Basics

---

### Challenge 1 — Hello, World!

Write a program that prints exactly one line.

```
Expected Output:
Hello, World!
```

> **Language note:** Every language has its own syntax — `DISPLAY` in COBOL, `PRINT` in BASIC,
> `(display ...)` in Scheme, `say` in Logo, `Put_Line` in Ada.
> This challenge is about getting the language running.

---

### Challenge 2 — Personal Greeting

Read a name from stdin and print a greeting.

```
stdin: Alice

Expected Output:
Hello, Alice!
```

---

### Challenge 3 — Four Operations

Read two integers from stdin (one per line). Print the results of all four arithmetic operations.

```
stdin:
14
28

Expected Output:
14 + 28 = 42
14 - 28 = -14
14 * 28 = 392
14 / 28 = 0.5
```

> **Language note:** Integer division rounding varies by language — close enough is fine on the
> honor system. The key is showing all four operations.

---

### Challenge 4 — FizzBuzz

For numbers 1 through 30: print `Fizz` if divisible by 3, `Buzz` if divisible by 5,
`FizzBuzz` if both, otherwise the number. One item per line.

```
Expected Output:
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
16
17
Fizz
19
Buzz
Fizz
22
23
Fizz
Buzz
26
Fizz
28
29
FizzBuzz
```

---

### Challenge 5 — Sum 1 to N

Calculate the sum of all integers from 1 to 100 using a loop (not the formula).

```
Expected Output:
The sum of 1 to 100 is 5050
```

---

### Challenge 6 — Fibonacci Sequence

Print the first 10 Fibonacci numbers, space-separated on one line.

```
Expected Output:
1 1 2 3 5 8 13 21 34 55
```

---

### Challenge 7 — Factorial

Calculate 10! using a loop.

```
Expected Output:
10! = 3628800
```

---

### Challenge 8 — Reverse a String

Reverse the string `Hello, World!` without using a built-in reverse function.

```
Expected Output:
!dlroW ,olleH
```

> **Language note:** Work with a character array or buffer in Assembly and COBOL.

---

### Challenge 9 — Count Vowels

Count the vowels (a, e, i, o, u — case insensitive) in:
`The quick brown fox jumps over the lazy dog`

```
Expected Output:
Vowels: 11
```

---

### Challenge 10 — Temperature Table

Convert these Celsius values to Fahrenheit: -40, 0, 20, 37, 100.
Formula: `F = C × 9/5 + 32`

```
Expected Output:
-40 C = -40.0 F
0 C = 32.0 F
20 C = 68.0 F
37 C = 98.6 F
100 C = 212.0 F
```

---

## 🔵 Tier 2 — Control & Structure

---

### Challenge 11 — Multiplication Table

Print the 12×12 multiplication table. Each row is 12 numbers separated by spaces.

```
Expected Output:
1 2 3 4 5 6 7 8 9 10 11 12
2 4 6 8 10 12 14 16 18 20 22 24
3 6 9 12 15 18 21 24 27 30 33 36
4 8 12 16 20 24 28 32 36 40 44 48
5 10 15 20 25 30 35 40 45 50 55 60
6 12 18 24 30 36 42 48 54 60 66 72
7 14 21 28 35 42 49 56 63 70 77 84
8 16 24 32 40 48 56 64 72 80 88 96
9 18 27 36 45 54 63 72 81 90 99 108
10 20 30 40 50 60 70 80 90 100 110 120
11 22 33 44 55 66 77 88 99 110 121 132
12 24 36 48 60 72 84 96 108 120 132 144
```

---

### Challenge 12 — Countdown

Count down from 10 to 1, one number per line, then print `Blast off!`

```
Expected Output:
10
9
8
7
6
5
4
3
2
1
Blast off!
```

---

### Challenge 13 — Prime Numbers

Print all prime numbers up to 50, space-separated.
Implement the primality check yourself — no library functions.

```
Expected Output:
2 3 5 7 11 13 17 19 23 29 31 37 41 43 47
```

---

### Challenge 14 — Greatest Common Divisor

Find the GCD of two pairs using the Euclidean algorithm.

```
Expected Output:
GCD(48, 18) = 6
GCD(100, 75) = 25
```

---

### Challenge 15 — Power Without Operator

Calculate these powers using only a loop — no `**`, `^`, or `pow()` built-in.

```
Expected Output:
2^10 = 1024
3^5 = 243
5^4 = 625
```

---

### Challenge 16 — Star Triangle

Print a right-aligned triangle of stars with height 7.

```
Expected Output:
      *
     **
    ***
   ****
  *****
 ******
*******
```

---

### Challenge 17 — Palindrome Checker

Check whether each of these is a palindrome: `12321`, `12345`, `racecar`, `hello`

```
Expected Output:
12321 is a palindrome
12345 is not a palindrome
racecar is a palindrome
hello is not a palindrome
```

---

### Challenge 18 — Diamond Pattern

Print a diamond with a maximum width of 9 stars.

```
Expected Output:
    *
   ***
  *****
 *******
*********
 *******
  *****
   ***
    *
```

---

### Challenge 19 — Sum of Digits

Calculate the sum of all digits of the number `9876543210`.

```
Expected Output:
Sum of digits of 9876543210 = 45
```

---

### Challenge 20 — Number to Words

Convert the numbers 1 through 12 to their English word equivalents.

```
Expected Output:
1 = one
2 = two
3 = three
4 = four
5 = five
6 = six
7 = seven
8 = eight
9 = nine
10 = ten
11 = eleven
12 = twelve
```

---

## 🟡 Tier 3 — Data & Collections

---

### Challenge 21 — Bubble Sort

Sort this list using bubble sort — implement the algorithm yourself, no library sort:
`[64, 34, 25, 12, 22, 11, 90]`

```
Expected Output:
Unsorted: 64 34 25 12 22 11 90
Sorted:   11 12 22 25 34 64 90
```

---

### Challenge 22 — Min, Max, and Average

Find the minimum, maximum, and average of `[4, 8, 15, 16, 23, 42]`
without using built-in min/max functions.

```
Expected Output:
Min: 4
Max: 42
Average: 18.0
```

---

### Challenge 23 — Word Frequency

Count the frequency of each word in: `to be or not to be that is the question`
Print results in alphabetical order.

```
Expected Output:
be: 2
is: 1
not: 1
or: 1
question: 1
that: 1
the: 1
to: 2
```

---

### Challenge 24 — Remove Duplicates

Remove duplicates from `[4, 7, 2, 4, 9, 7, 1, 2, 8]` while preserving the
original order of first appearances.

```
Expected Output:
4 7 2 9 1 8
```

---

### Challenge 25 — Stack

Implement a stack from scratch. Push the numbers 1 through 5. Pop twice. Show the top.

```
Expected Output:
Stack after pushing 1 to 5: 1 2 3 4 5
Popped: 5
Popped: 4
Top of stack: 3
Stack now: 1 2 3
```

---

### Challenge 26 — Binary Search

Implement binary search. Search for `7` and for `6` in the sorted list:
`[1, 3, 5, 7, 9, 11, 13, 15]`

```
Expected Output:
7 found at index 3
6 not found
```

---

### Challenge 27 — Caesar Cipher

Encode `Hello, World!` with ROT13 (shift of 13). Then decode it back.
Non-letters are unchanged.

```
Expected Output:
Encoded: Uryyb, Jbeyq!
Decoded: Hello, World!
```

---

### Challenge 28 — Queue

Implement a queue from scratch. Enqueue `A`, `B`, `C`, `D`. Dequeue twice. Show the front.

```
Expected Output:
Queue after enqueuing A B C D: A B C D
Dequeued: A
Dequeued: B
Front of queue: C
Queue now: C D
```

---

### Challenge 29 — Merge Sorted Lists

Merge `[1, 3, 5, 7, 9]` and `[2, 4, 6, 8, 10]` into one sorted list
without using a sort function.

```
Expected Output:
1 2 3 4 5 6 7 8 9 10
```

---

### Challenge 30 — Run-Length Encoding

Encode the string `AAABBBCCDDDDEE` using run-length encoding, then decode it back.

```
Expected Output:
Encoded: 3A3B2C4D2E
Decoded: AAABBBCCDDDDEE
```

---

## 🟠 Tier 4 — Recursion & Algorithms

---

### Challenge 31 — Towers of Hanoi

Print the moves to solve Towers of Hanoi for 3 disks,
moving from peg A to peg C using B as helper.

```
Expected Output:
Move disk 1 from A to C
Move disk 2 from A to B
Move disk 1 from C to B
Move disk 3 from A to C
Move disk 1 from B to A
Move disk 2 from B to C
Move disk 1 from A to C
```

---

### Challenge 32 — Pascal's Triangle

Print Pascal's Triangle for 8 rows.

```
Expected Output:
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
1 5 10 10 5 1
1 6 15 20 15 6 1
1 7 21 35 35 21 7 1
```

---

### Challenge 33 — Permutations

Print all permutations of the string `ABC` in lexicographic (alphabetical) order.

```
Expected Output:
ABC
ACB
BAC
BCA
CAB
CBA
```

---

### Challenge 34 — Roman Numerals — Decode

Convert these Roman numerals to integers: `XIV`, `XLII`, `MCMXCIX`, `MMXXVI`

```
Expected Output:
XIV = 14
XLII = 42
MCMXCIX = 1999
MMXXVI = 2026
```

---

### Challenge 35 — Roman Numerals — Encode

Convert these integers to Roman numerals: `14`, `42`, `1999`, `2026`

```
Expected Output:
14 = XIV
42 = XLII
1999 = MCMXCIX
2026 = MMXXVI
```

---

### Challenge 36 — Merge Sort

Sort `[38, 27, 43, 3, 9, 82, 10]` using a recursive merge sort implementation.

```
Expected Output:
Unsorted: 38 27 43 3 9 82 10
Sorted: 3 9 10 27 38 43 82
```

---

### Challenge 37 — Longest Common Substring

Find the longest common contiguous substring of `HELLO WORLD` and `WORLD PEACE`.

```
Expected Output:
Longest common substring: "WORLD" (length 5)
```

---

### Challenge 38 — Expression Evaluator

Implement an arithmetic expression evaluator with correct operator precedence
(+, -, *, /) and parentheses. Evaluate these three expressions:

```
Expected Output:
2 + 3 * 4 = 14
10 - 2 * 3 + 1 = 5
(8 + 2) * 5 = 50
```

> **Language note:** This is a genuine recursive descent parsing challenge in every language.

---

### Challenge 39 — Flatten Nested Structure

Given a nested structure equivalent to `[1, [2, [3, 4], 5], [6, 7], 8]`,
print all values in order. Represent nesting however your language allows
(nested arrays, recursive calls, linked structures).

```
Expected Output:
1 2 3 4 5 6 7 8
```

---

### Challenge 40 — Perfect Numbers

A perfect number equals the sum of its proper divisors.
Find all perfect numbers up to 1000.

```
Expected Output:
Perfect numbers up to 1000:
6
28
496
```

---

## 🔴 Tier 5 — Language Appreciation

---

### Challenge 41 — Spiral Matrix

Fill a 5×5 grid with numbers 1–25 in clockwise spiral order, then print it.

```
Expected Output:
 1  2  3  4  5
16 17 18 19  6
15 24 25 20  7
14 23 22 21  8
13 12 11 10  9
```

> **Language note:** Natural in Python and Lua. Awkward in Forth and Assembly.
> Logo users: try it as a drawn spiral instead!

---

### Challenge 42 — Fibonacci with Memoization

Compute `fib(35)` using memoization or dynamic programming.
Naive recursion will be too slow in most languages.

```
Expected Output:
fib(35) = 9227465
```

> **Language note:** Natural in Scheme (memoize macro) and Python (dict/lru_cache).
> Interesting contrast: Lisp's elegant memoization vs. an explicit hashtable in Pascal or Ada.

---

### Challenge 43 — Higher-Order Functions from Scratch

Implement `map`, `filter`, and `reduce/fold` yourself — no built-ins.
Apply them to `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]`:
- **map:** multiply each by 2
- **filter:** keep only even numbers
- **reduce:** sum all elements

```
Expected Output:
Map (double):  2 4 6 8 10 12 14 16 18 20
Filter (even): 2 4 6 8 10
Reduce (sum):  55
```

> **Language note:** Natural in Scheme and Lisp. A genuine struggle in COBOL and Assembly.
> The contrast is the whole point.

---

### Challenge 44 — RPN Calculator

Implement a Reverse Polish Notation calculator.
Evaluate: `5 1 2 + 4 * + 3 -`

Stack trace: 5→[5], 1→[5,1], 2→[5,1,2], +→[5,3], 4→[5,3,4], \*→[5,12], +→[17], 3→[17,3], -→[14]

```
Expected Output:
Result: 14
```

> **Language note:** Natural in Forth — it literally IS RPN. Every other language is imitating it.
> This challenge exists to make Forth users feel at home and everyone else appreciate why Forth is strange.

---

### Challenge 45 — Matrix Multiplication

Multiply matrix A (2×3) by matrix B (3×2):

```
A = [[1, 2, 3],    B = [[ 7,  8],
     [4, 5, 6]]         [ 9, 10],
                        [11, 12]]
```

```
Expected Output:
58 64
139 154
```

> **Language note:** Natural in Fortran (designed for numerical array work).
> Notice how array handling differs dramatically across languages.

---

### Challenge 46 — Linked List

Implement a singly linked list from scratch. Insert nodes 1 through 5.
Print the list. Reverse it in-place. Print again.

```
Expected Output:
List:     1 -> 2 -> 3 -> 4 -> 5 -> NULL
Reversed: 5 -> 4 -> 3 -> 2 -> 1 -> NULL
```

> **Language note:** Natural in Pascal (pointers) and Ada. In Lisp, cons cells ARE linked lists.
> Painful in COBOL and Fortran — that's the lesson.

---

### Challenge 47 — Mini Lisp Evaluator

Parse and evaluate these S-expressions (prefix notation arithmetic).
Implement a parser — don't use `eval`.

```
Expected Output:
(+ 1 2) = 3
(* 3 4) = 12
(+ (* 2 3) (- 10 4)) = 12
```

> **Language note:** In Lisp/Scheme, `eval` makes this one line — but write the parser anyway!
> For every other language, this is an exercise in recursive descent parsing.

---

### Challenge 48 — Binary Tree Traversal

Build this binary tree and print all three traversals:

```
     4
    / \
   2   6
  / \ / \
 1  3 5  7
```

```
Expected Output:
Preorder:  4 2 1 3 6 5 7
Inorder:   1 2 3 4 5 6 7
Postorder: 1 3 2 5 7 6 4
```

> **Language note:** Natural in Lisp (a tree is a list of lists), Scheme, Python.
> Requires explicit struct/record definitions in Pascal, Ada, and COBOL.

---

### Challenge 49 — Formatted Business Report

Generate this formatted report from hardcoded data. Commission is 10% of sales.

```
Expected Output:
================================
   QUARTERLY SALES REPORT
================================
NAME            SALES  COMMISSION
--------------------------------
Alice         5000.00      500.00
Bob           3200.00      320.00
Carol         7800.00      780.00
--------------------------------
TOTAL        16000.00     1600.00
================================
```

> **Language note:** Natural in COBOL — this is literally what it was invented for.
> Straightforward in Fortran. Surprisingly verbose in Lisp and Scheme.
> A real reminder that "right tool for the job" means something.

---

### Challenge 50 — Quine

Write a program that prints its own complete source code — exactly, character for character.
This is called a quine.

```
Expected Output:
[Your program's own source code]
```

> **Language note:** There is no single expected output — it's different for every language
> and every solution. The honor system is everything: does your program's output match
> what you typed? A Python quine is 1–2 lines. A COBOL quine is a minor feat of engineering.
> A Lisp quine is a philosophical statement. This is the ultimate language-appreciation challenge.

---

*All expected outputs verified with Python. Computed values: vowels=11, digit sum=45,
fib(35)=9227465, RPN result=14, matrix=[[58,64],[139,154]], perfect numbers=6/28/496,
ROT13("Hello, World!")="Uryyb, Jbeyq!"*

