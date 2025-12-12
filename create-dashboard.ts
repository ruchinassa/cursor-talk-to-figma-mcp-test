import WebSocket from 'ws';

const WS_URL = 'ws://localhost:3055';
const CHANNEL = 'w7x4x5ik';

const ws = new WebSocket(WS_URL);

function generateId() {
  return Math.random().toString(36).substring(2, 15);
}

function sendCommand(command: string, params: any) {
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
    console.log(`✅ Sent: ${command}`);
    setTimeout(resolve, 500); // Wait between commands
  });
}

ws.on('open', async () => {
  console.log('🎨 Creating Dashboard Design...\n');
  
  // Join channel
  const joinId = generateId();
  ws.send(JSON.stringify({
    id: joinId,
    type: 'join',
    channel: CHANNEL
  }));
  
  await new Promise(resolve => setTimeout(resolve, 1000));

  // 1. Create main desktop frame (1440x900)
  await sendCommand('create_frame', {
    name: 'Dashboard - Desktop',
    width: 1440,
    height: 900,
    x: 0,
    y: 0,
    backgroundColor: '#F9FAFB'
  });

  // 2. Create Header Frame (sticky)
  await sendCommand('create_frame', {
    name: 'Header',
    width: 1440,
    height: 64,
    x: 0,
    y: 0,
    backgroundColor: '#FFFFFF'
  });

  // 3. Add header border (rectangle at bottom)
  await sendCommand('create_rectangle', {
    name: 'Header Border',
    width: 1440,
    height: 1,
    x: 0,
    y: 63,
    fillColor: '#E5E7EB'
  });

  // 4. Logo placeholder
  await sendCommand('create_rectangle', {
    name: 'Logo Placeholder',
    width: 35,
    height: 35,
    x: 16,
    y: 14,
    fillColor: '#3B82F6',
    cornerRadius: 4
  });

  // 5. Logo text "SDLC Portal"
  await sendCommand('create_text', {
    text: 'SDLC Portal',
    x: 63,
    y: 20,
    fontSize: 20,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // 6. Notification bell icon placeholder
  await sendCommand('create_ellipse', {
    name: 'Bell Icon',
    width: 40,
    height: 40,
    x: 1310,
    y: 12,
    fillColor: '#F3F4F6'
  });

  // 7. Red notification dot
  await sendCommand('create_ellipse', {
    name: 'Notification Dot',
    width: 6,
    height: 6,
    x: 1342,
    y: 14,
    fillColor: '#EF4444'
  });

  // 8. User avatar
  await sendCommand('create_ellipse', {
    name: 'User Avatar',
    width: 40,
    height: 40,
    x: 1374,
    y: 12,
    fillColor: '#3B82F6'
  });

  // 9. User name
  await sendCommand('create_text', {
    text: 'Alicia Keys',
    x: 1422,
    y: 15,
    fontSize: 12,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // 10. User role
  await sendCommand('create_text', {
    text: 'Product Manager',
    x: 1422,
    y: 30,
    fontSize: 11,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // 11. Section Header Frame
  await sendCommand('create_frame', {
    name: 'Section Header',
    width: 1408,
    height: 80,
    x: 16,
    y: 80,
    backgroundColor: 'transparent'
  });

  // 12. Section title
  await sendCommand('create_text', {
    text: 'Project Workspace',
    x: 32,
    y: 96,
    fontSize: 24,
    fontName: { family: 'Inter', style: 'Bold' }
  });

  // 13. Section subtitle
  await sendCommand('create_text', {
    text: 'Manage your software development projects',
    x: 32,
    y: 128,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'Regular' }
  });

  // 14. Search box placeholder
  await sendCommand('create_rectangle', {
    name: 'Search Box',
    width: 200,
    height: 40,
    x: 1100,
    y: 100,
    fillColor: '#FFFFFF',
    cornerRadius: 8
  });

  // 15. New button
  await sendCommand('create_rectangle', {
    name: 'New Button',
    width: 100,
    height: 40,
    x: 1316,
    y: 100,
    fillColor: '#3B82F6',
    cornerRadius: 8
  });

  // 16. Button text
  await sendCommand('create_text', {
    text: '+ New',
    x: 1350,
    y: 110,
    fontSize: 14,
    fontName: { family: 'Inter', style: 'SemiBold' }
  });

  // Create 6 project cards in a grid (3 columns x 2 rows)
  const cardWidth = 448;
  const cardHeight = 200;
  const gap = 20;
  const startX = 32;
  const startY = 180;

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const cardNum = row * 3 + col + 1;
      const x = startX + col * (cardWidth + gap);
      const y = startY + row * (cardHeight + gap);

      // Card background
      await sendCommand('create_rectangle', {
        name: `Card ${cardNum}`,
        width: cardWidth,
        height: cardHeight,
        x: x,
        y: y,
        fillColor: '#FFFFFF',
        cornerRadius: 12
      });

      // Card title
      await sendCommand('create_text', {
        text: `Project ${cardNum}`,
        x: x + 20,
        y: y + 20,
        fontSize: 18,
        fontName: { family: 'Inter', style: 'Bold' }
      });

      // Card description
      await sendCommand('create_text', {
        text: 'Project description goes here...',
        x: x + 20,
        y: y + 50,
        fontSize: 14,
        fontName: { family: 'Inter', style: 'Regular' }
      });

      // Status badge
      await sendCommand('create_rectangle', {
        name: `Badge ${cardNum}`,
        width: 80,
        height: 24,
        x: x + 20,
        y: y + 160,
        fillColor: '#10B981',
        cornerRadius: 12
      });

      // Badge text
      await sendCommand('create_text', {
        text: 'Active',
        x: x + 40,
        y: y + 164,
        fontSize: 12,
        fontName: { family: 'Inter', style: 'Medium' }
      });
    }
  }

  console.log('\n🎉 Dashboard design created successfully!');
  console.log('Check your Figma file on channel: w7x4x5ik');
  
  setTimeout(() => {
    ws.close();
    process.exit(0);
  }, 2000);
});

ws.on('message', (data) => {
  const msg = JSON.parse(data.toString());
  if (msg.type === 'broadcast' && msg.message.result) {
    console.log('✓ Command completed');
  }
});

ws.on('error', (error) => {
  console.error('❌ Error:', error.message);
});
