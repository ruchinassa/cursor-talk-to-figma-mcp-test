import WebSocket from 'ws';

const WS_URL = 'ws://localhost:3055';
const CHANNEL = 'z92taw2m';

const ws = new WebSocket(WS_URL);

function generateId() {
  return Math.random().toString(36).substring(2, 15);
}

async function sendCommand(command: string, params: any) {
  return new Promise((resolve) => {
    const cmdId = generateId();
    ws.send(JSON.stringify({
      id: cmdId,
      type: 'message',
      channel: CHANNEL,
      message: {
        id: cmdId,
        command: command,
        params: {
          ...params,
          commandId: cmdId
        }
      }
    }));
    setTimeout(resolve, 400);
  });
}

ws.on('open', async () => {
  console.log('🎨 Creating Modern Login Page...\n');
  
  // Join channel
  const joinId = generateId();
  ws.send(JSON.stringify({
    id: joinId,
    type: 'join',
    channel: CHANNEL
  }));
  
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Main container (centered login card)
  const centerX = 420;
  const centerY = 150;
  const cardWidth = 400;
  const cardHeight = 520;

  console.log('📱 Creating login card container...');
  
  // Background
  await sendCommand('create_frame', {
    name: 'Login Page',
    width: 1200,
    height: 800,
    x: 0,
    y: 0,
    backgroundColor: '#F8FAFC'
  });

  // Login card
  await sendCommand('create_rectangle', {
    name: 'Login Card',
    width: cardWidth,
    height: cardHeight,
    x: centerX,
    y: centerY,
    fillColor: '#FFFFFF',
    cornerRadius: 16
  });

  // Logo placeholder
  console.log('🎯 Adding logo...');
  await sendCommand('create_ellipse', {
    name: 'Logo',
    width: 60,
    height: 60,
    x: centerX + (cardWidth / 2) - 30,
    y: centerY + 40,
    fillColor: '#3B82F6'
  });

  // Title
  await sendCommand('create_text', {
    text: 'Welcome Back',
    x: centerX + (cardWidth / 2) - 80,
    y: centerY + 120,
    fontSize: 24,
    fontName: { family: 'Inter', style: 'Bold' }
  });

  // Subtitle
  await sendCommand('create_text', {
    text: 'Sign in to continue',
    x: centerX + (cardWidth / 2) - 65,
    y: centerY + 152,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Email label
  console.log('📧 Creating email field...');
  await sendCommand('create_text', {
    text: 'Email',
    x: centerX + 40,
    y: centerY + 200,
    fontSize: 13,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  // Email input
  await sendCommand('create_rectangle', {
    name: 'Email Input',
    width: 320,
    height: 48,
    x: centerX + 40,
    y: centerY + 220,
    fillColor: '#F9FAFB',
    strokeColor: '#E5E7EB',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: 'your.email@example.com',
    x: centerX + 56,
    y: centerY + 234,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Password label
  console.log('🔒 Creating password field...');
  await sendCommand('create_text', {
    text: 'Password',
    x: centerX + 40,
    y: centerY + 288,
    fontSize: 13,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  // Password input
  await sendCommand('create_rectangle', {
    name: 'Password Input',
    width: 320,
    height: 48,
    x: centerX + 40,
    y: centerY + 308,
    fillColor: '#F9FAFB',
    strokeColor: '#E5E7EB',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: '••••••••',
    x: centerX + 56,
    y: centerY + 322,
    fontSize: 16,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Forgot password link
  console.log('🔗 Adding forgot password link...');
  await sendCommand('create_text', {
    text: 'Forgot password?',
    x: centerX + 260,
    y: centerY + 368,
    fontSize: 13,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  // Login button
  console.log('🎯 Creating login button...');
  await sendCommand('create_rectangle', {
    name: 'Login Button',
    width: 320,
    height: 48,
    x: centerX + 40,
    y: centerY + 408,
    fillColor: '#3B82F6',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: 'Sign In',
    x: centerX + (cardWidth / 2) - 30,
    y: centerY + 422,
    fontSize: 15,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  console.log('\n✅ Login page created successfully!');
  console.log('📍 Check your Figma file on channel: z92taw2m');
  
  setTimeout(() => {
    ws.close();
    process.exit(0);
  }, 2000);
});

ws.on('message', (data) => {
  try {
    const msg = JSON.parse(data.toString());
    if (msg.type === 'broadcast' && msg.message.result) {
      console.log('✓ Element created');
    }
  } catch (e) {}
});

ws.on('error', (error) => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});

ws.on('close', () => {
  console.log('👋 Done!');
});
