// src/lib/counter-worker.js
// Web Worker – non-blocking, chunked, extremely fast classification

self.onmessage = function (e) {
	if (e.data.cancel) {
		self.postMessage({ cancelled: true });
		return;
	}

	const { text, chunkSize = 20_000_000 } = e.data;
	const MAX = 1_000_000_000;

	if (text.length > MAX) {
		self.postMessage({ error: `Exceeded 1 billion character limit` });
		return;
	}

	const charMap = Object.create(null);

	let totalChars = 0, totalWords = 0, totalSpaces = 0,
		totalLetters = 0, totalDigits = 0, totalPunctuation = 0, totalSpecial = 0;

	let inWord = false;
	let index = 0;
	const length = text.length;

	function classifyChar(char) {
		const cp = char.codePointAt(0);

		// Fast ASCII path (99% of real text)
		if (cp < 128) {
			if ((cp | 32) >= 97 && (cp | 32) <= 122) return 'letter';
			if (cp >= 48 && cp <= 57) return 'digit';
			if (cp === 32 || (cp >= 9 && cp <= 13) || cp === 160) return 'space';
			if (cp >= 33 && cp <= 126) return 'punctuation';
			return 'special';
		}

		// Common extended scripts (Latin, Greek, Cyrillic, etc.)
		if (
			(cp >= 0xA0 && cp <= 0x2FF) ||
			(cp >= 0x370 && cp <= 0x3FF) ||
			(cp >= 0x400 && cp <= 0x4FF) ||
			(cp >= 0x1E00 && cp <= 0x1FFF) ||
			(cp >= 0x2C60 && cp <= 0x2C7F)
		) return 'letter';

		if ((cp >= 0x660 && cp <= 0x669) || (cp >= 0x6F0 && cp <= 0x6F9)) return 'digit';

		// Rare fallback (only hits exotic chars)
		const s = String.fromCodePoint(cp);
		if (/\p{L}/u.test(s)) return 'letter';
		if (/\p{N}/u.test(s)) return 'digit';
		if (/\p{P}/u.test(s)) return 'punctuation';
		if (/\s/u.test(s)) return 'space';

		return 'special';
	}

	function processChunk() {
		const end = Math.min(index + chunkSize, length);

		for (; index < end; ) {
			const cp = text.codePointAt(index);
			const char = String.fromCodePoint(cp);
			index += char.length;

			totalChars++;
			charMap[char] = (charMap[char] || 0) + 1;

			const type = classifyChar(char);

			if (type === 'letter') totalLetters++;
			else if (type === 'digit') totalDigits++;
			else if (type === 'punctuation') totalPunctuation++;
			else if (type === 'space') totalSpaces++;
			else totalSpecial++;

			// Word boundary (exact match to counter-engine.js)
			const isWhitespace = type === 'space';
			if (isWhitespace) {
				if (inWord) {
					totalWords++;
					inWord = false;
				}
			} else {
				inWord = true;
			}
		}

		self.postMessage({
			progress: Math.round((index / length) * 100),
			totalChars
		});

		if (index < length) {
			setTimeout(processChunk, 0); // yield to keep UI responsive
		} else {
			if (inWord) totalWords++;

			self.postMessage({
				done: true,
				result: {
					totalChars,
					totalWords,
					totalSpaces,
					totalLetters,
					totalDigits,
					totalPunctuation,
					totalSpecial,
					charMap,
					uniqueCount: Object.keys(charMap).length
				}
			});
		}
	}

	processChunk();
};