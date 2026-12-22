import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext): void {
	context.subscriptions.push(
		vscode.commands.registerCommand('regothest.selectTheme', async () => {
			await vscode.commands.executeCommand('workbench.action.selectTheme');
		})
	);
}

export function deactivate(): void {}
