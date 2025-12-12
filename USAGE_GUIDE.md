# How to Send Content/Prompts to Figma

This guide shows you how to interact with your Figma MCP server to send commands and content to Figma.

## Prerequisites

1. **Start the WebSocket server:**
   ```powershell
   npm run socket
   ```
   This starts the WebSocket server on port 3055.

2. **Install and run the Figma plugin:**
   - Open Figma
   - Go to Plugins → Development → Import plugin from manifest
   - Select `src/cursor_mcp_plugin/manifest.json`
   - Run the plugin and connect it to your WebSocket server

3. **Start the MCP server:**
   ```powershell
   npm run build
   npm start
   ```

## Available Commands

Your MCP server has the following tools available:

### 📋 **Document & Selection**
- `join_channel` - Join a WebSocket channel to communicate with Figma
- `get_document_info` - Get information about the current Figma document
- `get_selection` - Get currently selected nodes
- `read_my_design` - Read the entire design structure
- `get_node_info` - Get detailed info about a specific node
- `get_nodes_info` - Get info about multiple nodes

### ✏️ **Create Elements**
- `create_rectangle` - Create a rectangle
- `create_ellipse` - Create an ellipse
- `create_frame` - Create a frame
- `create_text` - Create text element

### 🎨 **Styling**
- `set_fill_color` - Set fill color of a node
- `set_stroke_color` - Set stroke color
- `get_styles` - Get available styles

### 🔧 **Modify Elements**
- `set_text_content` - Update text content
- `move_node` - Move a node to new position
- `clone_node` - Clone/duplicate a node
- `resize_node` - Resize a node
- `delete_node` - Delete a node
- `delete_multiple_nodes` - Delete multiple nodes

### 📤 **Export**
- `export_node_as_image` - Export node as PNG/JPG/SVG

## Usage Examples

### Example 1: Create a Simple Text Element

```typescript
// 1. Join a channel (e.g., "my-design-channel")
// 2. Create text
{
  tool: "create_text",
  params: {
    text: "Hello from MCP!",
    x: 100,
    y: 100,
    fontSize: 32,
    fontName: { family: "Inter", style: "Regular" }
  }
}
```

### Example 2: Create a Styled Rectangle

```typescript
// Create a rectangle
{
  tool: "create_rectangle",
  params: {
    width: 200,
    height: 100,
    x: 50,
    y: 50,
    fillColor: "#FF5733"
  }
}
```

### Example 3: Get Current Selection and Modify It

```typescript
// 1. Get selection
{
  tool: "get_selection"
}

// 2. Use the returned nodeId to modify
{
  tool: "set_fill_color",
  params: {
    nodeId: "123:456",  // From get_selection result
    color: "#00FF00"
  }
}
```

### Example 4: Create a Complete UI Component

```typescript
// 1. Create a frame
{
  tool: "create_frame",
  params: {
    name: "Button",
    width: 120,
    height: 40,
    x: 200,
    y: 200,
    backgroundColor: "#007AFF",
    cornerRadius: 8
  }
}

// 2. Add text inside (you'll need the frame's nodeId)
{
  tool: "create_text",
  params: {
    text: "Click Me",
    x: 230,
    y: 210,
    fontSize: 16,
    fontName: { family: "Inter", style: "Medium" }
  }
}
```

## Using with Cursor/Claude

When using this MCP server with Cursor or Claude Desktop, you can send natural language prompts like:

```
"Create a blue rectangle 300x200 at position 100,100 in Figma"

"Get the current selection and change its color to red"

"Create a button component with rounded corners and centered text"

"Export the selected node as a PNG image"
```

The AI will automatically:
1. Join the appropriate channel
2. Use the correct MCP tools
3. Send commands to Figma
4. Return the results

## Channel System

Your setup uses a channel-based WebSocket system:
- Each client (MCP server and Figma plugin) must join the same channel
- Use `join_channel` with a channel name (e.g., "my-project")
- Multiple clients can be in the same channel
- Messages are broadcast to all clients in the channel

## Troubleshooting

**Connection Issues:**
- Ensure WebSocket server is running (`npm run socket`)
- Check that Figma plugin is connected
- Verify both are using the same channel name

**Command Timeout:**
- Commands timeout after 30 seconds
- For large operations, the plugin sends progress updates

**No Response:**
- Check that you've joined a channel first
- Verify the WebSocket connection in the Figma plugin UI
- Check the console logs in both terminal and Figma plugin
