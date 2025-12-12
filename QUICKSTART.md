# Quick Start: Sending Prompts to Figma

This guide shows you how to quickly start sending commands/prompts to Figma.

## 🚀 Quick Start (3 Steps)

### Step 1: Start the WebSocket Server

Open a terminal and run:

```powershell
npm run socket
```

You should see:
```
WebSocket server running on port 3055
```

### Step 2: Connect Figma Plugin

1. Open Figma Desktop App
2. Open any file or create a new file
3. Go to: **Plugins → Development → Import plugin from manifest...**
4. Navigate to: `src/cursor_mcp_plugin/manifest.json`
5. Click **"Import"**
6. Run the plugin from: **Plugins → Development → Cursor MCP Plugin**
7. In the plugin UI:
   - Enter channel name: `test-channel`
   - Click **"Connect to Server"**
   - You should see "Connected" status

### Step 3: Send Commands to Figma

You have **3 options**:

#### **Option A: Use the Test Client (Easiest)**

Open a new terminal and run:

```powershell
npm run test:client
```

This will automatically:
- Connect to the WebSocket server
- Join the `test-channel`
- Send example commands to Figma (create rectangle, text, etc.)
- You'll see the results appear in your Figma file!

#### **Option B: Use Cursor/Claude Desktop with MCP**

If you have Cursor or Claude Desktop configured with your MCP server:

1. Make sure the MCP server is running
2. In Cursor, type prompts like:

```
Join the channel "test-channel" and create a blue rectangle 300x200 in Figma

Get the current selection in Figma and change its color to red

Create a button component with text "Click Me" in Figma
```

The AI will use the MCP tools to send commands to Figma.

#### **Option C: Manually Send WebSocket Messages**

Create your own script:

```typescript
import WebSocket from 'ws';

const ws = new WebSocket('ws://localhost:3055');

ws.on('open', () => {
  // 1. Join channel
  ws.send(JSON.stringify({
    id: '123',
    type: 'join',
    channel: 'test-channel'
  }));

  // 2. Send command after 1 second
  setTimeout(() => {
    ws.send(JSON.stringify({
      id: '456',
      type: 'message',
      channel: 'test-channel',
      message: {
        id: '456',
        command: 'create_rectangle',
        params: {
          width: 200,
          height: 100,
          x: 50,
          y: 50,
          fillColor: '#FF5733'
        }
      }
    }));
  }, 1000);
});

ws.on('message', (data) => {
  console.log('Response:', data.toString());
});
```

## 📝 Example Commands

### Create a Rectangle
```json
{
  "command": "create_rectangle",
  "params": {
    "width": 200,
    "height": 100,
    "x": 50,
    "y": 50,
    "fillColor": "#FF5733"
  }
}
```

### Create Text
```json
{
  "command": "create_text",
  "params": {
    "text": "Hello Figma!",
    "x": 100,
    "y": 200,
    "fontSize": 24,
    "fontName": { "family": "Inter", "style": "Regular" }
  }
}
```

### Get Selection
```json
{
  "command": "get_selection",
  "params": {}
}
```

### Change Fill Color
```json
{
  "command": "set_fill_color",
  "params": {
    "nodeId": "123:456",
    "color": "#00FF00"
  }
}
```

## 🔍 Verify It's Working

1. **WebSocket Server Terminal**: You should see connection logs and message broadcasts
2. **Figma Plugin UI**: Should show "Connected" status and received commands
3. **Figma Canvas**: Elements should appear/update in real-time

## ⚠️ Troubleshooting

**Problem: Plugin can't connect**
- Make sure WebSocket server is running on port 3055
- Check firewall settings
- Try restarting the plugin

**Problem: Commands not executing**
- Verify both plugin and client are in the same channel
- Check the console logs in both terminals
- Make sure you joined the channel before sending commands

**Problem: No response from Figma**
- Ensure Figma plugin is running and visible
- Check the plugin console (right-click → Inspect in Figma)
- Verify the command format is correct

## 🎯 What's Next?

- Check `USAGE_GUIDE.md` for complete command reference
- Modify `test-client.ts` to send your own custom commands
- Integrate with Cursor/Claude Desktop for AI-powered design automation

## 📚 Architecture Overview

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│   Client    │────────▶│  WebSocket Server│◀────────│   Figma     │
│ (Your Code) │  3055   │   (socket.ts)    │  3055   │   Plugin    │
└─────────────┘         └──────────────────┘         └─────────────┘
                                │
                                │
                        ┌───────▼───────┐
                        │  MCP Server   │
                        │  (server.ts)  │
                        └───────────────┘
                                │
                                │
                        ┌───────▼───────┐
                        │ Cursor/Claude │
                        │   Desktop     │
                        └───────────────┘
```

All components communicate through the WebSocket server on port 3055 using channel-based messaging.
