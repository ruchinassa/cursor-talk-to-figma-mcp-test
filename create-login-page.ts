import WebSocket from 'ws';

const WS_URL = 'ws://localhost:3055';
const CHANNEL = '64u5lmqs';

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
    setTimeout(resolve, 300);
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

  console.log('📱 Step 1: Creating Main Frame (400x600)...');
  const frameWidth = 400;
  const frameHeight = 600;
  const centerX = 0;
  const centerY = 0;

  // Main background frame
  await sendCommand('create_frame', {
    name: 'Login Page',
    width: frameWidth,
    height: frameHeight,
    x: centerX,
    y: centerY,
    backgroundColor: '#FFFFFF'
  });

  console.log('🏢 Step 2: Adding Logo...');
  // Logo circle
  await sendCommand('create_ellipse', {
    name: 'Logo',
    width: 60,
    height: 60,
    x: centerX + 170,
    y: centerY + 60,
    fillColor: '#3B82F6'
  });

  // Brand name
  await sendCommand('create_text', {
    text: 'YourBrand',
    x: centerX + 148,
    y: centerY + 135,
    fontSize: 24,
    fontName: { family: 'Inter', style: 'Bold' }
  });

  console.log('📝 Step 3: Adding Form Title...');
  await sendCommand('create_text', {
    text: 'Welcome Back',
    x: centerX + 120,
    y: centerY + 190,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  await sendCommand('create_text', {
    text: 'Sign in to your account',
    x: centerX + 130,
    y: centerY + 218,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  console.log('📧 Step 4: Creating Email Input...');
  // Email label
  await sendCommand('create_text', {
    text: 'Email',
    x: centerX + 50,
    y: centerY + 260,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  // Email input field
  await sendCommand('create_rectangle', {
    name: 'Email Input',
    width: 300,
    height: 44,
    x: centerX + 50,
    y: centerY + 280,
    fillColor: '#F9FAFB',
    strokeColor: '#E5E7EB',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: 'Enter your email',
    x: centerX + 66,
    y: centerY + 292,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  console.log('🔒 Step 5: Creating Password Input...');
  // Password label
  await sendCommand('create_text', {
    text: 'Password',
    x: centerX + 50,
    y: centerY + 340,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  // Password input field
  await sendCommand('create_rectangle', {
    name: 'Password Input',
    width: 300,
    height: 44,
    x: centerX + 50,
    y: centerY + 360,
    fillColor: '#F9FAFB',
    strokeColor: '#E5E7EB',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: '••••••••',
    x: centerX + 66,
    y: centerY + 372,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  console.log('🔗 Step 6: Adding Forgot Password Link...');
  await sendCommand('create_text', {
    text: 'Forgot password?',
    x: centerX + 240,
    y: centerY + 418,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  console.log('🔘 Step 7: Creating Login Button...');
  // Login button
  await sendCommand('create_rectangle', {
    name: 'Login Button',
    width: 300,
    height: 44,
    x: centerX + 50,
    y: centerY + 460,
    fillColor: '#3B82F6',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: 'Sign In',
    x: centerX + 178,
    y: centerY + 472,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  console.log('📱 Step 8: Adding Footer Text...');
  await sendCommand('create_text', {
    text: "Don't have an account?",
    x: centerX + 120,
    y: centerY + 530,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  await sendCommand('create_text', {
    text: 'Sign up',
    x: centerX + 255,
    y: centerY + 530,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  console.log('\n✨ Login Page Created Successfully!');
  console.log('📊 Summary:');
  console.log('  ✅ Logo at top');
  console.log('  ✅ Email input field');
  console.log('  ✅ Password input field');
  console.log('  ✅ Forgot password link');
  console.log('  ✅ Login button');
  console.log('  ✅ Sign up link');
  console.log('\n📍 Check your Figma file on channel: z92taw2m');
  
  setTimeout(() => {
    ws.close();
    process.exit(0);
  }, 2000);
});

ws.on('message', (data) => {
  try {
    const msg = JSON.parse(data.toString());
    if (msg.type === 'system') {
      console.log('✓', msg.message);
    }
  } catch (e) {}
});

ws.on('error', (error) => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});

ws.on('close', () => {
  console.log('\n👋 Connection closed');
});
