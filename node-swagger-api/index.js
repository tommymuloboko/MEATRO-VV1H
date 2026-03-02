const express = require('express');
const cors = require('cors');
const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
app.use(cors());
app.use(express.json()); // Middleware to parse JSON request bodies

// --- 1. Swagger Definition ---
const swaggerOptions = {
    definition: {
        openapi: '3.0.0', // Specify the OpenAPI version
        info: {
            title: 'Our Sample Node.js API',
            version: '1.0.0',
            description: 'A simple Express API server with Swagger integration and CRUD operations',
            contact: {
                name: 'Developer Name',
            },
        },
        servers: [
            {
                url: 'http://localhost:3000', // Update this if you use another port
                description: 'Local Development Server',
            },
        ],
    },
    apis: ['./index.js'],
};

const swaggerSpec = swaggerJSDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));


// --- In-Memory Database ---
let users = [
    { id: 1, name: 'John Doe', role: 'Manager', rfid: null, pin: '1234' },
    { id: 2, name: 'Jane Smith', role: 'Attendant', rfid: '000111222', pin: '5678' },
    { id: 3, name: 'Mike Johnson', role: 'Attendant', rfid: 'AAABBBCCC', pin: '0000' }
];

let posts = [
    { id: 1, title: 'My First Post', content: 'Hello World!', userId: 1 },
    { id: 2, title: 'Learning Swagger', content: 'It is a great tool for API documentation.', userId: 2 }
];

let transactions = [];

let pumpTotalizers = {
    1: 15300.50,
    2: 12050.25,
    3: 8400.00,
    4: 21500.75,
    5: 6700.10,
    6: 18200.40
};

let tanks = [
    { id: 1, fuelType: 'Regular 87', capacity: 10000, startVolume: 8500, currentVolume: 8500 },
    { id: 2, fuelType: 'Premium 93', capacity: 5000, startVolume: 4200, currentVolume: 4200 },
    { id: 3, fuelType: 'Diesel', capacity: 5000, startVolume: 3800, currentVolume: 3800 }
];

let priceHistory = [
    { id: 1, fuelType: 'Regular 87', oldPrice: 3.39, newPrice: 3.49, changedBy: 'John Doe', time: new Date(Date.now() - 86400000 * 2).toISOString() },
    { id: 2, fuelType: 'Premium 93', oldPrice: 3.89, newPrice: 3.99, changedBy: 'John Doe', time: new Date(Date.now() - 86400000).toISOString() },
    { id: 3, fuelType: 'Diesel', oldPrice: 3.99, newPrice: 4.15, changedBy: 'System Admin', time: new Date(Date.now() - 43200000).toISOString() }
];

let promoData = [
    { promoCode: 'SUMMER2026', usesToday: 14, totalUses: 156, totalRevenue: 4500.50, totalDiscount: 234.00 },
    { promoCode: 'LOYALTY-VIP', usesToday: 32, totalUses: 890, totalRevenue: 22400.00, totalDiscount: 1120.00 },
    { promoCode: 'WELCOME10', usesToday: 5, totalUses: 45, totalRevenue: 950.25, totalDiscount: 95.00 }
];

let periodicSalesData = [
    { period: '08:00 - 09:00', totalVolume: 450.5, totalTransactions: 45, totalSales: 1650.25 },
    { period: '09:00 - 10:00', totalVolume: 620.0, totalTransactions: 60, totalSales: 2250.80 },
    { period: '10:00 - 11:00', totalVolume: 510.2, totalTransactions: 55, totalSales: 1890.00 },
    { period: '11:00 - 12:00', totalVolume: 340.5, totalTransactions: 30, totalSales: 1250.40 }
];

let salesRecords = [
    { id: 1, date: new Date(Date.now() - 86400000 * 2).toLocaleDateString(), fuelSales: 12500.50, storeSales: 1450.25, taxes: 1116.06, total: 15066.81 },
    { id: 2, date: new Date(Date.now() - 86400000).toLocaleDateString(), fuelSales: 14200.00, storeSales: 1620.00, taxes: 1265.60, total: 17085.60 },
    { id: 3, date: new Date().toLocaleDateString(), fuelSales: 9850.25, storeSales: 890.50, taxes: 859.26, total: 11600.01 }
];

let endOfShiftData = [
    { shiftId: 'SH-102', date: new Date().toLocaleDateString(), attendant: 'John Doe', expectedCash: 1250.00, actualCash: 1245.00, variance: -5.00, cardSales: 4500.00, mobileMoney: 1200.00, notes: 'Short 5 dollars on cash drop.' }
];

let storeItems = [
    { id: 1, name: 'Engine Oil 1L', category: 'Auto', price: 12.99, stock: 45 },
    { id: 2, name: 'Windshield Fluid', category: 'Auto', price: 5.49, stock: 120 },
    { id: 3, name: 'Snickers Bar', category: 'Snacks', price: 1.99, stock: 85 },
    { id: 4, name: 'Bottled Water', category: 'Drinks', price: 1.49, stock: 200 }
];

let fuelDeliveries = [
    { id: 1, date: new Date(Date.now() - 86400000 * 3).toLocaleDateString(), supplier: 'Global Fuel Corp', fuelType: 'Diesel', volume: 4000, bol: 'BOL-88492' },
    { id: 2, date: new Date(Date.now() - 86400000 * 1).toLocaleDateString(), supplier: 'National Energy', fuelType: 'Regular 87', volume: 8000, bol: 'BOL-99211' }
];

let globalSettings = {
    taxRate: 0.08 // Default 8%
};

let xReadData = {
    totalRevenue: 3450.50,
    totalVat: 276.04,
    fuelRevenue: 2900.00,
    additionsRevenue: 550.50,
    fuelGrades: [
        { grade: 'Regular 87', volume: 650.00, sales: 1950.00 },
        { grade: 'Premium 93', volume: 250.00, sales: 950.00 }
    ],
    additions: [
        { category: 'Engine Oil', quantity: 8, sales: 96.00 },
        { category: 'LPG Gas', quantity: 15, sales: 300.00 },
        { category: 'Shop Snax/Misc', quantity: 45, sales: 154.50 }
    ],
    tankRemains: [
        { tank: 'Tank 1 (Regular)', remainingVol: 4500.00 },
        { tank: 'Tank 2 (Premium)', remainingVol: 1800.00 },
        { tank: 'Tank 3 (Diesel)', remainingVol: 5200.00 }
    ],
    paymentTypes: [
        { type: 'Cash', count: 42, amount: 840.00 },
        { type: 'Credit Card', count: 85, amount: 2150.50 },
        { type: 'Mobile Money', count: 18, amount: 460.00 }
    ],
    attendants: [
        { name: 'John Doe', transactions: 75, revenue: 1900.00 },
        { name: 'Jane Smith', transactions: 70, revenue: 1550.50 }
    ]
};

let zReadData = {
    totalRevenue: 5120.75,
    totalVat: 409.66,
    fuelRevenue: 4200.00,
    additionsRevenue: 920.75,
    fuelGrades: [
        { grade: 'Regular 87', volume: 950.00, sales: 2850.00 },
        { grade: 'Premium 93', volume: 300.00, sales: 1140.00 },
        { grade: 'Diesel', volume: 60.00, sales: 210.00 }
    ],
    additions: [
        { category: 'Engine Oil', quantity: 12, sales: 144.00 },
        { category: 'LPG Gas', quantity: 22, sales: 440.00 },
        { category: 'Shop Snax/Misc', quantity: 105, sales: 336.75 }
    ],
    tankRemains: [
        { tank: 'Tank 1 (Regular)', remainingVol: 4200.00 },
        { tank: 'Tank 2 (Premium)', remainingVol: 1750.00 },
        { tank: 'Tank 3 (Diesel)', remainingVol: 5140.00 }
    ],
    paymentTypes: [
        { type: 'Cash', count: 65, amount: 1250.00 },
        { type: 'Credit Card', count: 115, amount: 3100.75 },
        { type: 'Mobile Money', count: 28, amount: 770.00 }
    ],
    attendants: [
        { name: 'John Doe', transactions: 105, revenue: 2600.00 },
        { name: 'Jane Smith', transactions: 103, revenue: 2520.75 }
    ],
    closedAt: new Date().toISOString()
};

let shiftFinancialsData = {
    totalCashCollected: 1250.00,
    totalExpectedCash: 1240.50,
    totalCashCounted: 1240.50,
    difference: -9.50, // Shortage
    totalCardTransactions: 3100.75,
    totalMobileMoney: 770.00,
    totalFuelCardSales: 0.00,
    payouts: [
        { description: 'Supplier Payment - Ice Delivery', amount: 50.00 },
        { description: 'Window Washer Supplies', amount: 15.00 }
    ],
    safeDrops: [
        { time: '14:30 PM', amount: 500.00 },
        { time: '17:45 PM', amount: 300.00 }
    ]
};

let staffComplianceData = [
    { name: 'John Doe', role: 'Attendant', uniform: true, shoes: true, healthCleared: true },
    { name: 'Jane Smith', role: 'Attendant', uniform: true, shoes: false, healthCleared: true },
    { name: 'Mike Johnson', role: 'Manager', uniform: true, shoes: true, healthCleared: true },
    { name: 'Sarah Lee', role: 'Attendant', uniform: false, shoes: true, healthCleared: false }
];

let safetyIncidentsData = {
    fireAlarmsSystem: 'Normal',
    smokeDetectors: 'Active',
    violations: [
        { time: '09:15 AM', type: 'Phone Usage', details: 'Attendant seen on phone near Pump 3', severity: 'High' },
        { time: '11:30 AM', type: 'Spill', details: 'Minor oil spill near Pump 1', severity: 'Medium' },
        { time: '14:45 PM', type: 'Safety Vest', details: 'Contractor missing high-vis vest', severity: 'Low' }
    ]
};

let aiCctvData = [
    { time: '08:05 AM', camera: 'Shop Cam 1', activity: 'Shoplifting Suspected', confidence: 85, actionTaken: 'Alerted Manager' },
    { time: '10:22 AM', camera: 'Forecourt Cam 3', activity: 'Loitering', confidence: 92, actionTaken: 'Logged' },
    { time: '16:10 PM', camera: 'Pump 5 Cam', activity: 'Customer smoking in car', confidence: 98, actionTaken: 'Triggered Pump Shutoff' }
];

let vehicleFlowData = {
    avgServiceTimeMins: 4.2,
    efficiencyGainPercent: 5.0,
    currentQueueLength: 3,
    suggestions: [
        { pump: 1, status: 'Idle', recommendation: 'Route incoming white sedan here' },
        { pump: 2, status: 'Busy', recommendation: 'Anticipated finish: 30s' },
        { pump: 3, status: 'Maintenance', recommendation: 'Exclude from routing algorithm' },
        { pump: 4, status: 'Idle', recommendation: 'Available for immediate routing' }
    ]
};


// --- API Routes with Swagger Annotations ---

/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         id:
 *           type: integer
 *           description: The auto-generated id of the user
 *         name:
 *           type: string
 *           description: The name of the user
 *         role:
 *           type: string
 *           description: User role (e.g. Attendant, Manager)
 *         rfid:
 *           type: string
 *           description: RFID number
 *         pin:
 *           type: string
 *           description: Passcode/PIN for secure login authentication
 *       example:
 *         id: 1
 *         name: John Doe
 *         role: Attendant
 *         rfid: "12345"
 *         pin: "0000"
 *     Post:
 *       type: object
 *       required:
 *         - title
 *         - content
 *         - userId
 *       properties:
 *         id:
 *           type: integer
 *           description: The auto-generated id of the post
 *         title:
 *           type: string
 *           description: The title of the post
 *         content:
 *           type: string
 *           description: The content of the post
 *         userId:
 *           type: integer
 *           description: The ID of the user who created the post
 *       example:
 *         id: 1
 *         title: My First Post
 *         content: Hello World!
 *         userId: 1
 *     Transaction:
 *       type: object
 *       required:
 *         - trxId
 *         - pumpId
 *         - fuelType
 *         - volume
 *         - amount
 *         - total
 *         - method
 *       properties:
 *         id:
 *           type: integer
 *         trxId:
 *           type: string
 *         pumpId:
 *           type: integer
 *         fuelType:
 *           type: string
 *         volume:
 *           type: number
 *         amount:
 *           type: number
 *         total:
 *           type: number
 *         method:
 *           type: string
 *         attendant:
 *           type: string
 *         time:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * tags:
 *   - name: Users
 *     description: The users managing API
 *   - name: Posts
 *     description: The posts managing API
 *   - name: Transactions
 *     description: Fuel POS Transactions API
 *   - name: Reports
 *     description: Aggregated reporting data
 *   - name: Settings
 *     description: Global application settings
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Returns the list of all the users
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: The list of the users
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/User'
 */
app.get('/api/users', (req, res) => {
    // Hide PIN fields from generic GET request for security, while serving all users
    const sanitizedUsers = users.map(u => ({ id: u.id, name: u.name, role: u.role, rfid: u.rfid }));
    res.status(200).json(sanitizedUsers);
});

/**
 * @swagger
 * /api/login:
 *   post:
 *     summary: Authenticate a user via RFID or Attendant ID and PIN.
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id_or_rfid
 *               - pin
 *             properties:
 *               id_or_rfid:
 *                 type: string
 *                 description: Real ID number or RFID tag
 *               pin:
 *                 type: string
 *                 description: Attendant secure PIN
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       401:
 *         description: Unauthorized. Invalid ID or PIN.
 */
app.post('/api/login', (req, res) => {
    const { id_or_rfid, pin } = req.body;
    const user = users.find(u =>
        (u.id.toString() === id_or_rfid || u.rfid === id_or_rfid) &&
        u.pin === pin
    );

    if (user) {
        // Remove PIN payload before returning to frontend
        const safeUser = { id: user.id, name: user.name, role: user.role, rfid: user.rfid };
        res.status(200).json(safeUser);
    } else {
        res.status(401).json({ message: 'Invalid ID or PIN provided.' });
    }
});

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get the user by id
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user id
 *     responses:
 *       200:
 *         description: The user description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#components/schemas/User'
 *       404:
 *         description: The user was not found
 */
app.get('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
});

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: The user was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 */
app.post('/api/users', (req, res) => {
    const newUser = {
        id: users.length > 0 ? users[users.length - 1].id + 1 : 1,
        name: req.body.name,
        role: req.body.role || 'Attendant',
        rfid: req.body.rfid || null
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

/**
 * @swagger
 * /api/users/{id}:
 *   put:
 *     summary: Update the user by the id
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: The user was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *       404:
 *         description: The user was not found
 */
app.put('/api/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.role !== undefined) user.role = req.body.role;
    if (req.body.rfid !== undefined) user.rfid = req.body.rfid;
    res.status(200).json(user);
});

/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Remove the user by id
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The user id
 *     responses:
 *       200:
 *         description: The user was deleted
 *       404:
 *         description: The user was not found
 */
app.delete('/api/users/:id', (req, res) => {
    const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
    if (userIndex === -1) {
        return res.status(404).json({ message: 'User not found' });
    }

    users.splice(userIndex, 1);
    res.status(200).json({ message: 'User deleted successfully' });
});

// --- POSTS ROUTES ---

/**
 * @swagger
 * /api/posts:
 *   get:
 *     summary: Returns the list of all the posts
 *     tags: [Posts]
 *     responses:
 *       200:
 *         description: The list of the posts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Post'
 */
app.get('/api/posts', (req, res) => {
    res.status(200).json(posts);
});

/**
 * @swagger
 * /api/posts/{id}:
 *   get:
 *     summary: Get the post by id
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The post id
 *     responses:
 *       200:
 *         description: The post description by id
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Post'
 *       404:
 *         description: The post was not found
 */
app.get('/api/posts/:id', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));
    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }
    res.status(200).json(post);
});

/**
 * @swagger
 * /api/posts:
 *   post:
 *     summary: Create a new post
 *     tags: [Posts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *               - userId
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               userId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: The post was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Post'
 */
app.post('/api/posts', (req, res) => {
    const newPost = {
        id: posts.length > 0 ? posts[posts.length - 1].id + 1 : 1,
        title: req.body.title,
        content: req.body.content,
        userId: req.body.userId
    };
    posts.push(newPost);
    res.status(201).json(newPost);
});

/**
 * @swagger
 * /api/posts/{id}:
 *   put:
 *     summary: Update the post by the id
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The post id
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: The post was updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Post'
 *       404:
 *         description: The post was not found
 */
app.put('/api/posts/:id', (req, res) => {
    const post = posts.find(p => p.id === parseInt(req.params.id));
    if (!post) {
        return res.status(404).json({ message: 'Post not found' });
    }

    post.title = req.body.title;
    post.content = req.body.content;
    res.status(200).json(post);
});

/**
 * @swagger
 * /api/posts/{id}:
 *   delete:
 *     summary: Remove the post by id
 *     tags: [Posts]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The post id
 *     responses:
 *       200:
 *         description: The post was deleted
 *       404:
 *         description: The post was not found
 */
app.delete('/api/posts/:id', (req, res) => {
    const postIndex = posts.findIndex(p => p.id === parseInt(req.params.id));
    if (postIndex === -1) {
        return res.status(404).json({ message: 'Post not found' });
    }

    posts.splice(postIndex, 1);
    res.status(200).json({ message: 'Post deleted successfully' });
});


// --- TRANSACTIONS ROUTES ---

/**
 * @swagger
 * /api/transactions:
 *   get:
 *     summary: Returns the list of all the transactions
 *     tags: [Transactions]
 *     responses:
 *       200:
 *         description: The list of the transactions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaction'
 */
app.get('/api/transactions', (req, res) => {
    res.status(200).json(transactions);
});

/**
 * @swagger
 * /api/reports/fuel-summary:
 *   get:
 *     summary: Returns a summary of fuel sales grouped by fuel type
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Fuel sales summary
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   fuelType:
 *                     type: string
 *                   totalVolume:
 *                     type: number
 *                   totalSales:
 *                     type: number
 */
app.get('/api/reports/fuel-summary', (req, res) => {
    const summary = {};
    transactions.forEach(t => {
        if (!summary[t.fuelType]) {
            summary[t.fuelType] = { fuelType: t.fuelType, totalVolume: 0, totalSales: 0 };
        }
        summary[t.fuelType].totalVolume += t.volume;
        summary[t.fuelType].totalSales += t.total;
    });

    // Convert object to array
    const result = Object.values(summary);
    res.status(200).json(result);
});

/**
 * @swagger
 * /api/reports/tax-summary:
 *   get:
 *     summary: Returns a summary of taxes collected
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Tax collected summary
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 taxableSales:
 *                   type: number
 *                 taxCollected:
 *                   type: number
 *                 totalRevenue:
 *                   type: number
 */
app.get('/api/reports/tax-summary', (req, res) => {
    let taxableSales = 0;
    let taxCollected = 0;
    let totalRevenue = 0;

    transactions.forEach(t => {
        taxableSales += t.amount;
        // Use the saved taxAmount if available, otherwise fallback to global taxRate
        const taxVal = t.taxAmount !== undefined ? t.taxAmount : (t.amount * globalSettings.taxRate);
        taxCollected += taxVal;
        totalRevenue += t.total;
    });

    res.status(200).json({
        taxableSales: taxableSales,
        taxCollected: taxCollected,
        totalRevenue: totalRevenue
    });
});

/**
 * @swagger
 * /api/reports/pump-analysis:
 *   get:
 *     summary: Returns pump analysis data including totalizers and volume
 *     tags: [Reports]
 *     parameters:
 *       - in: query
 *         name: filter
 *         schema:
 *           type: string
 *           enum: [daily, weekly, monthly]
 *         description: Time period to filter transactions
 *     responses:
 *       200:
 *         description: Pump Analysis summary
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   pumpId:
 *                     type: integer
 *                   startTotalizer:
 *                     type: number
 *                   endTotalizer:
 *                     type: number
 *                   totalVolume:
 *                     type: number
 *                   totalSales:
 *                     type: number
 */
app.get('/api/reports/pump-analysis', (req, res) => {
    const filter = req.query.filter || 'daily';
    const now = new Date();
    let startDate = new Date();

    if (filter === 'daily') {
        startDate.setHours(0, 0, 0, 0); // Start of today
    } else if (filter === 'weekly') {
        const day = startDate.getDay();
        const diff = startDate.getDate() - day + (day == 0 ? -6 : 1); // Adjust when day is sunday
        startDate.setDate(diff);
        startDate.setHours(0, 0, 0, 0);
    } else if (filter === 'monthly') {
        startDate.setDate(1);
        startDate.setHours(0, 0, 0, 0);
    }

    // Filter transactions within date range
    const filteredTrxs = transactions.filter(t => new Date(t.time) >= startDate);

    const summary = {};

    // First iterate to get all pump ids that have volume
    // We also want to include ALL known pumps from pumpTotalizers
    Object.keys(pumpTotalizers).forEach(pid => {
        const id = parseInt(pid, 10);
        summary[id] = {
            pumpId: id,
            startTotalizer: pumpTotalizers[id], // Default to current if no tx records
            endTotalizer: pumpTotalizers[id],
            totalVolume: 0,
            totalSales: 0,
            txs: [] // temporary array to sort and find start/end
        };
    });

    // Process transactions
    filteredTrxs.forEach(t => {
        if (!summary[t.pumpId]) {
            summary[t.pumpId] = { pumpId: t.pumpId, startTotalizer: t.startTotalizer, endTotalizer: t.endTotalizer, totalVolume: 0, totalSales: 0, txs: [] };
        }
        summary[t.pumpId].txs.push(t);
        summary[t.pumpId].totalVolume += t.volume;
        summary[t.pumpId].totalSales += t.total;
    });

    // Resolve accurate start/end totalizers from bounded transactions
    Object.values(summary).forEach(pumpData => {
        if (pumpData.txs.length > 0) {
            // Sort chronologically ascending
            pumpData.txs.sort((a, b) => new Date(a.time) - new Date(b.time));
            pumpData.startTotalizer = pumpData.txs[0].startTotalizer;
            pumpData.endTotalizer = pumpData.txs[pumpData.txs.length - 1].endTotalizer;
        }
        delete pumpData.txs; // remove temporary store
    });

    // Convert object to array
    const result = Object.values(summary);
    res.status(200).json(result);
});

/**
 * @swagger
 * /api/reports/pump-nozzle-sales:
 *   get:
 *     summary: Returns detailed sales aggregated by pump and nozzle
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Pump and Nozzle Sales Data
 */
app.get('/api/reports/pump-nozzle-sales', (req, res) => {
    const summary = {};

    transactions.forEach(t => {
        // Mock nozzle ID: assume nozzle 1 for Regular, 2 for Premium, 3 for Diesel
        let nozzleId = 1;
        if (t.fuelType.includes('Premium')) nozzleId = 2;
        if (t.fuelType.includes('Diesel')) nozzleId = 3;

        const key = `${t.pumpId}-${nozzleId}`;
        if (!summary[key]) {
            summary[key] = {
                pumpId: t.pumpId,
                nozzleId: nozzleId,
                fuelType: t.fuelType,
                transactionCount: 0,
                totalVolume: 0,
                totalSales: 0
            };
        }

        summary[key].transactionCount += 1;
        summary[key].totalVolume += t.volume;
        summary[key].totalSales += t.total;
    });

    const result = Object.values(summary).sort((a, b) => a.pumpId - b.pumpId || a.nozzleId - b.nozzleId);
    res.status(200).json(result);
});

/**
 * @swagger
 * /api/reports/price-history:
 *   get:
 *     summary: Returns the historical fuel price changes
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Fuel price change history
 */
app.get('/api/reports/price-history', (req, res) => {
    // Return sorted descending by time
    const sortedHistory = [...priceHistory].sort((a, b) => new Date(b.time) - new Date(a.time));
    res.status(200).json(sortedHistory);
});

/**
 * @swagger
 * /api/reports/promo-usage:
 *   get:
 *     summary: Returns fuel discount and promo usage report
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Promo and discount data
 */
app.get('/api/reports/promo-usage', (req, res) => {
    res.status(200).json(promoData);
});

/**
 * @swagger
 * /api/reports/periodic-sales:
 *   get:
 *     summary: Returns sales aggregated by period (hourly currently mock)
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Periodic sales data
 */
app.get('/api/reports/periodic-sales', (req, res) => {
    res.status(200).json(periodicSalesData);
});

/**
 * @swagger
 * /api/reports/sales-record:
 *   get:
 *     summary: Returns daily sales log summaries
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: Sales record data
 */
app.get('/api/reports/sales-record', (req, res) => {
    res.status(200).json(salesRecords);
});

/**
 * @swagger
 * /api/reports/end-of-shift:
 *   get:
 *     summary: Returns shift reconciliation reports
 *     tags: [Reports]
 *     responses:
 *       200:
 *         description: End of shift data
 */
app.get('/api/reports/end-of-shift', (req, res) => {
    res.status(200).json(endOfShiftData);
});

/**
 * @swagger
 * /api/transactions:
 *   post:
 *     summary: Create a new transaction
 *     tags: [Transactions]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Transaction'
 *     responses:
 *       201:
 *         description: The transaction was successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Transaction'
 */
app.post('/api/transactions', (req, res) => {
    const pumpId = req.body.pumpId;
    const volume = req.body.volume;

    // Initialize totalizer if it doesn't exist
    if (!pumpTotalizers[pumpId]) {
        pumpTotalizers[pumpId] = 10000; // Starting arbitrary value
    }

    const startTotalizer = pumpTotalizers[pumpId];
    const endTotalizer = startTotalizer + volume;

    // Update global state
    pumpTotalizers[pumpId] = endTotalizer;

    // Deduct volume from internal fuel tanks
    const tank = tanks.find(t => t.fuelType === req.body.fuelType);
    if (tank) {
        tank.currentVolume -= volume;
    }

    const newTrx = {
        id: transactions.length > 0 ? transactions[transactions.length - 1].id + 1 : 1,
        trxId: req.body.trxId || ('TRX-' + Math.floor(Math.random() * 100000)),
        pumpId: pumpId,
        fuelType: req.body.fuelType,
        volume: volume,
        amount: req.body.amount,
        taxAmount: req.body.taxAmount || (req.body.amount * globalSettings.taxRate),
        taxRate: req.body.taxRate || globalSettings.taxRate,
        total: req.body.total,
        method: req.body.method,
        attendant: req.body.attendant || 'Unknown',
        startTotalizer: startTotalizer,
        endTotalizer: endTotalizer,
        time: req.body.time || new Date().toISOString()
    };
    transactions.push(newTrx);
    res.status(201).json(newTrx);
});


// --- SETTINGS ROUTES ---

/**
 * @swagger
 * /api/settings:
 *   get:
 *     summary: Get global application settings
 *     tags: [Settings]
 *     responses:
 *       200:
 *         description: The settings object
 */
app.get('/api/settings', (req, res) => {
    res.status(200).json(globalSettings);
});

/**
 * @swagger
 * /api/settings/tax-rate:
 *   put:
 *     summary: Update the global tax rate
 *     tags: [Settings]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taxRate
 *             properties:
 *               taxRate:
 *                 type: number
 *                 description: The new tax rate as a decimal (e.g. 0.10 for 10%)
 *     responses:
 *       200:
 *         description: The updated settings object
 */
app.put('/api/settings/tax-rate', (req, res) => {
    if (req.body.taxRate !== undefined && typeof req.body.taxRate === 'number') {
        globalSettings.taxRate = req.body.taxRate;
        res.status(200).json(globalSettings);
    } else {
        res.status(400).json({ message: 'Invalid or missing taxRate' });
    }
});


// --- INVENTORY ROUTES ---

/**
 * @swagger
 * /api/inventory/reconciliation:
 *   get:
 *     summary: Tank variance reconciliation
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: Tank status versus pump transactions
 */
app.get('/api/inventory/reconciliation', (req, res) => {
    // Determine the total dispensed *today* from the transactions array
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaysTrxs = transactions.filter(t => new Date(t.time) >= today);

    const pumpDispensed = {};
    todaysTrxs.forEach(t => {
        if (!pumpDispensed[t.fuelType]) pumpDispensed[t.fuelType] = 0;
        pumpDispensed[t.fuelType] += t.volume;
    });

    // Compare against tank physical reality
    const results = tanks.map(tank => {
        const expectedVolume = tank.startVolume - (pumpDispensed[tank.fuelType] || 0);
        // Positive variance = more fuel than expected. Negative = missing fuel. Right now it will be exactly 0, which proves validation.
        const variance = tank.currentVolume - expectedVolume;

        return {
            tankId: tank.id,
            fuelType: tank.fuelType,
            capacity: tank.capacity,
            startVolume: tank.startVolume,
            currentVolume: tank.currentVolume,
            pumpOutputVolume: pumpDispensed[tank.fuelType] || 0,
            expectedVolume: expectedVolume,
            variance: variance
        };
    });

    res.status(200).json(results);
});

/**
 * @swagger
 * /api/inventory/store-items:
 *   get:
 *     summary: Get non-fuel inventory items
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: List of store items
 */
app.get('/api/inventory/store-items', (req, res) => {
    res.status(200).json(storeItems);
});

/**
 * @swagger
 * /api/inventory/deliveries:
 *   get:
 *     summary: Get history of fuel deliveries into the tanks
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: Fuel delivery list
 */
app.get('/api/inventory/deliveries', (req, res) => {
    res.status(200).json(fuelDeliveries);
});


// --- Shift Management APIs ---

/**
 * @swagger
 * /api/shifts/x-read:
 *   get:
 *     summary: Get interim X-Read shift report snapshot
 *     tags: [Shift Management]
 *     responses:
 *       200:
 *         description: Interim active shift data
 */
app.get('/api/shifts/x-read', (req, res) => {
    res.status(200).json(xReadData);
});

/**
 * @swagger
 * /api/shifts/z-read:
 *   get:
 *     summary: Get end of day Z-Read comprehensive shift closeout report
 *     tags: [Shift Management]
 *     responses:
 *       200:
 *         description: Final z-read shift data
 */
app.get('/api/shifts/z-read', (req, res) => {
    // Generate fresh closedAt timestamp per request for realism
    zReadData.closedAt = new Date().toISOString();
    res.status(200).json(zReadData);
});
/**
 * @swagger
 * /api/compliance/staff:
 *   get:
 *     summary: Get Staff Compliance Data
 *     tags: [Compliance & AI]
 *     responses:
 *       200:
 *         description: Staff uniform and health survey data.
 */
app.get('/api/compliance/staff', (req, res) => {
    res.status(200).json(staffComplianceData);
});

/**
 * @swagger
 * /api/compliance/safety:
 *   get:
 *     summary: Get Safety Incidents
 *     tags: [Compliance & AI]
 *     responses:
 *       200:
 *         description: Fire alarms, detectors, and policy violations.
 */
app.get('/api/compliance/safety', (req, res) => {
    res.status(200).json(safetyIncidentsData);
});

/**
 * @swagger
 * /api/ai/cctv:
 *   get:
 *     summary: Get AI CCTV Analysis
 *     tags: [Compliance & AI]
 *     responses:
 *       200:
 *         description: Suspicious activity and anomaly detection events.
 */
app.get('/api/ai/cctv', (req, res) => {
    res.status(200).json(aiCctvData);
});

/**
 * @swagger
 * /api/ai/vehicle-flow:
 *   get:
 *     summary: Get Vehicle Flow turning metrics
 *     tags: [Compliance & AI]
 *     responses:
 *       200:
 *         description: Avg service times and AI routing suggestions.
 */
app.get('/api/ai/vehicle-flow', (req, res) => {
    res.status(200).json(vehicleFlowData);
});

// --- Fleet Management APIs ---

let fleetCustomers = [
    {
        id: 1,
        siteId: 'SITE-001',
        customerId: 'CUST-1001',
        fullName: 'Acme Logistics Corp',
        tradingName: 'Acme Trucking',
        companyRegNum: 'REG-555123',
        vatNum: 'VAT-999888',
        email: 'billing@acmetrucking.com',
        phone: '555-010-2020',
        creditLimit: 5000.00,
        regDate: '2025-01-15',
        status: 'Active',
        address: '123 Logistics Way, Industrial Park'
    }
];

/**
 * @swagger
 * components:
 *   schemas:
 *     FleetCustomer:
 *       type: object
 *       required:
 *         - fullName
 *       properties:
 *         id:
 *           type: integer
 *         siteId:
 *           type: string
 *         customerId:
 *           type: string
 *         fullName:
 *           type: string
 *         tradingName:
 *           type: string
 *         companyRegNum:
 *           type: string
 *         vatNum:
 *           type: string
 *         email:
 *           type: string
 *         phone:
 *           type: string
 *         creditLimit:
 *           type: number
 *         regDate:
 *           type: string
 *           format: date
 *         status:
 *           type: string
 *         address:
 *           type: string
 */

/**
 * @swagger
 * /api/fleet/customers:
 *   get:
 *     summary: Get all fleet customers
 *     tags: [Fleet Management]
 *     responses:
 *       200:
 *         description: List of fleet customers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FleetCustomer'
 */
app.get('/api/fleet/customers', (req, res) => {
    res.status(200).json(fleetCustomers);
});

/**
 * @swagger
 * /api/fleet/customers:
 *   post:
 *     summary: Register a new fleet customer
 *     tags: [Fleet Management]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FleetCustomer'
 *     responses:
 *       201:
 *         description: Customer successfully created
 */
app.post('/api/fleet/customers', (req, res) => {
    const newCustomer = {
        id: fleetCustomers.length > 0 ? fleetCustomers[fleetCustomers.length - 1].id + 1 : 1,
        siteId: req.body.siteId || '',
        customerId: req.body.customerId || `CUST-${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: req.body.fullName,
        tradingName: req.body.tradingName || '',
        companyRegNum: req.body.companyRegNum || '',
        vatNum: req.body.vatNum || '',
        email: req.body.email || '',
        phone: req.body.phone || '',
        creditLimit: req.body.creditLimit || 0,
        regDate: req.body.regDate || new Date().toISOString().split('T')[0],
        status: req.body.status || 'Active',
        address: req.body.address || ''
    };
    fleetCustomers.push(newCustomer);
    res.status(201).json(newCustomer);
});

let fleetVehicles = [
    {
        id: 1,
        vehicleId: 'VEH-001',
        customerId: 'CUST-1001',
        registrationNumber: 'XYZ-1234',
        makeModel: 'Ford Transit',
        fuelTypePref: 'Diesel',
        rfidTagId: 'RFID-987654321'
    }
];

/**
 * @swagger
 * components:
 *   schemas:
 *     FleetVehicle:
 *       type: object
 *       required:
 *         - registrationNumber
 *         - customerId
 *       properties:
 *         id:
 *           type: integer
 *         vehicleId:
 *           type: string
 *         customerId:
 *           type: string
 *         registrationNumber:
 *           type: string
 *         makeModel:
 *           type: string
 *         fuelTypePref:
 *           type: string
 *         rfidTagId:
 *           type: string
 */

/**
 * @swagger
 * /api/fleet/vehicles:
 *   get:
 *     summary: Get all fleet vehicles
 *     tags: [Fleet Management]
 *     responses:
 *       200:
 *         description: List of fleet vehicles
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/FleetVehicle'
 */
app.get('/api/fleet/vehicles', (req, res) => {
    res.status(200).json(fleetVehicles);
});

/**
 * @swagger
 * /api/fleet/vehicles:
 *   post:
 *     summary: Register a new fleet vehicle
 *     tags: [Fleet Management]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FleetVehicle'
 *     responses:
 *       201:
 *         description: Vehicle successfully created
 */
app.post('/api/fleet/vehicles', (req, res) => {
    const newVehicle = {
        id: fleetVehicles.length > 0 ? fleetVehicles[fleetVehicles.length - 1].id + 1 : 1,
        vehicleId: req.body.vehicleId || `VEH-${Math.floor(1000 + Math.random() * 9000)}`,
        customerId: req.body.customerId,
        registrationNumber: req.body.registrationNumber,
        makeModel: req.body.makeModel || '',
        fuelTypePref: req.body.fuelTypePref || 'Any',
        rfidTagId: req.body.rfidTagId || ''
    };
    fleetVehicles.push(newVehicle);
    res.status(201).json(newVehicle);
});


let loyaltyAccounts = [
    {
        id: 1,
        accountId: 'LOY-1001',
        customerId: 'CUST-1001',
        balance: 150.00,
        points: 500,
        tierLevel: 'Gold',
        lastTopUp: '2023-11-01'
    }
];

let loyaltyTransactions = [
    {
        id: 1,
        trxId: 'TRX-101',
        accountId: 'LOY-1001',
        type: 'TopUp',
        amount: 50.00,
        points: 50,
        date: '2023-11-01T10:00:00Z'
    }
];

/**
 * @swagger
 * components:
 *   schemas:
 *     LoyaltyAccount:
 *       type: object
 *       required:
 *         - customerId
 *       properties:
 *         id:
 *           type: integer
 *         accountId:
 *           type: string
 *         customerId:
 *           type: string
 *         balance:
 *           type: number
 *         points:
 *           type: integer
 *         tierLevel:
 *           type: string
 *         lastTopUp:
 *           type: string
 *           format: date
 *     LoyaltyTransaction:
 *       type: object
 *       required:
 *         - accountId
 *       properties:
 *         id:
 *           type: integer
 *         trxId:
 *           type: string
 *         accountId:
 *           type: string
 *         type:
 *           type: string
 *         amount:
 *           type: number
 *         points:
 *           type: integer
 *         date:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/fleet/loyalty:
 *   get:
 *     summary: Get all loyalty accounts
 *     tags: [Fleet Management]
 *     responses:
 *       200:
 *         description: List of loyalty accounts
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/LoyaltyAccount'
 */
app.get('/api/fleet/loyalty', (req, res) => {
    res.status(200).json(loyaltyAccounts);
});

/**
 * @swagger
 * /api/fleet/loyalty:
 *   post:
 *     summary: Create a new loyalty account
 *     tags: [Fleet Management]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoyaltyAccount'
 *     responses:
 *       201:
 *         description: Account successfully created
 */
app.post('/api/fleet/loyalty', (req, res) => {
    const newAccount = {
        id: loyaltyAccounts.length > 0 ? loyaltyAccounts[loyaltyAccounts.length - 1].id + 1 : 1,
        accountId: req.body.accountId || `LOY-${Math.floor(1000 + Math.random() * 9000)}`,
        customerId: req.body.customerId,
        balance: req.body.balance || 0,
        points: req.body.points || 0,
        tierLevel: req.body.tierLevel || 'Bronze',
        lastTopUp: req.body.lastTopUp || new Date().toISOString().split('T')[0]
    };
    loyaltyAccounts.push(newAccount);
    res.status(201).json(newAccount);
});

/**
 * @swagger
 * /api/fleet/loyalty/transactions:
 *   get:
 *     summary: Get all loyalty transactions
 *     tags: [Fleet Management]
 *     responses:
 *       200:
 *         description: List of loyalty transactions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/LoyaltyTransaction'
 */
app.get('/api/fleet/loyalty/transactions', (req, res) => {
    res.status(200).json(loyaltyTransactions);
});

/**
 * @swagger
 * /api/fleet/loyalty/transactions:
 *   post:
 *     summary: Create a new loyalty transaction
 *     tags: [Fleet Management]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoyaltyTransaction'
 *     responses:
 *       201:
 *         description: Transaction successfully recorded
 */
app.post('/api/fleet/loyalty/transactions', (req, res) => {
    const newTrx = {
        id: loyaltyTransactions.length > 0 ? loyaltyTransactions[loyaltyTransactions.length - 1].id + 1 : 1,
        trxId: `TRX-${Math.floor(100 + Math.random() * 900)}`,
        accountId: req.body.accountId,
        type: req.body.type || 'Event',
        amount: req.body.amount || 0,
        points: req.body.points || 0,
        date: req.body.date || new Date().toISOString()
    };
    loyaltyTransactions.push(newTrx);

    // Auto-update the balance and points in the corresponding account if requested
    const acc = loyaltyAccounts.find(a => a.accountId === newTrx.accountId);
    if (acc) {
        if (newTrx.type === 'TopUp') {
            acc.balance += newTrx.amount;
        } else if (newTrx.type === 'Purchase') {
            acc.balance -= newTrx.amount;
        }
        acc.points += newTrx.points;
        if (newTrx.type === 'TopUp') {
            acc.lastTopUp = new Date().toISOString().split('T')[0];
        }
    }

    res.status(201).json(newTrx);
});


let managerOrders = [
    {
        id: 1,
        orderId: 'ORD-1001',
        customerId: 'CUST-1001',
        driverId: 'DVR-1001',
        vehicleId: 'VEH-001',
        volumeLiters: 150,
        totalCost: 225.00,
        status: 'Pending',
        otp: null,
        date: new Date().toISOString()
    },
    {
        id: 2,
        orderId: 'ORD-1002',
        customerId: 'CUST-3211',
        driverId: 'DVR-3211',
        vehicleId: 'VEH-002',
        volumeLiters: 50,
        totalCost: 75.00,
        status: 'Approved',
        otp: '123456',
        date: new Date().toISOString()
    }
];

/**
 * @swagger
 * components:
 *   schemas:
 *     ManagerOrder:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         orderId:
 *           type: string
 *         customerId:
 *           type: string
 *         driverId:
 *           type: string
 *         vehicleId:
 *           type: string
 *         volumeLiters:
 *           type: number
 *         totalCost:
 *           type: number
 *         status:
 *           type: string
 *           description: e.g., Pending, Approved, Completed, Cancelled
 *         otp:
 *           type: string
 *           description: 6-digit OTP assigned after approval
 *         date:
 *           type: string
 *           format: date-time
 */

/**
 * @swagger
 * /api/fleet/manager-orders:
 *   get:
 *     summary: Get all station manager orders
 *     tags: [Fleet Management]
 *     responses:
 *       200:
 *         description: List of manager orders
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ManagerOrder'
 */
app.get('/api/fleet/manager-orders', (req, res) => {
    res.status(200).json(managerOrders);
});

/**
 * @swagger
 * /api/fleet/manager-orders/{id}/approve:
 *   post:
 *     summary: Approve an order and generate OTP
 *     tags: [Fleet Management]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The order ID
 *     responses:
 *       200:
 *         description: Order approved and OTP generated
 *       404:
 *         description: Order not found
 *       400:
 *         description: Order cannot be approved (wrong state)
 */
app.post('/api/fleet/manager-orders/:id/approve', (req, res) => {
    const orderId = parseInt(req.params.id);
    const order = managerOrders.find(o => o.id === orderId);

    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'Pending') {
        return res.status(400).json({ message: 'Order is not in a Pending state' });
    }

    // Generate random 6-digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    order.status = 'Approved';
    order.otp = generatedOtp;

    res.status(200).json({
        message: 'Order approved successfully',
        orderId: order.orderId,
        otp: generatedOtp,
        order: order
    });
});

/**
 * @swagger
 * /api/fleet/manager-orders/{id}/verify-otp:
 *   post:
 *     summary: Verify OTP for an approved order
 *     tags: [Fleet Management]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: The order ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - otp
 *             properties:
 *               otp:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP verified and order completed
 *       400:
 *         description: Invalid OTP or order state
 *       404:
 *         description: Order not found
 */
app.post('/api/fleet/manager-orders/:id/verify-otp', (req, res) => {
    const orderId = parseInt(req.params.id);
    const providedOtp = req.body.otp;
    const order = managerOrders.find(o => o.id === orderId);

    if (!order) {
        return res.status(404).json({ message: 'Order not found' });
    }

    if (order.status !== 'Approved') {
        return res.status(400).json({ message: 'Order is not waiting for OTP verification (not Approved)' });
    }

    if (order.otp !== providedOtp) {
        return res.status(400).json({ message: 'Invalid OTP provided' });
    }

    // OTP matches, mark order as completed
    order.status = 'Completed';
    order.otp = null; // Clear OTP after successful use

    res.status(200).json({
        message: 'OTP verified successfully. Order completed.',
        order: order
    });
});

// --- Start the Server ---

/**
 * @swagger
 * /api/shifts/financials:
 *   get:
 *     summary: Get Shift Financials and Reconciliation
 *     tags: [Shift Management]
 *     responses:
 *       200:
 *         description: Shift financials data showing cash breakdowns and drops
 */
app.get('/api/shifts/financials', (req, res) => {
    res.status(200).json(shiftFinancialsData);
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Swagger UI is available at http://localhost:${PORT}/api-docs`);
});
