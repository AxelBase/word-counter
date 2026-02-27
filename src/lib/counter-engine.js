// src/lib/counter-engine.js
// ★ EXTREME PRECISION COUNTER ENGINE ★
// Used for small inputs or testing. Worker uses identical logic.

const MAX_CHAR_LIMIT = 1_000_000_000;

/**
 * Ultra-accurate counter (matches SRS FR2 exactly)
 * - True Unicode code-point iteration
 * - Streaming whitespace word detection (no regex split)
 * - O(n) time, minimal memory
 */
export function countEverything(input) {
	if (typeof input !== 'string' || input.length === 0) {
		return { totalChars: 0, totalWords: 0, charMap: Object.create(null), uniqueCount: 0 };
	}

	if (input.length > MAX_CHAR_LIMIT) {
		throw new Error(`Input exceeds hard limit of ${MAX_CHAR_LIMIT.toLocaleString()} characters.`);
	}

	const charMap = Object.create(null);
	let totalChars = 0;
	let totalWords = 0;
	let inWord = false;

	for (const char of input) {
		totalChars++;
		charMap[char] = (charMap[char] || 0) + 1;

		const isWhitespace =
			char === ' ' || char === '\n' || char === '\r' || char === '\t' ||
			char === '\f' || char === '\v' || char === '\u00A0';

		if (isWhitespace) {
			if (inWord) {
				totalWords++;
				inWord = false;
			}
		} else {
			inWord = true;
		}
	}

	if (inWord) totalWords++;

	return {
		totalChars,
		totalWords,
		charMap,
		uniqueCount: Object.keys(charMap).length
	};
}