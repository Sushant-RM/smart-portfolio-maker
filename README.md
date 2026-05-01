# Smart Portfolio Maker

A full-stack application that converts raw student achievements into professionally formatted portfolios (PDF and DOCX) using structured data processing and AI-based enhancement.

---

## 🚀 Features

* **Structured Data Management**

  * Stores and retrieves student achievements from MongoDB.

* **AI-Based Enhancement**

  * Automatically converts basic descriptions into professional resume-style bullet points.
  * Uses optimized AI calls with fallback logic to reduce dependency on external APIs.

* **Portfolio Generation**

  * Generates clean, structured portfolios in:

    * PDF (via HTML templates)
    * DOCX format

* **Multiple Templates**

  * Academic (formal)
  * Professional (resume-style)
  * Minimal (clean layout)

* **History Tracking**

  * Stores previously generated portfolios for reuse and auditing.

---

## 🧠 System Flow

```text
Student Data → Processing → AI Enhancement → Template Rendering → PDF/DOCX Output → History Storage
```

---

## ⚙️ Setup Instructions

### Prerequisites

* Node.js (v16+)
* MongoDB Atlas (or local MongoDB)

---

### 1. Backend Setup

```bash
cd portfolio-maker
npm install
```

---

### 2. Environment Configuration

Create a `.env` file inside `portfolio-maker/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key (optional)
```

> If API key is not provided, system uses fallback logic for text enhancement.

---

### 3. Run the Application

```bash
node server.js
```

Server runs at:

```text
http://localhost:5000
```

---

### 4. Test Portfolio Generation

```text
http://localhost:5000/portfolio/generate/101
```

---

## 📡 API Endpoints

### Generate Portfolio

```
GET /portfolio/generate/:studentId
```

Query Parameters:

* `format`: pdf | docx
* `template`: academic | professional | minimal

---

### Fetch Achievements

```
GET /portfolio/:studentId
```

---

### Portfolio History

```
GET /portfolio/history/:studentId
```

---

## 🗂 Project Structure

```text
portfolio-maker/
├── models/         # Database schemas
├── routes/         # API routes
├── services/       # AI + formatting logic
├── templates/      # Portfolio templates
├── utils/          # PDF/DOCX generators
├── server.js       # Entry point
├── seedData.js     # Dataset generator
└── package.json
```

---

## ⚠️ Troubleshooting

* Ensure MongoDB Atlas IP whitelist is configured
* Verify `.env` variables are correct
* Ensure port 5000 is free

---

## 📌 Notes

* The system focuses on backend processing and document generation.
* UI is optional and not required for core functionality.

---

## 🏁 Outcome

Transforms simple achievement records into professional, ready-to-use portfolio documents suitable for academic and industry use.
