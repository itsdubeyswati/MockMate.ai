import os
from openai import OpenAI
import json

class AIService:
    """AI Service using OpenAI API for resume analysis and interview generation"""
    
    def __init__(self):
        api_key = os.getenv('OPENAI_API_KEY')
        if not api_key:
            raise ValueError("OPENAI_API_KEY not found in environment variables")
        self.client = OpenAI(api_key=api_key)
        self.model = "gpt-3.5-turbo"
    
    def analyze_resume(self, resume_text, jd_text):
        """Analyze resume against job description"""
        
        prompt = f"""You are an expert HR recruiter and career coach. Analyze the following resume against the job description and provide detailed feedback.

Job Description:
{jd_text}

Resume:
{resume_text}

Please provide a comprehensive analysis in the following JSON format:
{{
    "compatibility_score": <number between 0-100>,
    "strengths": [list of 3-5 key strengths that match the JD],
    "gaps": [list of 3-5 areas where the resume doesn't match the JD],
    "improvements": [list of 5-7 specific, actionable suggestions to improve the resume],
    "keywords_missing": [list of important keywords from JD missing in resume],
    "overall_feedback": "A detailed paragraph summarizing the analysis"
}}

Be specific, constructive, and actionable in your feedback."""

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are an expert HR recruiter and career coach. Always respond with valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                response_format={"type": "json_object"}
            )
            
            result = json.loads(response.choices[0].message.content)
            return result
            
        except Exception as e:
            raise Exception(f"Error analyzing resume: {str(e)}")
    
    def generate_interview_questions(self, resume_text, jd_text, num_questions=5):
        """Generate interview questions based on resume and JD"""
        
        prompt = f"""You are an expert technical interviewer. Based on the job description and candidate's resume, generate {num_questions} relevant interview questions.

Job Description:
{jd_text}

Resume:
{resume_text}

Generate questions that:
1. Test technical skills mentioned in the JD
2. Explore candidate's experience mentioned in resume
3. Include behavioral questions
4. Include scenario-based questions
5. Vary in difficulty from medium to hard

Provide response in the following JSON format:
{{
    "questions": [
        {{
            "id": 1,
            "question": "Question text",
            "type": "technical/behavioral/scenario",
            "difficulty": "medium/hard",
            "focus_area": "specific skill or competency being tested"
        }},
        ...
    ]
}}"""

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are an expert technical interviewer. Always respond with valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.8,
                response_format={"type": "json_object"}
            )
            
            result = json.loads(response.choices[0].message.content)
            return result.get('questions', [])
            
        except Exception as e:
            raise Exception(f"Error generating questions: {str(e)}")
    
    def evaluate_answer(self, question, answer, jd_text, resume_text):
        """Evaluate candidate's answer to an interview question"""
        
        prompt = f"""You are an expert interviewer evaluating a candidate's answer.

Job Description Context:
{jd_text[:500]}...

Resume Context:
{resume_text[:500]}...

Question: {question}

Candidate's Answer: {answer}

Evaluate the answer and provide feedback in the following JSON format:
{{
    "score": <number between 0-10>,
    "feedback": "Detailed feedback on the answer (2-3 sentences)",
    "strengths": [list of 2-3 strengths in the answer],
    "improvements": [list of 2-3 specific improvements],
    "ideal_answer_hints": "Brief hints on what an ideal answer would include"
}}

Be constructive, specific, and encouraging."""

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are an expert interviewer providing constructive feedback. Always respond with valid JSON."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                response_format={"type": "json_object"}
            )
            
            result = json.loads(response.choices[0].message.content)
            return result
            
        except Exception as e:
            raise Exception(f"Error evaluating answer: {str(e)}")
