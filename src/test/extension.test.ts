import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as vscode from 'vscode';

const root = path.resolve(__dirname, '../..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

suite('RGTV', () => {
	test('Crimson Protocol is registered and its theme file exists', () => {
		const entry = manifest.contributes.themes.find((theme: { label: string }) => theme.label === 'Crimson Protocol');
		assert.ok(entry);
		assert.equal(entry.uiTheme, 'vs-dark');
		const theme = JSON.parse(fs.readFileSync(path.join(root, entry.path), 'utf8'));
		assert.equal(theme.name, entry.label);
		assert.equal(theme.type, 'dark');
		assert.equal(theme.semanticHighlighting, true);
		assert.ok(theme.tokenColors.length > 0);
		for (const color of Object.values(theme.colors)) {
			assert.match(String(color), /^#[0-9a-f]{6}([0-9a-f]{2})?$/i);
		}
	});

	test('RGTV theme picker command is contributed', async () => {
		const commands = await vscode.commands.getCommands(true);
		assert.ok(commands.includes('really-good-theme-for-vscode.selectTheme'));
	});
});
