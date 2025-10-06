import sqlite3
import json
from datetime import datetime
import os

class Database:
    """SQLite database handler for storing interview sessions and results"""
    
    def __init__(self, db_path='interview_prep.db'):
        self.db_path = db_path
        self.init_db()
    
    def get_connection(self):
        """Create and return a database connection"""
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn
    
    def init_db(self):
        """Initialize database tables"""
        conn = self.get_connection()
        cursor = conn.cursor()
        
        # Sessions table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS sessions (
                session_id TEXT PRIMARY KEY,
                resume_filename TEXT,
                jd_filename TEXT,
                resume_path TEXT,
                jd_path TEXT,
                created_at TEXT,
                updated_at TEXT
            )
        ''')
        
        # Analysis results table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS analysis_results (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id TEXT,
                compatibility_score INTEGER,
                strengths TEXT,
                gaps TEXT,
                improvements TEXT,
                keywords_missing TEXT,
                overall_feedback TEXT,
                created_at TEXT,
                FOREIGN KEY (session_id) REFERENCES sessions(session_id)
            )
        ''')
        
        # Interview sessions table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS interview_sessions (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id TEXT,
                questions TEXT,
                created_at TEXT,
                FOREIGN KEY (session_id) REFERENCES sessions(session_id)
            )
        ''')
        
        # Interview answers table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS interview_answers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                session_id TEXT,
                question_id INTEGER,
                question TEXT,
                answer TEXT,
                score REAL,
                feedback TEXT,
                strengths TEXT,
                improvements TEXT,
                created_at TEXT,
                FOREIGN KEY (session_id) REFERENCES sessions(session_id)
            )
        ''')
        
        conn.commit()
        conn.close()
    
    def create_session(self, session_id, resume_filename, jd_filename, resume_path, jd_path):
        """Create a new session"""
        conn = self.get_connection()
        cursor = conn.cursor()
        now = datetime.now().isoformat()
        
        cursor.execute('''
            INSERT INTO sessions (session_id, resume_filename, jd_filename, resume_path, jd_path, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (session_id, resume_filename, jd_filename, resume_path, jd_path, now, now))
        
        conn.commit()
        conn.close()
    
    def save_analysis(self, session_id, analysis_data):
        """Save analysis results"""
        conn = self.get_connection()
        cursor = conn.cursor()
        now = datetime.now().isoformat()
        
        cursor.execute('''
            INSERT INTO analysis_results 
            (session_id, compatibility_score, strengths, gaps, improvements, keywords_missing, overall_feedback, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            session_id,
            analysis_data.get('compatibility_score'),
            json.dumps(analysis_data.get('strengths', [])),
            json.dumps(analysis_data.get('gaps', [])),
            json.dumps(analysis_data.get('improvements', [])),
            json.dumps(analysis_data.get('keywords_missing', [])),
            analysis_data.get('overall_feedback'),
            now
        ))
        
        conn.commit()
        conn.close()
    
    def save_interview_session(self, session_id, questions):
        """Save interview questions"""
        conn = self.get_connection()
        cursor = conn.cursor()
        now = datetime.now().isoformat()
        
        cursor.execute('''
            INSERT INTO interview_sessions (session_id, questions, created_at)
            VALUES (?, ?, ?)
        ''', (session_id, json.dumps(questions), now))
        
        conn.commit()
        conn.close()
    
    def save_interview_answer(self, session_id, question_id, question, answer, evaluation):
        """Save interview answer and evaluation"""
        conn = self.get_connection()
        cursor = conn.cursor()
        now = datetime.now().isoformat()
        
        cursor.execute('''
            INSERT INTO interview_answers 
            (session_id, question_id, question, answer, score, feedback, strengths, improvements, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            session_id,
            question_id,
            question,
            answer,
            evaluation.get('score'),
            evaluation.get('feedback'),
            json.dumps(evaluation.get('strengths', [])),
            json.dumps(evaluation.get('improvements', [])),
            now
        ))
        
        conn.commit()
        conn.close()
    
    def get_session(self, session_id):
        """Get session details"""
        conn = self.get_connection()
        cursor = conn.cursor()
        
        cursor.execute('SELECT * FROM sessions WHERE session_id = ?', (session_id,))
        session = cursor.fetchone()
        
        conn.close()
        
        if session:
            return dict(session)
        return None
    
    def get_analysis(self, session_id):
        """Get analysis results"""
        conn = self.get_connection()
        cursor = conn.cursor()
        
        cursor.execute('SELECT * FROM analysis_results WHERE session_id = ? ORDER BY created_at DESC LIMIT 1', (session_id,))
        result = cursor.fetchone()
        
        conn.close()
        
        if result:
            result_dict = dict(result)
            # Parse JSON fields
            result_dict['strengths'] = json.loads(result_dict['strengths'])
            result_dict['gaps'] = json.loads(result_dict['gaps'])
            result_dict['improvements'] = json.loads(result_dict['improvements'])
            result_dict['keywords_missing'] = json.loads(result_dict['keywords_missing'])
            return result_dict
        return None
