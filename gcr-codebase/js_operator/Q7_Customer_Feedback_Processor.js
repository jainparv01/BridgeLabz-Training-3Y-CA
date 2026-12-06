// Q7. Customer Feedback Processor

const feedback = "Great product! Fast delivery and amazing sound quality!";

// split() separates the feedback into words; filter() ignores empty entries.
const words = feedback.trim().split(/\s+/);
const wordCount = words.length;

// Check for negative terms without case sensitivity.
const normalizedFeedback = feedback.toLowerCase();
const containsNegativeWord =
    normalizedFeedback.includes("bad") ||
    normalizedFeedback.includes("poor");

console.log(`Feedback: ${feedback}`);
console.log(`Word count: ${wordCount}`);

if (containsNegativeWord) {
    console.log("Needs Improvement");
} else {
    console.log("Positive Feedback");
}
