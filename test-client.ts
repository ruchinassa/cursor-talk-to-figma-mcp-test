/**
 * Simple Test Client for Figma MCP
 * This demonstrates how to send commands to Figma via WebSocket
 */

import WebSocket from 'ws';

const WS_URL = 'ws://localhost:3055';
const CHANNEL_NAME = 'test-channel';

let ws: WebSocket;

// Simple prompts/commands to send to Figma
const exampleCommands = [
  {
    name: 'Create Rectangle',
    command: 'create_rectangle',
    params: {
      width: 200,
      height: 150,
      x: 100,
      y: 100,
      fillColor: '#FF6B6B'
    }
  },
  {
    name: 'Create Text',
    command: 'create_text',
    params: {
      text: 'Hello from MCP!',
      x: 100,
      y: 300,
      fontSize: 32,
      fontName: { family: 'Inter', style: 'Bold' }
    }
  },
  {
    name: 'Get Document Info',
    command: 'get_document_info',
    params: {}
  },
  {
    name: 'Get Selection',
    command: 'get_selection',
    params: {}
  }
];

function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

function connectToWebSocket(): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log('🔌 Connecting to WebSocket server...');
    ws = new WebSocket(WS_URL);

    ws.on('open', () => {
      console.log('✅ Connected to WebSocket server');
      resolve();
    });

    ws.on('message', (data: Buffer) => {
      const message = JSON.parse(data.toString());
      console.log('\n📨 Received message:');
      console.log(JSON.stringify(message, null, 2));
    });

    ws.on('error', (error) => {
      console.error('❌ WebSocket error:', error);
      reject(error);
    });

    ws.on('close', () => {
      console.log('🔌 Disconnected from server');
    });
  });
}

function joinChannel(channel: string): Promise<void> {
  return new Promise((resolve) => {
    const id = generateId();
    const joinMessage = {
      id,
      type: 'join',
      channel
    };

    console.log(`\n📢 Joining channel: ${channel}`);
    ws.send(JSON.stringify(joinMessage));

    // Wait a bit for join confirmation
    setTimeout(resolve, 1000);
  });
}

function sendCommand(command: string, params: any = {}): Promise<void> {
  return new Promise((resolve) => {
    const id = generateId();
    const message = {
      id,
      type: 'message',
      channel: CHANNEL_NAME,
      message: {
        id,
        command,
        params: {
          ...params,
          commandId: id
        }
      }
    };

    console.log(`\n🚀 Sending command: ${command}`);
    console.log('Parameters:', JSON.stringify(params, null, 2));
    ws.send(JSON.stringify(message));

    // Wait for response
    setTimeout(resolve, 2000);
  });
}

async function runDemo() {
  try {
    // 1. Connect to WebSocket
    await connectToWebSocket();

    // 2. Join channel
    await joinChannel(CHANNEL_NAME);

    // 3. Send example commands
    console.log('\n' + '='.repeat(50));
    console.log('📝 Sending example commands to Figma...');
    console.log('='.repeat(50));

    for (const example of exampleCommands) {
      console.log(`\n[${example.name}]`);
      await sendCommand(example.command, example.params);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Wait between commands
    }

    console.log('\n✨ Demo complete! Check your Figma file.');
    console.log('\nPress Ctrl+C to exit or wait 10 seconds...');

    // Keep connection open for a bit to receive responses
    setTimeout(() => {
      ws.close();
      process.exit(0);
    }, 10000);

  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Interactive mode
async function interactiveMode() {
  console.log('\n' + '='.repeat(50));
  console.log('🎨 Figma MCP Interactive Client');
  console.log('='.repeat(50));
  console.log('\nAvailable commands:');
  exampleCommands.forEach((cmd, i) => {
    console.log(`  ${i + 1}. ${cmd.name}`);
  });
  console.log('\nStarting in 2 seconds...\n');

  await new Promise(resolve => setTimeout(resolve, 2000));
  await runDemo();
}

// Run based on command line argument
const args = process.argv.slice(2);
const mode = args[0];

if (mode === '--help' || mode === '-h') {
  console.log(`
Usage: bun run test-client.ts [options]

Options:
  --help, -h     Show this help message
  --demo         Run demo mode with example commands
  --custom       Custom mode (implement your own commands)

Examples:
  bun run test-client.ts --demo
  bun run test-client.ts

Note: Make sure the WebSocket server is running (npm run socket)
      and the Figma plugin is connected before running this.
`);
  process.exit(0);
}

// Run interactive mode by default
interactiveMode();
