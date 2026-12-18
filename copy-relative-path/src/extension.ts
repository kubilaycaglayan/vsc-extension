import * as vscode from 'vscode';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
    const disposable = vscode.commands.registerCommand(
        'copyRelativePath.copyActive',
        async (uri?: vscode.Uri) => {
            // When invoked from the editor/title menu, VS Code passes the
            // active editor's URI. Fall back to the active editor otherwise.
            let target: vscode.Uri | undefined = uri;
            if (!target) {
                target = vscode.window.activeTextEditor?.document.uri;
            }
            if (!target) {
                vscode.window.showWarningMessage('Copy Relative Path: no active file.');
                return;
            }
            if (target.scheme !== 'file') {
                vscode.window.showWarningMessage(
                    `Copy Relative Path: cannot compute a relative path for ${target.scheme}: URIs.`
                );
                return;
            }

            const fsPath = target.fsPath;
            const folder = vscode.workspace.getWorkspaceFolder(target);
            let text: string;
            if (folder) {
                let rel = path.relative(folder.uri.fsPath, fsPath);
                // Always use forward slashes, even on Windows.
                rel = rel.split(path.sep).join('/');
                text = rel;
            } else {
                // File is outside any workspace folder: copy the absolute path.
                text = fsPath;
            }

            await vscode.env.clipboard.writeText(text);
            vscode.window.setStatusBarMessage(`Copied: ${text}`);
        }
    );
    context.subscriptions.push(disposable);
}

export function deactivate() {}
