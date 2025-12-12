import WebSocket from 'ws';

const WS_URL = 'ws://localhost:3055';
const CHANNEL = 'gtta5n4y';

const ws = new WebSocket(WS_URL);
let commandQueue: Array<{command: string, params: any}> = [];
let isProcessing = false;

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
  console.log('🎨 Creating SDLC Portal Dashboard Design...\n');
  
  // Join channel
  const joinId = generateId();
  ws.send(JSON.stringify({
    id: joinId,
    type: 'join',
    channel: CHANNEL
  }));
  
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('📐 Step 1: Creating Main Canvas (1440x900)...');
  await sendCommand('create_frame', {
    name: 'SDLC Portal - Dashboard',
    width: 1440,
    height: 900,
    x: 0,
    y: 0,
    backgroundColor: '#F8FAFC'
  });

  console.log('🎯 Step 2: Building Header (64px)...');
  // Header container
  await sendCommand('create_frame', {
    name: 'Header',
    width: 1440,
    height: 64,
    x: 0,
    y: 0,
    backgroundColor: '#FFFFFF'
  });

  // Header bottom border
  await sendCommand('create_rectangle', {
    name: 'Header Border',
    width: 1440,
    height: 1,
    x: 0,
    y: 63,
    fillColor: '#E5E7EB'
  });

  // Logo (Ignis brand color)
  await sendCommand('create_rectangle', {
    name: 'Ignis Logo',
    width: 35,
    height: 35,
    x: 16,
    y: 14,
    fillColor: '#3B82F6',
    cornerRadius: 6
  });

  // Logo text
  await sendCommand('create_text', {
    text: 'SDLC Portal',
    x: 63,
    y: 22,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // Notification bell container
  await sendCommand('create_ellipse', {
    name: 'Bell Background',
    width: 40,
    height: 40,
    x: 1310,
    y: 12,
    fillColor: '#F3F4F6'
  });

  // Notification dot
  await sendCommand('create_ellipse', {
    name: 'Notification Dot',
    width: 8,
    height: 8,
    x: 1340,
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

  // User name
  await sendCommand('create_text', {
    text: 'Alicia Keys',
    x: 1422,
    y: 16,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // User role
  await sendCommand('create_text', {
    text: 'Product Manager',
    x: 1422,
    y: 32,
    fontSize: 11,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  console.log('📋 Step 3: Creating Section Header...');
  // Section title
  await sendCommand('create_text', {
    text: 'Project Workspace',
    x: 32,
    y: 96,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // Section subtitle
  await sendCommand('create_text', {
    text: 'A centralized view to track existing projects and manage your workflow',
    x: 32,
    y: 124,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Search box
  await sendCommand('create_rectangle', {
    name: 'Search Input',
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

  // New Project button (gradient effect with solid color)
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
    text: '+ New Project',
    x: 1364,
    y: 112,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  console.log('🗂️ Step 4: Creating Project Cards Grid (6 cards)...');
  
  const cardData = [
    { title: 'E-commerce Platform', desc: 'Complete redesign of the platform with modern UI/UX', type: 'Greenfield', status: 'In Progress', statusColor: '#DBEAFE', time: '2 hours ago' },
    { title: 'Mobile App Redesign', desc: 'New mobile application with improved user experience', type: 'Enhancement', status: 'Planning', statusColor: '#FEF3C7', time: '5 hours ago' },
    { title: 'API Integration', desc: 'Backend API development and third-party integrations', type: 'Development', status: 'Active', statusColor: '#DBEAFE', time: '1 day ago' },
    { title: 'Dashboard Analytics', desc: 'Real-time analytics dashboard with data visualization', type: 'Feature', status: 'Review', statusColor: '#E9D5FF', time: '2 days ago' },
    { title: 'Payment Gateway', desc: 'Secure payment processing system integration', type: 'Critical', status: 'In Progress', statusColor: '#DBEAFE', time: '3 days ago' },
    { title: 'User Authentication', desc: 'Enhanced security with multi-factor authentication', type: 'Security', status: 'Completed', statusColor: '#D1FAE5', time: '1 week ago' }
  ];

  const cardWidth = 448;
  const cardHeight = 200;
  const gap = 20;
  const startX = 32;
  const startY = 180;

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const idx = row * 3 + col;
      if (idx >= cardData.length) break;
      
      const card = cardData[idx];
      const x = startX + col * (cardWidth + gap);
      const y = startY + row * (cardHeight + gap);

      console.log(`  Creating Card ${idx + 1}: ${card.title}`);

      // Card background
      await sendCommand('create_rectangle', {
        name: `Card ${idx + 1} Background`,
        width: cardWidth,
        height: cardHeight,
        x: x,
        y: y,
        fillColor: '#FFFFFF',
        strokeColor: '#E5E7EB',
        cornerRadius: 8
      });

      // Card title
      await sendCommand('create_text', {
        text: card.title,
        x: x + 20,
        y: y + 20,
        fontSize: 16,
        fontName: { family: 'Inter', style: 'Medium' }
      });

      // Arrow icon (using →)
      await sendCommand('create_text', {
        text: '→',
        x: x + cardWidth - 40,
        y: y + 20,
        fontSize: 14,
        fontName: { family: 'Inter', style: 'Regular' }
      });

      // Description
      await sendCommand('create_text', {
        text: card.desc,
        x: x + 20,
        y: y + 52,
        fontSize: 12,
        fontName: { family: 'Inter', style: 'Regular' }
      });

      // Type label
      await sendCommand('create_text', {
        text: `Type: ${card.type}`,
        x: x + 20,
        y: y + 100,
        fontSize: 12,
        fontName: { family: 'Inter', style: 'Regular' }
      });

      // Status badge
      await sendCommand('create_rectangle', {
        name: `Status Badge ${idx + 1}`,
        width: 100,
        height: 24,
        x: x + 20,
        y: y + 160,
        fillColor: card.statusColor,
        cornerRadius: 12
      });

      // Status text
      await sendCommand('create_text', {
        text: card.status,
        x: x + 36,
        y: y + 166,
        fontSize: 12,
        fontName: { family: 'Inter', style: 'Medium' }
      });

      // Timestamp
      await sendCommand('create_text', {
        text: `Updated ${card.time}`,
        x: x + cardWidth - 140,
        y: y + 166,
        fontSize: 12,
        fontName: { family: 'Inter', style: 'Regular' }
      });
    }
  }

  console.log('\n🎨 Step 5: Creating Modal (Create New Project)...');
  const modalX = 464; // Center: (1440 - 512) / 2
  const modalY = 200;

  // Modal backdrop (semi-transparent)
  await sendCommand('create_rectangle', {
    name: 'Modal Backdrop',
    width: 1440,
    height: 900,
    x: 0,
    y: 0,
    fillColor: '#00000099', // Black with 60% opacity
    opacity: 0.6
  });

  // Modal container
  await sendCommand('create_rectangle', {
    name: 'Modal Container',
    width: 512,
    height: 500,
    x: modalX,
    y: modalY,
    fillColor: '#FFFFFF',
    cornerRadius: 16
  });

  // Modal header gradient background
  await sendCommand('create_rectangle', {
    name: 'Modal Header BG',
    width: 512,
    height: 80,
    x: modalX,
    y: modalY,
    fillColor: '#EFF6FF', // Light blue tint
    cornerRadius: 16
  });

  // Modal title
  await sendCommand('create_text', {
    text: 'Create New Project',
    x: modalX + 32,
    y: modalY + 24,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'Bold' }
  });

  // Modal subtitle
  await sendCommand('create_text', {
    text: 'Start your journey with a new project',
    x: modalX + 32,
    y: modalY + 52,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Close button
  await sendCommand('create_rectangle', {
    name: 'Close Button',
    width: 32,
    height: 32,
    x: modalX + 456,
    y: modalY + 24,
    fillColor: '#F3F4F6',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: '×',
    x: modalX + 466,
    y: modalY + 26,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Form labels and inputs
  await sendCommand('create_text', {
    text: 'Project Name *',
    x: modalX + 32,
    y: modalY + 116,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // Input field
  await sendCommand('create_rectangle', {
    name: 'Name Input',
    width: 448,
    height: 48,
    x: modalX + 32,
    y: modalY + 140,
    fillColor: '#FFFFFF',
    strokeColor: '#D1D5DB',
    cornerRadius: 12
  });

  await sendCommand('create_text', {
    text: '📁 e.g., E-commerce Platform',
    x: modalX + 48,
    y: modalY + 152,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Description label
  await sendCommand('create_text', {
    text: 'Description *',
    x: modalX + 32,
    y: modalY + 212,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // Description textarea
  await sendCommand('create_rectangle', {
    name: 'Description Input',
    width: 448,
    height: 96,
    x: modalX + 32,
    y: modalY + 236,
    fillColor: '#FFFFFF',
    strokeColor: '#D1D5DB',
    cornerRadius: 12
  });

  await sendCommand('create_text', {
    text: '≡ Describe your project goals...',
    x: modalX + 48,
    y: modalY + 248,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Helper text
  await sendCommand('create_text', {
    text: 'ℹ Provide a clear description to help your team',
    x: modalX + 32,
    y: modalY + 344,
    fontSize: 11,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // Footer buttons background
  await sendCommand('create_rectangle', {
    name: 'Modal Footer',
    width: 512,
    height: 68,
    x: modalX,
    y: modalY + 432,
    fillColor: '#F9FAFB',
    cornerRadius: 16
  });

  // Cancel button
  await sendCommand('create_rectangle', {
    name: 'Cancel Button',
    width: 100,
    height: 40,
    x: modalX + 288,
    y: modalY + 446,
    fillColor: '#FFFFFF',
    strokeColor: '#D1D5DB',
    cornerRadius: 12
  });

  await sendCommand('create_text', {
    text: 'Cancel',
    x: modalX + 316,
    y: modalY + 458,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  // Create button
  await sendCommand('create_rectangle', {
    name: 'Create Button',
    width: 100,
    height: 40,
    x: modalX + 400,
    y: modalY + 446,
    fillColor: '#3B82F6',
    cornerRadius: 12
  });

  await sendCommand('create_text', {
    text: '✓ Create',
    x: modalX + 426,
    y: modalY + 458,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  console.log('\n✨ Step 6: Creating Empty State Frame...');
  const emptyX = 672; // Center of 1440
  const emptyY = 400;

  // Empty state icon background
  await sendCommand('create_ellipse', {
    name: 'Empty Icon BG',
    width: 96,
    height: 96,
    x: emptyX - 48,
    y: emptyY,
    fillColor: '#EFF6FF'
  });

  await sendCommand('create_text', {
    text: '📁',
    x: emptyX - 20,
    y: emptyY + 20,
    fontSize: 48,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  await sendCommand('create_text', {
    text: 'No Projects Yet',
    x: emptyX - 80,
    y: emptyY + 120,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  await sendCommand('create_text', {
    text: 'Create your first project to get started',
    x: emptyX - 140,
    y: emptyY + 148,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  await sendCommand('create_rectangle', {
    name: 'CTA Button',
    width: 220,
    height: 48,
    x: emptyX - 110,
    y: emptyY + 184,
    fillColor: '#3B82F6',
    cornerRadius: 8
  });

  await sendCommand('create_text', {
    text: '+ Create Your First Project',
    x: emptyX - 90,
    y: emptyY + 198,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Medium' }
  });

  console.log('\n🎉 SDLC Portal Dashboard Created Successfully!');
  console.log('📊 Summary:');
  console.log('  ✅ Main canvas (1440x900)');
  console.log('  ✅ Header with logo, bell, user info');
  console.log('  ✅ Section header with search & CTA');
  console.log('  ✅ 6 project cards with details');
  console.log('  ✅ Create project modal');
  console.log('  ✅ Empty state design');
  console.log('\n📍 Check your Figma file on channel: w7x4x5ik');
  
  setTimeout(() => {
    ws.close();
    process.exit(0);
  }, 3000);
});

ws.on('message', (data) => {
  try {
    const msg = JSON.parse(data.toString());
    if (msg.type === 'system') {
      console.log('✓ System:', msg.message);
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
