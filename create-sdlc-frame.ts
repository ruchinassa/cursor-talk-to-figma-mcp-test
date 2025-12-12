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
    setTimeout(resolve, 350);
  });
}

ws.on('open', async () => {
  console.log('🎨 Creating SDLC Portal Dashboard (Desktop Frame 1440x900)...\n');
  
  const joinId = generateId();
  ws.send(JSON.stringify({
    id: joinId,
    type: 'join',
    channel: CHANNEL
  }));
  
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('📐 Step 1: Main Desktop Frame...');
  await sendCommand('create_frame', {
    name: 'SDLC Portal - Desktop',
    width: 1440,
    height: 900,
    x: 0,
    y: 0,
    backgroundColor: '#F8FAFC'
  });

  console.log('🎯 Step 2: Header (64px)...');
  await sendCommand('create_frame', {
    name: 'Header',
    width: 1440,
    height: 64,
    x: 0,
    y: 0,
    backgroundColor: '#FFFFFF'
  });

  await sendCommand('create_rectangle', {
    name: 'Header Border',
    width: 1440,
    height: 1,
    x: 0,
    y: 63,
    fillColor: '#E5E7EB'
  });

  // Logo
  await sendCommand('create_rectangle', {
    name: 'Ignis Logo',
    width: 35,
    height: 35,
    x: 16,
    y: 14,
    fillColor: '#3B82F6',
    cornerRadius: 6
  });

  await sendCommand('create_text', {
    text: 'SDLC Portal',
    x: 63,
    y: 22,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // Bell notification
  await sendCommand('create_ellipse', {
    name: 'Bell Background',
    width: 40,
    height: 40,
    x: 1310,
    y: 12,
    fillColor: '#F3F4F6'
  });

  await sendCommand('create_ellipse', {
    name: 'Notification Dot',
    width: 6,
    height: 6,
    x: 1342,
    y: 14,
    fillColor: '#EF4444'
  });

  // User avatar
  await sendCommand('create_ellipse', {
    name: 'User Avatar',
    width: 40,
    height: 40,
    x: 1374,
    y: 12,
    fillColor: '#3B82F6'
  });

  await sendCommand('create_text', {
    text: 'Alicia Keys',
    x: 1422,
    y: 16,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  await sendCommand('create_text', {
    text: 'Product Manager',
    x: 1422,
    y: 32,
    fontSize: 11,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  console.log('📋 Step 3: Section Header...');
  await sendCommand('create_text', {
    text: 'Project Workspace',
    x: 32,
    y: 96,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  await sendCommand('create_text', {
    text: 'A centralized view to track existing projects and manage workflow',
    x: 32,
    y: 124,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Search box
  await sendCommand('create_rectangle', {
    name: 'Search Box',
    width: 256,
    height: 40,
    x: 1072,
    y: 100,
    fillColor: '#FFFFFF',
    strokeColor: '#D1D5DB',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: '🔍 Search projects...',
    x: 1088,
    y: 112,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // New button
  await sendCommand('create_rectangle', {
    name: 'New Project Button',
    width: 120,
    height: 40,
    x: 1344,
    y: 100,
    fillColor: '#3B82F6',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: '+ New',
    x: 1380,
    y: 112,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  console.log('🗂️ Step 4: Project Cards (6 cards, 3x2 grid)...');
  
  const cards = [
    { title: 'E-commerce Platform', desc: 'Complete redesign with modern UI/UX', status: 'In Progress', color: '#DBEAFE' },
    { title: 'Mobile App Redesign', desc: 'New mobile app with improved UX', status: 'Planning', color: '#FEF3C7' },
    { title: 'API Integration', desc: 'Backend API and integrations', status: 'Active', color: '#DBEAFE' },
    { title: 'Dashboard Analytics', desc: 'Real-time analytics dashboard', status: 'Review', color: '#E9D5FF' },
    { title: 'Payment Gateway', desc: 'Secure payment processing', status: 'In Progress', color: '#DBEAFE' },
    { title: 'Authentication', desc: 'Multi-factor authentication', status: 'Completed', color: '#D1FAE5' }
  ];

  const cardW = 448;
  const cardH = 200;
  const gap = 20;
  const startX = 32;
  const startY = 180;

  for (let i = 0; i < 6; i++) {
    const row = Math.floor(i / 3);
    const col = i % 3;
    const x = startX + col * (cardW + gap);
    const y = startY + row * (cardH + gap);
    const card = cards[i];

    console.log(`  Card ${i + 1}: ${card.title}`);

    await sendCommand('create_rectangle', {
      name: `Card ${i + 1}`,
      width: cardW,
      height: cardH,
      x: x,
      y: y,
      fillColor: '#FFFFFF',
      strokeColor: '#E5E7EB',
      cornerRadius: 8
    });

    await sendCommand('create_text', {
      text: card.title,
      x: x + 20,
      y: y + 20,
      fontSize: 16,
      fontName: { family: 'Inter', style: 'Medium' }
    });

    await sendCommand('create_text', {
      text: '→',
      x: x + cardW - 40,
      y: y + 20,
      fontSize: 14,
      fontName: { family: 'Inter', style: 'Regular' }
    });

    await sendCommand('create_text', {
      text: card.desc,
      x: x + 20,
      y: y + 52,
      fontSize: 12,
      fontName: { family: 'Inter', style: 'Regular' }
    });

    await sendCommand('create_text', {
      text: 'Type: Greenfield',
      x: x + 20,
      y: y + 100,
      fontSize: 12,
      fontName: { family: 'Inter', style: 'Regular' }
    });

    await sendCommand('create_rectangle', {
      name: `Badge ${i + 1}`,
      width: 100,
      height: 24,
      x: x + 20,
      y: y + 160,
      fillColor: card.color,
      cornerRadius: 12
    });

    await sendCommand('create_text', {
      text: card.status,
      x: x + 34,
      y: y + 166,
      fontSize: 12,
      fontName: { family: 'Inter', style: 'Medium' }
    });

    await sendCommand('create_text', {
      text: `Updated ${i + 2}h ago`,
      x: x + cardW - 130,
      y: y + 166,
      fontSize: 12,
      fontName: { family: 'Inter', style: 'Regular' }
    });
  }

  console.log('\n✨ SDLC Portal Dashboard Created!');
  console.log('📊 Components:');
  console.log('  ✅ Header with logo, bell, user');
  console.log('  ✅ Section header with search');
  console.log('  ✅ 6 project cards in grid');
  console.log('\n📍 Check Figma on channel: 64u5lmqs');
  
  setTimeout(() => {
    ws.close();
    process.exit(0);
  }, 2000);
});

ws.on('error', (error) => {
  console.error('❌ Error:', error.message);
  process.exit(1);
});
