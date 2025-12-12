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
    setTimeout(resolve, 250);
  });
}

ws.on('open', async () => {
  console.log('🎨 Creating Modern Dashboard Design...\n');
  
  const joinId = generateId();
  ws.send(JSON.stringify({
    id: joinId,
    type: 'join',
    channel: CHANNEL
  }));
  
  await new Promise(resolve => setTimeout(resolve, 1000));

  console.log('📐 Creating Canvas (1440x1024)...');
  await sendCommand('create_frame', {
    name: 'Modern Dashboard',
    width: 1440,
    height: 1024,
    x: 0,
    y: 0,
    backgroundColor: '#F5F7FA'
  });

  console.log('📊 Creating 4 KPI Boxes...');
  
  const kpiData = [
    { title: 'Total Revenue', value: '$45,231', change: '+12.5%', icon: '💰', color: '#3B82F6' },
    { title: 'Active Users', value: '8,428', change: '+8.2%', icon: '👥', color: '#10B981' },
    { title: 'Orders', value: '1,234', change: '+23.1%', icon: '📦', color: '#F59E0B' },
    { title: 'Conversion', value: '3.2%', change: '+2.4%', icon: '📈', color: '#8B5CF6' }
  ];

  const kpiWidth = 330;
  const kpiHeight = 140;
  const kpiGap = 20;
  const kpiStartX = 40;
  const kpiStartY = 40;

  for (let i = 0; i < kpiData.length; i++) {
    const kpi = kpiData[i];
    const x = kpiStartX + i * (kpiWidth + kpiGap);
    
    console.log(`  Creating KPI ${i + 1}: ${kpi.title}`);
    
    // KPI Card Background
    await sendCommand('create_rectangle', {
      name: `KPI ${i + 1} Card`,
      width: kpiWidth,
      height: kpiHeight,
      x: x,
      y: kpiStartY,
      fillColor: '#FFFFFF',
      cornerRadius: 16
    });

    // Icon background circle
    await sendCommand('create_ellipse', {
      name: `KPI ${i + 1} Icon BG`,
      width: 56,
      height: 56,
      x: x + 20,
      y: kpiStartY + 20,
      fillColor: kpi.color,
      opacity: 0.1
    });

    // Icon
    await sendCommand('create_text', {
      text: kpi.icon,
      x: x + 36,
      y: kpiStartY + 30,
      fontSize: 28,
      fontName: { family: 'Inter', style: 'Regular' }
    });

    // Title
    await sendCommand('create_text', {
      text: kpi.title,
      x: x + 20,
      y: kpiStartY + 90,
      fontSize: 14,
      fontName: { family: 'Inter', style: 'Medium' }
    });

    // Value
    await sendCommand('create_text', {
      text: kpi.value,
      x: x + 20,
      y: kpiStartY + 110,
      fontSize: 24,
      fontName: { family: 'Inter', style: 'Bold' }
    });

    // Change percentage (positive indicator)
    await sendCommand('create_rectangle', {
      name: `KPI ${i + 1} Change Badge`,
      width: 65,
      height: 24,
      x: x + kpiWidth - 85,
      y: kpiStartY + 113,
      fillColor: '#D1FAE5',
      cornerRadius: 12
    });

    await sendCommand('create_text', {
      text: kpi.change,
      x: x + kpiWidth - 78,
      y: kpiStartY + 118,
      fontSize: 12,
      fontName: { family: 'Inter', style: 'SemiBold' }
    });
  }

  console.log('📈 Creating 4 Chart Containers...');
  
  const chartData = [
    { title: 'Revenue Overview', subtitle: 'Monthly revenue trend', type: 'Line Chart' },
    { title: 'User Analytics', subtitle: 'Active vs new users', type: 'Bar Chart' },
    { title: 'Sales by Category', subtitle: 'Product distribution', type: 'Pie Chart' },
    { title: 'Performance Metrics', subtitle: 'Key indicators', type: 'Area Chart' }
  ];

  const chartWidth = 680;
  const chartHeight = 360;
  const chartGap = 20;
  const chartStartX = 40;
  const chartStartY = 220;

  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const idx = row * 2 + col;
      const chart = chartData[idx];
      const x = chartStartX + col * (chartWidth + chartGap);
      const y = chartStartY + row * (chartHeight + chartGap);

      console.log(`  Creating Chart ${idx + 1}: ${chart.title}`);

      // Chart Card Background
      await sendCommand('create_rectangle', {
        name: `Chart ${idx + 1} Card`,
        width: chartWidth,
        height: chartHeight,
        x: x,
        y: y,
        fillColor: '#FFFFFF',
        cornerRadius: 16
      });

      // Chart Title
      await sendCommand('create_text', {
        text: chart.title,
        x: x + 24,
        y: y + 24,
        fontSize: 18,
        fontName: { family: 'Inter', style: 'SemiBold' }
      });

      // Chart Subtitle
      await sendCommand('create_text', {
        text: chart.subtitle,
        x: x + 24,
        y: y + 48,
        fontSize: 13,
        fontName: { family: 'Inter', style: 'Regular' }
      });

      // Chart visualization area placeholder
      await sendCommand('create_rectangle', {
        name: `Chart ${idx + 1} Viz Area`,
        width: chartWidth - 48,
        height: chartHeight - 120,
        x: x + 24,
        y: y + 80,
        fillColor: '#F9FAFB',
        cornerRadius: 12
      });

      // Chart type label
      await sendCommand('create_text', {
        text: chart.type,
        x: x + chartWidth / 2 - 40,
        y: y + chartHeight / 2 + 20,
        fontSize: 16,
        fontName: { family: 'Inter', style: 'Medium' }
      });

      // Simulate chart data visualization
      if (idx === 0) {
        // Line chart - draw a zigzag line simulation
        const points = [
          { x: x + 60, y: y + 240 },
          { x: x + 160, y: y + 180 },
          { x: x + 260, y: y + 200 },
          { x: x + 360, y: y + 140 },
          { x: x + 460, y: y + 160 },
          { x: x + 560, y: y + 120 }
        ];
        
        for (let p = 0; p < points.length; p++) {
          await sendCommand('create_ellipse', {
            name: `Chart Point ${p}`,
            width: 12,
            height: 12,
            x: points[p].x,
            y: points[p].y,
            fillColor: '#3B82F6'
          });
        }
      } else if (idx === 1) {
        // Bar chart - draw rectangles
        const bars = [
          { x: x + 80, height: 120, color: '#3B82F6' },
          { x: x + 180, height: 90, color: '#10B981' },
          { x: x + 280, height: 140, color: '#3B82F6' },
          { x: x + 380, height: 110, color: '#10B981' },
          { x: x + 480, height: 150, color: '#3B82F6' },
          { x: x + 580, height: 100, color: '#10B981' }
        ];
        
        for (let b = 0; b < bars.length; b++) {
          await sendCommand('create_rectangle', {
            name: `Bar ${b}`,
            width: 60,
            height: bars[b].height,
            x: bars[b].x,
            y: y + 280 - bars[b].height,
            fillColor: bars[b].color,
            cornerRadius: 6
          });
        }
      } else if (idx === 2) {
        // Pie chart - draw circle segments
        const pieColors = ['#3B82F6', '#10B981', '#F59E0B', '#8B5CF6'];
        const pieSize = 140;
        const pieX = x + chartWidth / 2 - pieSize / 2;
        const pieY = y + 160;
        
        for (let p = 0; p < 4; p++) {
          const angle = p * 90;
          await sendCommand('create_ellipse', {
            name: `Pie Segment ${p}`,
            width: pieSize / 2,
            height: pieSize / 2,
            x: pieX + (p % 2) * pieSize / 2,
            y: pieY + Math.floor(p / 2) * pieSize / 2,
            fillColor: pieColors[p]
          });
        }
      } else {
        // Area chart - draw filled area
        await sendCommand('create_rectangle', {
          name: 'Area Chart Fill',
          width: 560,
          height: 100,
          x: x + 60,
          y: y + 180,
          fillColor: '#3B82F6',
          opacity: 0.2,
          cornerRadius: 8
        });
        
        await sendCommand('create_rectangle', {
          name: 'Area Chart Line',
          width: 560,
          height: 4,
          x: x + 60,
          y: y + 180,
          fillColor: '#3B82F6',
          cornerRadius: 2
        });
      }
    }
  }

  console.log('\n✨ Modern Dashboard Created Successfully!');
  console.log('📊 Summary:');
  console.log('  ✅ 4 KPI boxes with metrics');
  console.log('  ✅ Line chart visualization');
  console.log('  ✅ Bar chart visualization');
  console.log('  ✅ Pie chart visualization');
  console.log('  ✅ Area chart visualization');
  console.log('\n📍 Check your Figma file on channel: w7x4x5ik');
  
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
