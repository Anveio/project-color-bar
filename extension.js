const vscode = require('vscode');
const crypto = require('crypto');
const path = require('path');

/**
 * Generate a consistent color from a string hash
 */
function stringToColor(str) {
    const hash = crypto.createHash('md5').update(str).digest('hex');
    
    // Use first 6 characters of hash for color
    const color = '#' + hash.substring(0, 6);
    
    // Generate a slightly different shade for the inactive state
    const r = parseInt(hash.substring(0, 2), 16);
    const g = parseInt(hash.substring(2, 4), 16);
    const b = parseInt(hash.substring(4, 6), 16);
    
    // Darken for inactive state
    const inactiveColor = '#' + 
        Math.floor(r * 0.7).toString(16).padStart(2, '0') +
        Math.floor(g * 0.7).toString(16).padStart(2, '0') +
        Math.floor(b * 0.7).toString(16).padStart(2, '0');
    
    return { active: color, inactive: inactiveColor };
}

/**
 * Create or update the status bar item with project color
 */
function updateStatusBar(statusBarItem, context) {
    const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
    
    if (workspaceFolder) {
        const folderPath = workspaceFolder.uri.fsPath;
        const folderName = path.basename(folderPath);
        const colors = stringToColor(folderPath);
        
        // Set the text and tooltip
        statusBarItem.text = `$(folder) ${folderName}`;
        statusBarItem.tooltip = `Project: ${folderPath}\nColor: ${colors.active}`;
        
        // Set background color
        statusBarItem.backgroundColor = new vscode.ThemeColor('statusBarItem.prominentBackground');
        
        // Use CSS to set custom color (this is a workaround)
        statusBarItem.backgroundColor = undefined;
        statusBarItem.color = colors.active;
        
        // Show the status bar item
        statusBarItem.show();
        
        // Update workbench colors using workspace configuration
        updateWorkbenchColors(colors);
    } else {
        statusBarItem.hide();
    }
}

/**
 * Update VS Code theme colors for the current workspace
 */
function updateWorkbenchColors(colors) {
    const config = vscode.workspace.getConfiguration();
    
    // Define color customizations
    const colorCustomizations = {
        "statusBar.background": colors.active,
        "statusBar.foreground": "#ffffff",
        "statusBar.noFolderBackground": colors.inactive,
        "statusBar.debuggingBackground": colors.active,
        "statusBarItem.activeBackground": colors.inactive,
        "statusBarItem.hoverBackground": colors.inactive,
        "statusBarItem.prominentBackground": colors.active,
        "statusBarItem.prominentForeground": "#ffffff",
        "statusBarItem.prominentHoverBackground": colors.inactive,
        
        // Optional: Also color the activity bar
        "activityBar.background": colors.active,
        "activityBar.foreground": "#ffffff",
        "activityBar.inactiveForeground": "#ffffffaa",
        "activityBar.border": colors.inactive,
        "activityBarBadge.background": colors.inactive,
        "activityBarBadge.foreground": "#ffffff",
        
        // Optional: Color the title bar (requires window reload)
        "titleBar.activeBackground": colors.active,
        "titleBar.activeForeground": "#ffffff",
        "titleBar.inactiveBackground": colors.inactive,
        "titleBar.inactiveForeground": "#ffffffaa"
    };
    
    // Update the configuration
    config.update('workbench.colorCustomizations', colorCustomizations, vscode.ConfigurationTarget.Workspace);
}

/**
 * Extension activation
 */
function activate(context) {
    console.log('Project Color Bar extension is now active!');
    
    // Create status bar item
    const statusBarItem = vscode.window.createStatusBarItem(
        vscode.StatusBarAlignment.Left,
        100
    );
    
    // Initial update
    updateStatusBar(statusBarItem, context);
    
    // Update when workspace folders change
    const folderChangeDisposable = vscode.workspace.onDidChangeWorkspaceFolders(() => {
        updateStatusBar(statusBarItem, context);
    });
    
    // Register command to manually refresh colors
    const refreshCommand = vscode.commands.registerCommand('projectColorBar.refresh', () => {
        updateStatusBar(statusBarItem, context);
        vscode.window.showInformationMessage('Project colors refreshed!');
    });
    
    // Register command to reset colors
    const resetCommand = vscode.commands.registerCommand('projectColorBar.reset', () => {
        const config = vscode.workspace.getConfiguration();
        config.update('workbench.colorCustomizations', undefined, vscode.ConfigurationTarget.Workspace);
        vscode.window.showInformationMessage('Project colors reset!');
    });
    
    // Add to subscriptions
    context.subscriptions.push(statusBarItem);
    context.subscriptions.push(folderChangeDisposable);
    context.subscriptions.push(refreshCommand);
    context.subscriptions.push(resetCommand);
}

/**
 * Extension deactivation
 */
function deactivate() {
    // Clean up if needed
}

module.exports = {
    activate,
    deactivate
};