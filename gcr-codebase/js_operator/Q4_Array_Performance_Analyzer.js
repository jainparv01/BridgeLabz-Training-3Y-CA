// Q4. Array Performance Analyzer

// Generate 8 random integer scores from 30 through 100 (inclusive).
const scores = Array.from(
    { length: 8 },
    () => Math.floor(Math.random() * 71) + 30
);

const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);
const totalScore = scores.reduce((sum, score) => sum + score, 0);
const averageScore = totalScore / scores.length;
const passedScores = scores.filter(score => score >= 50);
const passedCount = passedScores.length;

// map() creates a readable list with each student's result.
const studentResults = scores.map((score, index) =>
    `Student ${index + 1}: ${score} - ${score >= 50 ? "Pass" : "Fail"}`
);

console.log(`
Array Performance Summary
-------------------------
Scores: ${scores.join(", ")}
${studentResults.join("\n")}
Highest score: ${highestScore}
Lowest score: ${lowestScore}
Average score: ${averageScore.toFixed(2)}
Students passed (>= 50): ${passedCount} out of ${scores.length}
`);
