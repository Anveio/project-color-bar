# Project Color Bar

This VS Code extension automatically colors your status bar (and optionally activity bar and title bar) based on a hash of your current working directory. Each project gets its own unique color scheme!

## Features

- **Automatic Color Generation**: Each project directory gets a unique, consistent color based on its path
- **Multiple UI Elements**: Colors the status bar, activity bar, and title bar
- **Project Recognition**: Instantly recognize which project you're working on by its color
- **Consistent Colors**: The same project always gets the same color

## Installation

1. Create a new folder for your extension
2. Copy the `extension.js` and `package.json` files into the folder
3. Open the folder in VS Code
4. Run `npm install` to install dependencies
5. Press `F5` to launch a new VS Code window with the extension loaded

To install permanently:
1. Install `vsce` globally: `npm install -g vsce`
2. Package the extension: `vsce package`
3. Install the generated `.vsix` file: `code --install-extension project-color-bar-1.0.0.vsix`

## Commands

- **Project Color Bar: Refresh Colors** - Manually refresh the project colors
- **Project Color Bar: Reset Colors** - Reset all color customizations

## How It Works

The extension:
1. Takes the full path of your current workspace folder
2. Generates an MD5 hash of the path
3. Converts the hash to a hex color
4. Applies this color to various VS Code UI elements

This ensures that:
- Each project gets a unique color
- The color is consistent every time you open the project
- You can quickly identify projects when switching between them

## Configuration

The extension automatically updates your workspace settings with color customizations. These are stored in your workspace's `.vscode/settings.json` file.

## Notes

- Colors are applied at the workspace level, so they won't affect other projects
- The title bar color change may require a window reload to take effect
- You can customize which UI elements get colored through the extension settings