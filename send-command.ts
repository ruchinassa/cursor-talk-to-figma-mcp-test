import WebSocket from 'ws';

const WS_URL = 'ws://localhost:3055';
const CHANNEL = process.argv[2] || 'test-channel';
const COMMAND = process.argv[3] || 'create_text';
const TEXT = process.argv[4] || 'Hello';
const FONTSIZE = parseInt(process.argv[5]) || 32;

const ws = new WebSocket(WS_URL);

function generateId() {
  return Math.random().toString(36).substring(2, 15);
}

ws.on('open', () => {
  console.log('✅ Connected to WebSocket server');
  
  // Join channel
  const joinId = generateId();
  ws.send(JSON.stringify({
    id: joinId,
    type: 'join',
    channel: CHANNEL
  }));
  
  setTimeout(() => {
    // Send create text command
    const cmdId = generateId();
    ws.send(JSON.stringify({
      id: cmdId,
      type: 'message',
      channel: CHANNEL,
      message: {
        id: cmdId,
        command: COMMAND,
        params: {
          text: TEXT,
          x: 100,
          y: 100,
          fontSize: FONTSIZE,
          fontName: { family: 'Inter', style: 'Bold' },
          commandId: cmdId
        }
      }
    }));
    console.log(`🚀 Sent command: ${COMMAND} to channel: ${CHANNEL}`);
  }, 1000);
  
  // Close after 5 seconds
  setTimeout(() => {
    ws.close();
    process.exit(0);
  }, 5000);
});

ws.on('message', (data) => {
  console.log('📨 Response:', data.toString());
});

ws.on('error', (error) => {
  console.error('❌ Error:', error.message);
});

ws.on('close', () => {
  console.log('🔌 Disconnected');
});
