export const escapeHtml = (value: string) =>
	value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const TOKEN =
	/(\/\/.*$|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|if|else|for|while|new|await|async|export|import|from|of|in|true|false|null|undefined|class|extends|this|throw)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_$][\w$]*)(?=\s*\()/gm;

const TOKEN_CLASSES = ['text-subtle', 'text-salmon', 'text-indigo', 'text-orange', 'text-green'];

export function highlight(source: string): string {
	let html = '';
	let cursor = 0;

	for (const match of source.matchAll(TOKEN)) {
		const index = match.index ?? 0;
		html += escapeHtml(source.slice(cursor, index));
		const group = match.slice(1).findIndex((part) => part !== undefined);
		html += `<span class="${TOKEN_CLASSES[group]}">${escapeHtml(match[0])}</span>`;
		cursor = index + match[0].length;
	}

	return html + escapeHtml(source.slice(cursor));
}

export function wrap(text: string, width = 52): string[] {
	const lines: string[] = [];

	for (const paragraph of text.trim().split('\n')) {
		let line = '';
		for (const word of paragraph.split(/\s+/).filter(Boolean)) {
			if (line && `${line} ${word}`.length > width) {
				lines.push(line);
				line = word;
			} else {
				line = line ? `${line} ${word}` : word;
			}
		}
		lines.push(line);
	}

	return lines;
}

export const docComment = (title: string, body: string): string[] => [
	'/**',
	` * ${title}`,
	...wrap(body).map((line) => (line ? ` * ${line}` : ' *')),
	' */',
];
