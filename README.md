# Quiz Builder - Full-Stack Application


## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/alinaa36/QuizBuilder.git
```

### 2. Backend Setup

```bash
cd backend
npm install
```

#### Environment Configuration

Create a `.env` file in the backend directory:

```bash
.env.example

DATABASE_URL=
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=
POSTGRES_PORT=

```

#### Database Setup

```bash
npx prisma generate

npx prisma migrate dev --name init

docker compose up -d
```

#### Start Backend Server

```bash
npm run start:dev
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

#### Environment Configuration


```bash
.env.example

REACT_API_URL=
```

```

#### Start Frontend Development Server

```bash
npm run start

```

## 📋 API Endpoints

### Base URL: `http://localhost:3001`

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/quizzes` | Create a new quiz |
| `GET` | `/quizzes` | Get all quizzes (title + question count) |
| `GET` | `/quizzes/:id` | Get full quiz details |
| `DELETE` | `/quizzes/:id` | Delete a quiz |

### Request/Response Examples

#### Create Quiz (`POST /quizzes`)

```json
{
  "title": "Science Quiz",
  "questions": [
    {
      "text": "Is the Sun a star?",
      "type": "BOOLEAN",
      "correct": ["true"],
      "options": [
        { "label": "Yes", "value": "true" },
        { "label": "No", "value": "false" }
      ]
    },
    {
      "text": "Which chemical element has the symbol O?",
      "type": "INPUT",
      "correct": ["oxygen"]
    },
    {
      "text": "Which of the following are planets?",
      "type": "CHECKBOX",
      "correct": ["earth", "mars"],
      "options": [
        { "label": "Sun", "value": "sun" },
        { "label": "Earth", "value": "earth" },
        { "label": "Mars", "value": "mars" }
      ]
    }
  ]
}
```

### Using the UI
1. Navigate to `http://localhost:3000/create`
2. Enter quiz title: "Web Development Basics"
3. Add questions:
   - Boolean: "HTML stands for HyperText Markup Language" → True
   - Input: "What CSS property controls text color?" → "color"
   - Checkbox: "Which are valid HTML tags?" → Select: div, span, section
4. Click "Create Quiz"

