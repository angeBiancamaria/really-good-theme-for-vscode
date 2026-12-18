import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
	context.subscriptions.push(
		vscode.commands.registerCommand('really-good-theme-for-vscode.selectTheme', async () => {
			await vscode.commands.executeCommand('workbench.action.selectTheme');
		})
	);
}

export function deactivate(): void {}
