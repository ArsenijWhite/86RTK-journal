const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', async (req, res) => {
    const url = 'https://mgkct.minskedu.gov.by/personnel/for-students/weekly-timetable?group=86';
    
    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language': 'ru-RU,ru;q=0.9'
            }
        });
        
        const html = await response.text();
        
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(html);
    } catch (error) {
        console.error('Ошибка:', error.message);
        res.status(500).send('Ошибка загрузки расписания: ' + error.message);
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log('Proxy running on port ' + PORT);
});