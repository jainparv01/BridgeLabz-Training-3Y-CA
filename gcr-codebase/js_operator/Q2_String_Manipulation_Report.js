// Q2. String Manipulation Report

// Original product title contains extra spaces and mixed casing.
const productName = " wireless headphones PRO ";

// Trim spaces, convert to lowercase, capitalize each word, and join.
const lowerCaseName = productName.trim().toLowerCase();
const capitalizedName = lowerCaseName
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

// Replace "Pro" with the required phrase.
const cleanedTitle = capitalizedName.replace("Pro", "Pro Edition");

console.log(`Cleaned product title: ${cleanedTitle}`);
console.log(`Title length: ${cleanedTitle.length} characters`);
