# Interview Preparation Platform - API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently, no authentication is required. Sessions are managed using session IDs.

---

## Endpoints

### 1. Health Check

**GET** `/health`

Check if the API is running.

**Response:**

```json
{
  "status": "healthy",
  "message": "Interview Prep Platform API is running"
}
```

---

### 2. Upload Files

**POST** `/api/upload`

Upload resume and job description files.

**Request:**

- Content-Type: `multipart/form-data`
- Body:
  - `resume` (file): Resume file (PDF or DOCX)
  - `jd` (file): Job description file (PDF or DOCX)

**Response:**

```json
{
  "message": "Files uploaded successfully",
  "session_id": "abc123def456...",
  "resume_filename": "resume.pdf",
  "jd_filename": "job_description.pdf"
}
```

**Error Responses:**

- `400`: Missing files or invalid format
- `500`: Server error

---

### 3. Analyze Resume

**POST** `/api/analyze`

Analyze resume against job description using AI.

**Request:**

```json
{
  "session_id": "abc123def456..."
}
```

**Response:**

```json
{
  "message": "Analysis completed successfully",
  "analysis": {
    "compatibility_score": 85,
    "strengths": [
      "Strong technical skills in Python and React",
      "Relevant experience in full-stack development",
      "Good project portfolio"
    ],
    "gaps": ["Missing cloud platform experience", "Limited DevOps knowledge"],
    "improvements": [
      "Add specific metrics to achievements",
      "Include cloud certifications if available",
      "Highlight leadership experiences",
      "Add keywords: Docker, Kubernetes, AWS"
    ],
    "keywords_missing": ["Docker", "Kubernetes", "AWS", "CI/CD"],
    "overall_feedback": "Your resume shows strong technical foundation..."
  }
}
```

**Error Responses:**

- `400`: Invalid session ID
- `500`: Analysis failed

---

### 4. Start Interview

**POST** `/api/interview/start`

Start a mock interview session with AI-generated questions.

**Request:**

```json
{
  "session_id": "abc123def456...",
  "num_questions": 5
}
```

**Response:**

```json
{
  "message": "Interview started successfully",
  "total_questions": 5,
  "questions": [
    {
      "id": 1,
      "question": "Can you describe your experience with React?",
      "type": "technical",
      "difficulty": "medium",
      "focus_area": "React development"
    },
    {
      "id": 2,
      "question": "Tell me about a challenging project you worked on.",
      "type": "behavioral",
      "difficulty": "medium",
      "focus_area": "Problem-solving"
    }
  ]
}
```

**Error Responses:**

- `400`: Invalid session ID or analysis not performed
- `500`: Failed to generate questions

---

### 5. Get Interview Questions

**GET** `/api/interview/questions/{session_id}`

Retrieve interview questions for a session.

**Response:**

```json
{
  "questions": [...],
  "total_questions": 5
}
```

**Error Responses:**

- `404`: Session not found or interview not started

---

### 6. Submit Answer

**POST** `/api/interview/answer`

Submit answer to an interview question and get AI feedback.

**Request:**

```json
{
  "session_id": "abc123def456...",
  "question_id": 1,
  "answer": "I have 2 years of experience with React..."
}
```

**Response:**

```json
{
  "message": "Answer submitted successfully",
  "evaluation": {
    "score": 7.5,
    "feedback": "Good answer with specific examples. Could improve by adding more technical details.",
    "strengths": [
      "Provided specific project examples",
      "Mentioned relevant technologies"
    ],
    "improvements": [
      "Add more details about challenges faced",
      "Discuss performance optimization techniques"
    ],
    "ideal_answer_hints": "An ideal answer would include specific React hooks used, state management approach, and performance considerations."
  }
}
```

**Error Responses:**

- `400`: Invalid session ID or empty answer
- `404`: Question not found or interview not started
- `500`: Evaluation failed

---

### 7. Get Interview Results

**GET** `/api/interview/results/{session_id}`

Get complete interview results with all evaluations.

**Response:**

```json
{
  "total_questions": 5,
  "answered_questions": 5,
  "average_score": 7.8,
  "total_score": 39,
  "max_possible_score": 50,
  "evaluations": [
    {
      "question_id": 1,
      "evaluation": {
        "score": 7.5,
        "feedback": "...",
        "strengths": [...],
        "improvements": [...]
      }
    }
  ],
  "questions": [...]
}
```

**Error Responses:**

- `404`: Session not found, interview not started, or no answers submitted

---

## Error Response Format

All error responses follow this format:

```json
{
  "error": "Error message description"
}
```

## Rate Limiting

Currently, no rate limiting is implemented. This should be added for production use.

## File Size Limits

- Maximum file size: 16 MB
- Supported formats: PDF, DOCX

## Notes

- Session data is stored in memory (use database for production)
- All AI responses use GPT-3.5-turbo model
- Response times depend on OpenAI API latency (typically 2-5 seconds)
