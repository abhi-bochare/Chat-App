## ⚙️ Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/chat-ui.git
   cd chat-ui
   ```

2. **Install dependencies**
```
npm install
```

3. **Setup MySQL database**

Run this SQL:
```
CREATE DATABASE chatdb;

USE chatdb;

CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    message TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

```

4. **Start the server**
```
node server.js
```

5. **Open in browser**

Visit: http://localhost:3000
