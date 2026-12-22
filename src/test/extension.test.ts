import * as assert from 'node:assert/strict';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as vscode from 'vscode';

const root = path.resolve(__dirname, '../..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

suite('ReGoTheSt', () => {
    test('Crimson Protocol is registered and its theme file exists', () => {
        const entry = manifest.contributes.themes.find(
            (theme: { label: string }) => theme.label === 'Crimson Protocol'
        );

        assert.ok(entry);
        assert.equal(entry.uiTheme, 'vs-dark');

        const theme = JSON.parse(
            fs.readFileSync(path.join(root, entry.path), 'utf8')
        );

        assert.equal(theme.name, entry.label);
        assert.equal(theme.type, 'dark');
        assert.equal(theme.semanticHighlighting, true);
        assert.ok(theme.tokenColors.length > 0);

        for (const color of Object.values(theme.colors)) {
            assert.match(String(color), /^#[0-9a-f]{6}([0-9a-f]{2})?$/i);
        }
    });

    test('ReGoTheSt theme picker command is contributed and registered', async () => {
        const commandId = 'regothest.selectTheme';

        assert.ok(
            manifest.contributes.commands.some(
                (entry: { command: string }) => entry.command === commandId
            ),
            'Theme picker command is missing from package.json'
        );

        const extension = vscode.extensions.all.find(
            ext => ext.packageJSON.name === manifest.name
        );

        assert.ok(extension, 'ReGoTheSt extension was not found');

        await extension.activate();

        assert.ok(extension.isActive, 'ReGoTheSt failed to activate');

        const commands = await vscode.commands.getCommands(true);

        assert.ok(
            commands.includes(commandId),
            'ReGoTheSt theme picker command was not registered'
        );
    });
});
