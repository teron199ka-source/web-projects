// Подключение игры к серверу.
// API: адрес /api на этом сайте. Vercel (файл vercel.json) перенаправляет его на сервер Wispbyte http://78.154.103.43:12180
// PeerJS: по умолчанию бесплатное облако PeerJS (работает с любого https-сайта).
// Свой PeerJS-сервер на Wispbyte можно включить только если у сервера есть https-адрес (домен), тогда:
//   PEER: { host: 'ваш-домен', port: 443, path: '/peerjs', secure: true }
window.PK_CFG = { SRVC: '/api', PEER: null };
