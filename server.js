require('dotenv').config(); // .env 파일 불러오기
const express = require('express');
const mysql = require('mysql2');
const app = express();

// 화면 설정 (EJS)
app.set('view engine', 'ejs');
app.use(express.static('public'));

// 1. 데이터베이스 연결 설정
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// 2. 연결 확인
db.connect((err) => {
    if (err) {
        console.error('❌ DB 연결 실패! .env 파일의 비밀번호를 확인하세요.');
        console.error(err);
    } else {
        console.log('✅ MySQL DB 연결 성공!');
    }
});

// 3. 메인 화면 라우트 (DB에서 데이터 가져오기)
app.get('/', (req, res) => {
    // projects 테이블의 모든 데이터 가져오기
    db.query('SELECT * FROM projects', (err, results) => {
        if (err) throw err;
        
        // 가져온 데이터를 index.ejs로 보냄 (이름: projects)
        res.render('index', { projects: results });
    });
});

// 서버 시작
app.listen(8080, () => {
    console.log('🚀 서버 실행 중: http://localhost:8080');
});