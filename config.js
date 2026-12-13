// Подключение игры к серверу.
// На сайте (https) игра идёт через /api: vercel.json перенаправляет его на сервер Wispbyte.
// Открытая напрямую (редактор, файл) игра подключается к серверу по адресу DIRECT.
// HOME: адрес сайта, на него ведут ссылки и QR-коды.
window.PK_CFG = { SRVC: '/api', DIRECT: 'http://78.154.103.43:12180/', HOME: 'https://perkupbuyy.vercel.app', PEER: null };
