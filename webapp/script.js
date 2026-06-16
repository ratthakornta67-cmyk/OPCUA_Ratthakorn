const plcElements = [
  {
    id: 1,
    statusEl: document.getElementById('status1'),
    valueEl: document.getElementById('value1'),
    msgEl: document.getElementById('msg1'),
    value: 20.0,
    target: 2,
  },
  {
    id: 2,
    statusEl: document.getElementById('status2'),
    valueEl: document.getElementById('value2'),
    msgEl: document.getElementById('msg2'),
    value: 40.0,
    target: 3,
  },
  {
    id: 3,
    statusEl: document.getElementById('status3'),
    valueEl: document.getElementById('value3'),
    msgEl: document.getElementById('msg3'),
    value: 60.0,
    target: 1,
  },
];

const logEl = document.getElementById('log');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const speedRange = document.getElementById('speedRange');
const speedLabel = document.getElementById('speedLabel');

let simInterval = null;
let stepCount = 0;

function renderPlc(plc) {
  plc.valueEl.textContent = plc.value.toFixed(2);
  plc.statusEl.textContent = plc.status || 'พร้อม';
  plc.msgEl.textContent = plc.lastMessage || '-';
}

function log(message) {
  const paragraph = document.createElement('p');
  paragraph.textContent = message;
  logEl.prepend(paragraph);
  while (logEl.childElementCount > 40) {
    logEl.removeChild(logEl.lastChild);
  }
}

function generateValue(base) {
  return base + (Math.random() * 8 - 4);
}

function stepSimulation() {
  stepCount += 1;
  const timestamp = new Date().toLocaleTimeString('th-TH');
  log(`รอบ ${stepCount}: เริ่มส่งข้อมูล... [${timestamp}]`);

  plcElements.forEach((plc) => {
    const targetPlc = plcElements.find((item) => item.id === plc.target);
    const previousValue = plc.value;
    const newValue = generateValue(previousValue);
    plc.value = newValue;
    plc.status = 'ส่งข้อมูล';
    plc.lastMessage = `ไป PLC ${targetPlc.id}: ${newValue.toFixed(2)}`;
    renderPlc(plc);

    if (targetPlc) {
      targetPlc.status = 'รับข้อมูล';
      targetPlc.lastMessage = `รับจาก PLC ${plc.id}: ${newValue.toFixed(2)}`;
      renderPlc(targetPlc);
    }
    log(`PLC ${plc.id} → PLC ${targetPlc.id}: ค่า ${newValue.toFixed(2)}`);
  });
}

function startSimulation() {
  if (simInterval) return;
  startBtn.disabled = true;
  stopBtn.disabled = false;
  log('เริ่มการจำลอง PLC network');
  stepSimulation();
  simInterval = setInterval(stepSimulation, Number(speedRange.value));
}

function stopSimulation() {
  if (!simInterval) return;
  clearInterval(simInterval);
  simInterval = null;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  plcElements.forEach((plc) => {
    plc.status = 'หยุด';
    renderPlc(plc);
  });
  log('หยุดการจำลอง PLC network');
}

function updateSpeedLabel() {
  speedLabel.textContent = `${speedRange.value} ms`;
  if (simInterval) {
    clearInterval(simInterval);
    simInterval = setInterval(stepSimulation, Number(speedRange.value));
  }
}

startBtn.addEventListener('click', startSimulation);
stopBtn.addEventListener('click', stopSimulation);
speedRange.addEventListener('input', updateSpeedLabel);

plcElements.forEach((plc) => renderPlc(plc));
updateSpeedLabel();
