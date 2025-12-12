# ✅ Setup Complete: Send Content/Prompts to Figma

## What I've Created for You

### 📖 Documentation Files

1. **QUICKSTART.md** - 3-step guide to get started immediately
2. **USAGE_GUIDE.md** - Complete reference of all 40+ available commands
3. **test-client.ts** - Working example client that sends commands to Figma

### 🛠️ Code Updates

1. **Fixed DTS Build Error** - Updated `tsup.config.ts` and `package.json`
2. **Added test script** - `npm run test:client` for quick testing

## 🚀 How to Send Prompts to Figma (Quick Version)

### Terminal 1: Start WebSocket Server
```powershell
npm run socket
```

### Terminal 2: Connect Figma Plugin
1. Open Figma Desktop
2. Plugins → Development → Import plugin from manifest
3. Select: `src/cursor_mcp_plugin/manifest.json`
4. Run the plugin
5. Enter channel: `test-channel`
6. Click "Connect"

### Terminal 3: Send Commands
```powershell
npm run test:client
```

Watch as rectangles and text appear in your Figma file! 🎨

## 💡 What You Can Do Now

### Option 1: Use the Test Client (Recommended for Testing)
```powershell
npm run test:client
```
Automatically sends example commands to create shapes and text in Figma.

### Option 2: Use with Cursor/Claude Desktop (AI-Powered)
Once your MCP server is configured in Cursor, just type:
```
"Create a blue button with rounded corners in Figma at position 100,100"
```

The AI will automatically:
1. Connect to the WebSocket server
2. Join the appropriate channel
3. Send the create commands to Figma
4. Return the results

### Option 3: Custom Integration
Use the WebSocket API directly in your own code:

```typescript
import WebSocket from 'ws';

const ws = new WebSocket('ws://localhost:3055');

// 1. Join channel
ws.send(JSON.stringify({
  id: 'unique-id-1',
  type: 'join',
  channel: 'my-channel'
}));

// 2. Send command
ws.send(JSON.stringify({
  id: 'unique-id-2',
  type: 'message',
  channel: 'my-channel',
  message: {
    id: 'unique-id-2',
    command: 'create_text',
    params: {
      text: 'Hello Figma!',
      x: 100,
      y: 100,
      fontSize: 24
    }
  }
}));
```

## 📝 Available Commands (40+ Total)

### Create Elements
- `create_rectangle` - Create rectangles
- `create_ellipse` - Create circles/ellipses
- `create_frame` - Create frames/containers
- `create_text` - Create text elements

### Modify Elements
- `set_fill_color` - Change colors
- `set_text_content` - Update text
- `move_node` - Reposition elements
- `resize_node` - Resize elements
- `clone_node` - Duplicate elements
- `delete_node` - Remove elements

### Get Information
- `get_document_info` - Get document details
- `get_selection` - Get selected nodes
- `get_node_info` - Get node properties
- `read_my_design` - Read entire design

### Advanced
- `export_node_as_image` - Export to PNG/SVG
- `set_instance_overrides` - Modify component instances
- `create_component` - Create reusable components

See **USAGE_GUIDE.md** for complete list and examples.

## 🔍 Architecture Overview

```
Your Code/Cursor
      ↓
MCP Server (server.ts)
      ↓
WebSocket Server (socket.ts) :3055
      ↓
Figma Plugin
      ↓
Figma Canvas
```

## ⚡ Quick Examples

### Example 1: Create a Button
```typescript
// Create frame
{ command: 'create_frame', params: { width: 120, height: 40, backgroundColor: '#007AFF' } }

// Add text
{ command: 'create_text', params: { text: 'Click Me', fontSize: 16 } }
```

### Example 2: Modify Selection
```typescript
// Get what's selected
{ command: 'get_selection' }

// Change its color
{ command: 'set_fill_color', params: { nodeId: '123:456', color: '#FF0000' } }
```

### Example 3: Export Design
```typescript
{ command: 'export_node_as_image', params: { nodeId: '123:456', format: 'PNG' } }
```

## 🎯 Next Steps

1. ✅ **Test the setup** - Run `npm run test:client`
2. 📖 **Read QUICKSTART.md** - Detailed 3-step guide
3. 📚 **Read USAGE_GUIDE.md** - Complete command reference
4. 🔧 **Customize test-client.ts** - Add your own commands
5. 🤖 **Use with AI** - Integrate with Cursor/Claude Desktop

## ⚠️ Troubleshooting

**Build errors?**
- ✅ Already fixed! DTS generation now uses TypeScript compiler

**Can't connect?**
- Ensure WebSocket server is running on port 3055
- Check Figma plugin is connected to same channel

**No response?**
- Verify both are in the same channel
- Check console logs in both terminals

## 📞 Need Help?

Check these files:
- **QUICKSTART.md** - Step-by-step setup guide
- **USAGE_GUIDE.md** - Complete command reference and examples
- **test-client.ts** - Working example code

Happy designing! 🎨✨
