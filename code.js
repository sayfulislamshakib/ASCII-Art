// This plugin shows a UI, listens for messages from the UI, and creates a text node with the ASCII art.

// 1. Show the UI with an increased height to prevent scrolling in the controls column.
figma.showUI(__html__, { width: 800, height: 820 });

// 2. Listen for messages from the UI.
figma.ui.onmessage = async (msg) => {
  if (msg.type === 'create-ascii') {
    const asciiArt = msg.asciiArt;

    if (!asciiArt) {
      figma.notify('ASCII art string was empty.', { error: true });
      return;
    }

    // 3. Load a monospace font to ensure proper alignment of characters.
    await figma.loadFontAsync({ family: "Roboto Mono", style: "Regular" });

    // 4. Create a new text node in Figma.
    const textNode = figma.createText();
    textNode.fontName = { family: "Roboto Mono", style: "Regular" };
    
    // Set properties for the text node
    textNode.characters = asciiArt;
    textNode.fontSize = 8;
    textNode.lineHeight = { unit: 'PIXELS', value: 8 }; // Tightly packed lines
    textNode.x = figma.viewport.center.x - (textNode.width / 2);
    textNode.y = figma.viewport.center.y - (textNode.height / 2);

    // 5. Add the node to the current page, select it, and zoom to it.
    figma.currentPage.appendChild(textNode);
    figma.currentPage.selection = [textNode];
    figma.viewport.scrollAndZoomIntoView([textNode]);

    // 6. Notify the user that the art was created.
    figma.notify('ASCII art created successfully!');

    // 7. Close the plugin automatically.
    figma.closePlugin();
  }
};