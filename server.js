const http = require('http');
const fs = require('fs').promises;
const path = require('path');
const url = require('url');

// Конфигурация для хостинга
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');

// Файлы данных
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const LISTINGS_FILE = path.join(DATA_DIR, 'listings.json');
const RATINGS_FILE = path.join(DATA_DIR, 'ratings.json');
const LOGS_FILE = path.join(DATA_DIR, 'logs.json');

// Создаем папку data если её нет
async function ensureDataDir() {
    try {
        await fs.access(DATA_DIR);
    } catch {
        await fs.mkdir(DATA_DIR, { recursive: true });
        console.log('📁 Папка data создана');
    }
}

// Инициализация данных
async function initializeData() {
    await ensureDataDir();

    try {
        await fs.access(USERS_FILE);
    } catch {
        const demoUsers = [
            {
                id: '1',
                username: 'user1',
                password: '123',
                role: 'user',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: 'https://vk.com/user1',
                telegram: '@user1',
                bio: 'Опытный игрок, люблю торговать недвижимостью',
                listingsCount: 3,
                rating: 4.8,
                totalRatings: 15
            },
            {
                id: '2',
                username: 'user2',
                password: '123',
                role: 'user',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: 'https://vk.com/user2',
                telegram: '@user2',
                bio: 'Специализируюсь на продаже транспорта',
                listingsCount: 3,
                rating: 4.9,
                totalRatings: 23
            },
            {
                id: '3',
                username: 'admin',
                password: 'admin123',
                role: 'founder',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: 'https://vk.com/kabanenko1',
                telegram: '@kabanenko1',
                bio: 'Основатель торговой площадки',
                listingsCount: 2,
                rating: 5.0,
                totalRatings: 45
            },
            {
                id: '4',
                username: 'Разработчик',
                password: '123',
                role: 'developer',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: 'https://vk.com/developer',
                telegram: '@developer',
                bio: 'Разработчик платформы',
                listingsCount: 4,
                rating: 4.7,
                totalRatings: 32
            },
            {
                id: '5',
                username: 'Администратор',
                password: '123',
                role: 'admin',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: 'https://vk.com/admin',
                telegram: '@admin',
                bio: 'Администратор системы',
                listingsCount: 1,
                rating: 4.9,
                totalRatings: 28
            },
            {
                id: '6',
                username: 'Модератор',
                password: '123',
                role: 'moderator',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: 'https://vk.com/moderator',
                telegram: '@moderator',
                bio: 'Модератор контента',
                listingsCount: 2,
                rating: 4.8,
                totalRatings: 19
            },
            {
                id: '7',
                username: 'Май_От',
                password: '123',
                role: 'user',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: '',
                telegram: '',
                bio: 'Новый пользователь',
                listingsCount: 0,
                rating: 5.0,
                totalRatings: 0
            }
        ];
        await writeJSONFile(USERS_FILE, demoUsers);
        console.log('✅ Файл users.json создан с демо пользователями');
    }

    try {
        await fs.access(LISTINGS_FILE);
    } catch {
        const demoListings = [
            // Platinum сервер
            {
                id: '1',
                title: 'Премиум дом в центре',
                category: 'дом',
                description: 'Роскошный дом с прекрасным видом на город. Идеальное место для комфортной жизни.',
                price: '250,000$',
                server: 'Platinum',
                sellerId: '1',
                sellerName: 'user1',
                createdAt: new Date().toISOString(),
                details: {
                    'Класс Дома': '7 класс',
                    'Номер дома': '105',
                    'Номер телефона': '555-0101'
                }
            },
            {
                id: '2',
                title: 'Спортивный автомобиль',
                category: 'транспорт',
                description: 'Новый спортивный автомобиль в отличном состоянии. Максимальная комплектация.',
                price: '95,000$',
                server: 'Platinum',
                sellerId: '2',
                sellerName: 'user2',
                createdAt: new Date().toISOString(),
                details: {
                    'Номер телефона в игре': '555-0202'
                }
            },
            {
                id: '3',
                title: 'Заправка в центре',
                category: 'бизнес',
                description: 'Прибыльный бизнес в центре города. Высокий доход, стабильные клиенты.',
                price: '180,000$',
                server: 'Platinum',
                sellerId: '3',
                sellerName: 'admin',
                createdAt: new Date().toISOString(),
                details: {
                    'Номер бизнеса': 'B-205',
                    'Тип бизнеса': 'Автозаправка',
                    'Номер телефона': '555-0303'
                }
            },

            // Titanium сервер
            {
                id: '4',
                title: 'Вилла у озера',
                category: 'дом',
                description: 'Уютная вилла с выходом к озеру. Тихий район, прекрасные виды.',
                price: '320,000$',
                server: 'Titanium',
                sellerId: '4',
                sellerName: 'Разработчик',
                createdAt: new Date().toISOString(),
                details: {
                    'Класс Дома': '6 класс',
                    'Номер дома': '78',
                    'Номер телефона': '555-0404'
                }
            },
            {
                id: '5',
                title: 'Мотоцикл спортивный',
                category: 'транспорт',
                description: 'Спортивный мотоцикл, идеальное состояние, низкий пробег.',
                price: '45,000$',
                server: 'Titanium',
                sellerId: '5',
                sellerName: 'Администратор',
                createdAt: new Date().toISOString(),
                details: {
                    'Номер телефона в игре': '555-0505'
                }
            },
            {
                id: '6',
                title: 'Магазин одежды',
                category: 'бизнес',
                description: 'Модный магазин одежды в торговом центре. Высокая проходимость.',
                price: '120,000$',
                server: 'Titanium',
                sellerId: '6',
                sellerName: 'Модератор',
                createdAt: new Date().toISOString(),
                details: {
                    'Номер бизнеса': 'B-156',
                    'Тип бизнеса': 'Розничная торговля',
                    'Номер телефона': '555-0606'
                }
            }
        ];
        await writeJSONFile(LISTINGS_FILE, demoListings);
        console.log('✅ Файл listings.json создан с демо объявлениями');
    }

    try {
        await fs.access(RATINGS_FILE);
    } catch {
        const demoRatings = [];
        await writeJSONFile(RATINGS_FILE, demoRatings);
        console.log('✅ Файл ratings.json создан');
    }

    try {
        await fs.access(LOGS_FILE);
    } catch {
        const demoLogs = [];
        await writeJSONFile(LOGS_FILE, demoLogs);
        console.log('✅ Файл logs.json создан');
    }
}

// Вспомогательные функции для работы с файлами
async function readJSONFile(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error(`❌ Ошибка чтения файла ${filePath}:`, error);
        return [];
    }
}

async function writeJSONFile(filePath, data) {
    try {
        await fs.writeFile(filePath, JSON.stringify(data, null, 2));
        console.log(`💾 Данные сохранены в ${filePath}`);
        return true;
    } catch (error) {
        console.error(`❌ Ошибка записи в файл ${filePath}:`, error);
        return false;
    }
}

// Функция для логирования действий
async function logAction(action, userId, details) {
    try {
        const logs = await readJSONFile(LOGS_FILE);
        const logEntry = {
            id: Date.now().toString(),
            action,
            userId,
            details,
            timestamp: new Date().toISOString()
        };
        logs.push(logEntry);
        await writeJSONFile(LOGS_FILE, logs);
        console.log(`📝 Лог записан: ${action} пользователем ${userId}`);
    } catch (error) {
        console.error('❌ Ошибка записи лога:', error);
    }
}

// Функция для проверки прав доступа
function hasPermission(userRole, requiredPermission) {
    const permissions = {
        'founder': ['delete_any_listing', 'assign_any_role', 'assign_admin', 'assign_moderator', 'view_users', 'view_logs'],
        'developer': ['delete_any_listing', 'assign_any_role', 'assign_admin', 'assign_moderator', 'view_users', 'view_logs'],
        'admin': ['delete_any_listing', 'assign_moderator', 'view_users', 'view_logs'],
        'moderator': ['delete_any_listing'],
        'user': []
    };
    
    return permissions[userRole]?.includes(requiredPermission) || false;
}

// Функция для проверки возможности назначения роли
function canAssignRole(assignerRole, targetRole) {
    const assignmentRules = {
        'founder': ['founder', 'developer', 'admin', 'moderator', 'user'],
        'developer': ['founder', 'developer', 'admin', 'moderator', 'user'],
        'admin': ['moderator', 'user'],
        'moderator': [],
        'user': []
    };
    
    return assignmentRules[assignerRole]?.includes(targetRole) || false;
}

// Функция для проверки доступа к просмотру пользователей и логов
function canViewUsersAndLogs(userRole) {
    return ['founder', 'developer', 'admin'].includes(userRole);
}

// Функция для обработки JSON тела запроса
function parseJSONBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (error) {
                reject(error);
            }
        });
        req.on('error', reject);
    });
}

// Функция для отправки JSON ответа
function sendJSONResponse(res, data, statusCode = 200) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
    });
    res.end(JSON.stringify(data));
}

// Функция для обслуживания статических файлов
async function serveStaticFile(res, filePath, contentType) {
    try {
        const content = await fs.readFile(filePath, 'utf8');
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    } catch (error) {
        res.writeHead(404);
        res.end('Файл не найден');
    }
}

// Основной обработчик запросов
async function handleRequest(req, res) {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    // Обработка CORS preflight
    if (method === 'OPTIONS') {
        res.writeHead(200, {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        });
        res.end();
        return;
    }

    try {
        // Статические файлы
        if (method === 'GET') {
            // Главная страница
            if (pathname === '/') {
                await serveStaticFile(res, path.join(__dirname, 'index.html'), 'text/html');
                return;
            }

            // Страница торговой площадки
            if (pathname === '/trade.html') {
                await serveStaticFile(res, path.join(__dirname, 'trade.html'), 'text/html');
                return;
            }

            // CSS файлы
            if (pathname === '/css/styles.css') {
                await serveStaticFile(res, path.join(__dirname, 'css/styles.css'), 'text/css');
                return;
            }

            if (pathname === '/css/auth.css') {
                await serveStaticFile(res, path.join(__dirname, 'css/auth.css'), 'text/css');
                return;
            }

            // JS файлы
            if (pathname === '/js/utils.js') {
                await serveStaticFile(res, path.join(__dirname, 'js/utils.js'), 'application/javascript');
                return;
            }

            if (pathname === '/js/auth.js') {
                await serveStaticFile(res, path.join(__dirname, 'js/auth.js'), 'application/javascript');
                return;
            }

            if (pathname === '/js/script.js') {
                await serveStaticFile(res, path.join(__dirname, 'js/script.js'), 'application/javascript');
                return;
            }
        }

        // API Routes
        if (pathname === '/api/stats' && method === 'GET') {
            try {
                const users = await readJSONFile(USERS_FILE);
                const listings = await readJSONFile(LISTINGS_FILE);
                
                sendJSONResponse(res, {
                    totalUsers: users.length,
                    totalListings: listings.length,
                    onlineUsers: users.filter(u => u.status === 'online').length
                });
            } catch (error) {
                sendJSONResponse(res, {
                    totalUsers: 0,
                    totalListings: 0,
                    onlineUsers: 0
                });
            }
            return;
        }

        if (pathname === '/api/users' && method === 'GET') {
            try {
                // Проверяем права доступа через query параметр
                const { userId } = parsedUrl.query;
                
                if (userId) {
                    const users = await readJSONFile(USERS_FILE);
                    const requestingUser = users.find(u => u.id === userId);
                    
                    if (!requestingUser || !canViewUsersAndLogs(requestingUser.role)) {
                        sendJSONResponse(res, { error: 'Недостаточно прав для просмотра списка пользователей' }, 403);
                        return;
                    }
                }
                
                const users = await readJSONFile(USERS_FILE);
                console.log('📊 Сервер: Запрос на получение пользователей. Всего:', users.length);
                
                // Убираем пароли из ответа
                const usersWithoutPasswords = users.map(user => {
                    const { password, ...userWithoutPassword } = user;
                    return userWithoutPassword;
                });
                
                console.log('📊 Сервер: Онлайн пользователи:', usersWithoutPasswords.filter(u => u.status === 'online').length);
                sendJSONResponse(res, usersWithoutPasswords);
            } catch (error) {
                console.error('❌ Сервер: Ошибка загрузки пользователей:', error);
                sendJSONResponse(res, []);
            }
            return;
        }

        if (pathname === '/api/register' && method === 'POST') {
            const body = await parseJSONBody(req);
            const { username, password } = body;
            
            if (!username || !password) {
                sendJSONResponse(res, { error: 'Логин и пароль обязательны' }, 400);
                return;
            }
            
            if (username.length < 2) {
                sendJSONResponse(res, { error: 'Логин должен содержать минимум 2 символа' }, 400);
                return;
            }
            
            if (password.length < 3) {
                sendJSONResponse(res, { error: 'Пароль должен содержать минимум 3 символа' }, 400);
                return;
            }
            
            const users = await readJSONFile(USERS_FILE);
            
            if (users.find(u => u.username.toLowerCase() === username.toLowerCase())) {
                sendJSONResponse(res, { error: 'Пользователь с таким логином уже существует' }, 400);
                return;
            }
            
            const newUser = {
                id: Date.now().toString(),
                username,
                password: password,
                role: 'user',
                registered: new Date().toISOString(),
                lastSeen: new Date().toISOString(),
                status: 'online',
                avatar: null,
                vk: '',
                telegram: '',
                bio: 'Новый пользователь торговой площадки',
                listingsCount: 0,
                rating: 5.0,
                totalRatings: 0
            };
            
            users.push(newUser);
            await writeJSONFile(USERS_FILE, users);
            
            await logAction('user_registered', newUser.id, { username: newUser.username });
            
            const { password: _, ...userWithoutPassword } = newUser;
            sendJSONResponse(res, { user: userWithoutPassword });
            return;
        }

        // ИСПРАВЛЕННАЯ ФУНКЦИЯ ВХОДА
        if (pathname === '/api/login' && method === 'POST') {
            const body = await parseJSONBody(req);
            const { username, password } = body;
            
            console.log('🔐 Попытка входа на сервере:', { username, password: '***' });
            
            if (!username || !password) {
                console.log('❌ Не указаны логин или пароль');
                sendJSONResponse(res, { error: 'Логин и пароль обязательны' }, 400);
                return;
            }
            
            const users = await readJSONFile(USERS_FILE);
            
            // ИСПРАВЛЕНИЕ: Правильный поиск пользователя
            const user = users.find(u => {
                const usernameMatch = u.username.toLowerCase() === username.toLowerCase();
                const passwordMatch = u.password === password;
                console.log(`🔍 Проверка пользователя ${u.username}: usernameMatch=${usernameMatch}, passwordMatch=${passwordMatch}`);
                return usernameMatch && passwordMatch;
            });
            
            console.log('👤 Найден пользователь:', user ? user.username : 'не найден');
            
            if (!user) {
                console.log('❌ Неверный логин или пароль');
                sendJSONResponse(res, { error: 'Неверный логин или пароль' }, 401);
                return;
            }
            
            // Обновляем статус пользователя
            user.lastSeen = new Date().toISOString();
            user.status = 'online';
            await writeJSONFile(USERS_FILE, users);
            
            await logAction('user_login', user.id, { username: user.username });
            
            const { password: _, ...userWithoutPassword } = user;
            console.log('✅ Успешный вход, отправляем данные пользователя:', userWithoutPassword.username);
            sendJSONResponse(res, { user: userWithoutPassword });
            return;
        }

        if (pathname.startsWith('/api/users/') && method === 'GET') {
            const userId = pathname.split('/')[3];
            const users = await readJSONFile(USERS_FILE);
            const user = users.find(u => u.id === userId);
            
            if (!user) {
                console.log(`❌ Пользователь с ID ${userId} не найден`);
                sendJSONResponse(res, { error: 'Пользователь не найден' }, 404);
                return;
            }
            
            const { password, ...userWithoutPassword } = user;
            
            // Получаем количество объявлений пользователя
            const listings = await readJSONFile(LISTINGS_FILE);
            userWithoutPassword.listingsCount = listings.filter(l => l.sellerId === userId).length;
            
            console.log(`✅ Данные пользователя ${user.username} отправлены`);
            sendJSONResponse(res, userWithoutPassword);
            return;
        }

        if (pathname.startsWith('/api/users/') && method === 'PUT') {
            const userId = pathname.split('/')[3];
            const body = await parseJSONBody(req);
            const { username, vk, telegram, avatar, password, currentPassword, bio, role, assignedBy } = body;
            
            console.log('🔄 Обновление пользователя:', userId, { 
                username, 
                hasAvatar: !!avatar,
                avatarLength: avatar ? avatar.length : 0 
            });
            
            const users = await readJSONFile(USERS_FILE);
            const userIndex = users.findIndex(u => u.id === userId);
            
            if (userIndex === -1) {
                sendJSONResponse(res, { error: 'Пользователь не найден' }, 404);
                return;
            }
            
            const user = users[userIndex];
            
            // Проверка прав на изменение роли
            if (role && assignedBy) {
                const assigner = users.find(u => u.id === assignedBy);
                if (!assigner) {
                    sendJSONResponse(res, { error: 'Пользователь, назначающий роль, не найден' }, 404);
                    return;
                }
                
                if (!canAssignRole(assigner.role, role)) {
                    sendJSONResponse(res, { error: 'Недостаточно прав для назначения этой роли' }, 403);
                    return;
                }
                
                const oldRole = user.role;
                user.role = role;
                
                await logAction('role_assigned', assignedBy, {
                    targetUserId: userId,
                    targetUsername: user.username,
                    oldRole,
                    newRole: role
                });
            }
            
            // Проверка пароля при смене
            if (password) {
                if (!currentPassword) {
                    sendJSONResponse(res, { error: 'Введите текущий пароль' }, 400);
                    return;
                }
                
                if (user.password !== currentPassword) {
                    sendJSONResponse(res, { error: 'Неверный текущий пароль' }, 401);
                    return;
                }
                
                user.password = password;
            }
            
            if (username) {
                // Проверяем, не занят ли логин другим пользователем
                const usernameExists = users.some(u => u.id !== userId && u.username.toLowerCase() === username.toLowerCase());
                if (usernameExists) {
                    sendJSONResponse(res, { error: 'Этот логин уже занят' }, 400);
                    return;
                }
                user.username = username;
            }
            
            if (vk !== undefined) user.vk = vk;
            if (telegram !== undefined) user.telegram = telegram;
            if (avatar !== undefined) {
                console.log('✅ Установка аватара для пользователя:', user.username);
                user.avatar = avatar;
            }
            if (bio !== undefined) user.bio = bio;
            
            await writeJSONFile(USERS_FILE, users);
            
            const { password: _, ...userWithoutPassword } = user;
            sendJSONResponse(res, userWithoutPassword);
            return;
        }

        if (pathname === '/api/listings' && method === 'GET') {
            try {
                const listings = await readJSONFile(LISTINGS_FILE);
                sendJSONResponse(res, listings);
            } catch (error) {
                sendJSONResponse(res, []);
            }
            return;
        }

        if (pathname === '/api/listings' && method === 'POST') {
            const body = await parseJSONBody(req);
            const listing = body;
            
            if (!listing.title || !listing.category || !listing.server || !listing.description) {
                sendJSONResponse(res, { error: 'Все обязательные поля должны быть заполнены' }, 400);
                return;
            }
            
            const listings = await readJSONFile(LISTINGS_FILE);
            const users = await readJSONFile(USERS_FILE);
            
            // Генерируем ID если его нет
            if (!listing.id) {
                listing.id = Date.now().toString();
            }
            
            if (!listing.createdAt) {
                listing.createdAt = new Date().toISOString();
            }
            
            // Проверяем и устанавливаем sellerId и sellerName
            if (!listing.sellerId || !listing.sellerName) {
                sendJSONResponse(res, { error: 'Ошибка авторизации' }, 401);
                return;
            }
            
            // Обновляем счетчик объявлений пользователя
            const userIndex = users.findIndex(u => u.id === listing.sellerId);
            if (userIndex !== -1) {
                users[userIndex].listingsCount = (users[userIndex].listingsCount || 0) + 1;
                await writeJSONFile(USERS_FILE, users);
            }
            
            listings.push(listing);
            await writeJSONFile(LISTINGS_FILE, listings);
            
            await logAction('listing_created', listing.sellerId, {
                listingId: listing.id,
                title: listing.title,
                category: listing.category
            });
            
            sendJSONResponse(res, listing);
            return;
        }

        if (pathname.startsWith('/api/listings/') && method === 'PUT') {
            const listingId = pathname.split('/')[3];
            const body = await parseJSONBody(req);
            const updatedListing = body;
            
            const listings = await readJSONFile(LISTINGS_FILE);
            const listingIndex = listings.findIndex(l => l.id === listingId);
            
            if (listingIndex === -1) {
                sendJSONResponse(res, { error: 'Объявление не найдено' }, 404);
                return;
            }
            
            // Сохраняем оригинальные поля которые не должны меняться
            const originalListing = listings[listingIndex];
            updatedListing.id = originalListing.id;
            updatedListing.sellerId = originalListing.sellerId;
            updatedListing.sellerName = originalListing.sellerName;
            updatedListing.createdAt = originalListing.createdAt;
            
            listings[listingIndex] = { ...originalListing, ...updatedListing };
            await writeJSONFile(LISTINGS_FILE, listings);
            
            await logAction('listing_updated', updatedListing.sellerId, {
                listingId: listingId,
                title: updatedListing.title
            });
            
            sendJSONResponse(res, listings[listingIndex]);
            return;
        }

        if (pathname.startsWith('/api/listings/') && method === 'DELETE') {
            const listingId = pathname.split('/')[3];
            const { deletedBy } = parsedUrl.query;
            
            const listings = await readJSONFile(LISTINGS_FILE);
            const listing = listings.find(l => l.id === listingId);
            const filteredListings = listings.filter(l => l.id !== listingId);
            
            if (!listing) {
                sendJSONResponse(res, { error: 'Объявление не найдено' }, 404);
                return;
            }
            
            // Проверка прав на удаление
            if (deletedBy && listing.sellerId !== deletedBy) {
                const users = await readJSONFile(USERS_FILE);
                const deleter = users.find(u => u.id === deletedBy);
                
                if (!deleter || !hasPermission(deleter.role, 'delete_any_listing')) {
                    sendJSONResponse(res, { error: 'Недостаточно прав для удаления этого объявления' }, 403);
                    return;
                }
            }
            
            // Обновляем счетчик объявлений пользователя
            if (listing) {
                const users = await readJSONFile(USERS_FILE);
                const userIndex = users.findIndex(u => u.id === listing.sellerId);
                if (userIndex !== -1) {
                    users[userIndex].listingsCount = Math.max(0, (users[userIndex].listingsCount || 0) - 1);
                    await writeJSONFile(USERS_FILE, users);
                }
            }
            
            await writeJSONFile(LISTINGS_FILE, filteredListings);
            
            // Логируем удаление
            const deleterId = deletedBy || listing.sellerId;
            await logAction('listing_deleted', deleterId, {
                listingId: listingId,
                title: listing.title,
                sellerId: listing.sellerId,
                sellerName: listing.sellerName,
                deletedBy: deleterId !== listing.sellerId ? 'moderator' : 'owner'
            });
            
            sendJSONResponse(res, { success: true });
            return;
        }

        // Новый API для рейтингов
        if (pathname === '/api/ratings' && method === 'POST') {
            const body = await parseJSONBody(req);
            const { userId, rating, comment, ratedById } = body;
            
            if (!userId || !rating || !ratedById) {
                sendJSONResponse(res, { error: 'Не все обязательные поля заполнены' }, 400);
                return;
            }
            
            if (userId === ratedById) {
                sendJSONResponse(res, { error: 'Нельзя оценить самого себя' }, 400);
                return;
            }
            
            const ratings = await readJSONFile(RATINGS_FILE);
            const users = await readJSONFile(USERS_FILE);
            
            // Проверяем, оценивал ли пользователь уже этого пользователя за последние 12 часов
            const twelveHoursAgo = new Date();
            twelveHoursAgo.setHours(twelveHoursAgo.getHours() - 12);
            
            const recentRating = ratings.find(r => 
                r.ratedById === ratedById && 
                r.userId === userId && 
                new Date(r.createdAt) > twelveHoursAgo
            );
            
            if (recentRating) {
                sendJSONResponse(res, { error: 'Вы можете оценить этого пользователя только раз в 12 часов' }, 400);
                return;
            }
            
            // Создаем новую оценку
            const newRating = {
                id: Date.now().toString(),
                userId,
                rating: parseInt(rating),
                comment: comment || '',
                ratedById,
                createdAt: new Date().toISOString()
            };
            
            ratings.push(newRating);
            await writeJSONFile(RATINGS_FILE, ratings);
            
            // Обновляем рейтинг пользователя
            const userIndex = users.findIndex(u => u.id === userId);
            if (userIndex !== -1) {
                const userRatings = ratings.filter(r => r.userId === userId);
                const totalRatings = userRatings.length;
                const averageRating = userRatings.reduce((sum, r) => sum + r.rating, 0) / totalRatings;
                
                users[userIndex].rating = parseFloat(averageRating.toFixed(1));
                users[userIndex].totalRatings = totalRatings;
                
                await writeJSONFile(USERS_FILE, users);
            }
            
            await logAction('rating_given', ratedById, {
                targetUserId: userId,
                rating: rating,
                comment: comment
            });
            
            sendJSONResponse(res, { success: true, rating: newRating });
            return;
        }

        if (pathname === '/api/ratings' && method === 'GET') {
            const { userId, ratedById } = parsedUrl.query;
            const ratings = await readJSONFile(RATINGS_FILE);
            
            let filteredRatings = ratings;
            if (userId) {
                filteredRatings = filteredRatings.filter(r => r.userId === userId);
            }
            if (ratedById) {
                filteredRatings = filteredRatings.filter(r => r.ratedById === ratedById);
            }
            
            sendJSONResponse(res, filteredRatings);
            return;
        }

        // API для логов
        if (pathname === '/api/logs' && method === 'GET') {
            try {
                // Проверяем права доступа через query параметр
                const { userId } = parsedUrl.query;
                
                if (userId) {
                    const users = await readJSONFile(USERS_FILE);
                    const requestingUser = users.find(u => u.id === userId);
                    
                    if (!requestingUser || !canViewUsersAndLogs(requestingUser.role)) {
                        sendJSONResponse(res, { error: 'Недостаточно прав для просмотра логов' }, 403);
                        return;
                    }
                }
                
                const logs = await readJSONFile(LOGS_FILE);
                sendJSONResponse(res, logs);
            } catch (error) {
                sendJSONResponse(res, []);
            }
            return;
        }

        // Если маршрут не найден
        sendJSONResponse(res, { error: 'Маршрут не найден' }, 404);

    } catch (error) {
        console.error('❌ Ошибка обработки запроса:', error);
        sendJSONResponse(res, { error: 'Внутренняя ошибка сервера' }, 500);
    }
}

// Создаем и запускаем сервер
const server = http.createServer(handleRequest);

server.listen(PORT, HOST, async () => {
    await initializeData();
    console.log(`🚀 Сервер запущен на http://${HOST}:${PORT}`);
    console.log(`📱 Откройте http://${HOST}:${PORT} в браузере`);
    console.log(`✅ Демо данные загружены`);
    console.log(`👤 Демо пользователи с ролями:`);
    console.log(`   - Основатель (founder): admin/admin123`);
    console.log(`   - Разработчик (developer): Разработчик/123`);
    console.log(`   - Администратор (admin): Администратор/123`);
    console.log(`   - Модератор (moderator): Модератор/123`);
    console.log(`   - Обычные пользователи: user1/123, user2/123, Май_От/123`);
    console.log(`🏠 Демо объявления созданы для всех серверов`);
    console.log(`💾 Данные сохраняются в папке: ${DATA_DIR}`);
});

// Обработка graceful shutdown
process.on('SIGINT', () => {
    console.log('🛑 Сервер останавливается...');
    server.close(() => {
        console.log('✅ Сервер остановлен');
        process.exit(0);
    });
});

process.on('SIGTERM', () => {
    console.log('🛑 Сервер получает сигнал завершения...');
    server.close(() => {
        console.log('✅ Сервер остановлен');
        process.exit(0);
    });
});