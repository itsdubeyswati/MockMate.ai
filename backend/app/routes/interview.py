from flask import Blueprint, request, jsonify
from app.services.ai_service import AIService
from app.routes.upload import sessions

interview_bp = Blueprint('interview', __name__)

@interview_bp.route('/interview/start', methods=['POST'])
def start_interview():
    """Start a mock interview session"""
    
    try:
        data = request.get_json()
        session_id = data.get('session_id')
        num_questions = data.get('num_questions', 5)
        
        if not session_id or session_id not in sessions:
            return jsonify({'error': 'Invalid session ID'}), 400
        
        session_data = sessions[session_id]
        
        # Check if documents are parsed
        if 'resume_text' not in session_data or 'jd_text' not in session_data:
            return jsonify({'error': 'Please analyze resume first'}), 400
        
        # Generate interview questions
        ai_service = AIService()
        questions = ai_service.generate_interview_questions(
            session_data['resume_text'],
            session_data['jd_text'],
            num_questions
        )
        
        # Store interview data in session
        session_data['interview'] = {
            'questions': questions,
            'current_question': 0,
            'answers': [],
            'evaluations': []
        }
        
        return jsonify({
            'message': 'Interview started successfully',
            'total_questions': len(questions),
            'questions': questions
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Failed to start interview: {str(e)}'}), 500

@interview_bp.route('/interview/questions/<session_id>', methods=['GET'])
def get_questions(session_id):
    """Get interview questions for a session"""
    
    if session_id not in sessions:
        return jsonify({'error': 'Session not found'}), 404
    
    session_data = sessions[session_id]
    
    if 'interview' not in session_data:
        return jsonify({'error': 'Interview not started'}), 404
    
    return jsonify({
        'questions': session_data['interview']['questions'],
        'total_questions': len(session_data['interview']['questions'])
    }), 200

@interview_bp.route('/interview/answer', methods=['POST'])
def submit_answer():
    """Submit answer to an interview question and get feedback"""
    
    try:
        data = request.get_json()
        session_id = data.get('session_id')
        question_id = data.get('question_id')
        answer = data.get('answer')
        
        if not session_id or session_id not in sessions:
            return jsonify({'error': 'Invalid session ID'}), 400
        
        if not answer or answer.strip() == '':
            return jsonify({'error': 'Answer cannot be empty'}), 400
        
        session_data = sessions[session_id]
        
        if 'interview' not in session_data:
            return jsonify({'error': 'Interview not started'}), 404
        
        interview_data = session_data['interview']
        questions = interview_data['questions']
        
        # Find the question
        question_obj = next((q for q in questions if q['id'] == question_id), None)
        
        if not question_obj:
            return jsonify({'error': 'Question not found'}), 404
        
        # Evaluate answer using AI
        ai_service = AIService()
        evaluation = ai_service.evaluate_answer(
            question_obj['question'],
            answer,
            session_data['jd_text'],
            session_data['resume_text']
        )
        
        # Store answer and evaluation
        interview_data['answers'].append({
            'question_id': question_id,
            'answer': answer
        })
        
        interview_data['evaluations'].append({
            'question_id': question_id,
            'evaluation': evaluation
        })
        
        return jsonify({
            'message': 'Answer submitted successfully',
            'evaluation': evaluation
        }), 200
        
    except Exception as e:
        return jsonify({'error': f'Failed to evaluate answer: {str(e)}'}), 500

@interview_bp.route('/interview/results/<session_id>', methods=['GET'])
def get_interview_results(session_id):
    """Get complete interview results with all evaluations"""
    
    if session_id not in sessions:
        return jsonify({'error': 'Session not found'}), 404
    
    session_data = sessions[session_id]
    
    if 'interview' not in session_data:
        return jsonify({'error': 'Interview not started'}), 404
    
    interview_data = session_data['interview']
    
    # Calculate overall statistics
    evaluations = interview_data.get('evaluations', [])
    
    if not evaluations:
        return jsonify({'error': 'No answers submitted yet'}), 404
    
    total_score = sum(eval_data['evaluation']['score'] for eval_data in evaluations)
    average_score = total_score / len(evaluations)
    
    return jsonify({
        'total_questions': len(interview_data['questions']),
        'answered_questions': len(evaluations),
        'average_score': round(average_score, 2),
        'total_score': total_score,
        'max_possible_score': len(evaluations) * 10,
        'evaluations': evaluations,
        'questions': interview_data['questions']
    }), 200
