export interface MathProblem {
  question: string;
  answer: number;
  options: number[];
}

export function generateProblem(difficulty: number = 1): MathProblem {
  const types = ['+', '-'];
  // Primary school math usually stays with addition/subtraction initially
  const op = types[Math.floor(Math.random() * types.length)];
  let a, b, answer;

  const maxVal = difficulty < 5 ? 10 : (difficulty < 10 ? 20 : 50);

  if (op === '+') {
    a = Math.floor(Math.random() * maxVal) + 1;
    b = Math.floor(Math.random() * maxVal) + 1;
    answer = a + b;
  } else {
    // Ensure positive subtraction within a comfortable range
    a = Math.floor(Math.random() * maxVal) + 2;
    b = Math.floor(Math.random() * a);
    answer = a - b;
  }

  const question = `${a} ${op} ${b}`;
  const options = [answer];
  
  while (options.length < 3) {
    const offset = Math.floor(Math.random() * 5) + 1;
    const wrong = Math.random() > 0.5 ? answer + offset : Math.max(0, answer - offset);
    if (!options.includes(wrong)) {
      options.push(wrong);
    }
  }

  return {
    question,
    answer,
    options: options.sort(() => Math.random() - 0.5),
  };
}
