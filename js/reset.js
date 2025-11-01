const fs = require('fs').promises;
const path = require('path');

async function resetData() {
    const dataDir = path.join(__dirname, 'data');
    try {
        await fs.rm(dataDir, { recursive: true });
        console.log('✅ Данные сброшены');
    } catch (error) {
        console.log('ℹ️ Папка data не существует, создаем новую');
    }
    
    // Запускаем основной сервер
    require('./server.js');
}

resetData();