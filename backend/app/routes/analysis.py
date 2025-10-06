from flask import Blueprint, request, jsonify
from app.services.ai_service import AIService
from app.utils.document_parser import DocumentParser
from app.routes.upload import sessions

analysis_bp = Blueprint('analysis', __name__)

@analysis_bp.route('/analyze', methods=['POST'])
def analyze_resume():
    """Analyze resume against job description"""
    
    try:
        data = request.get_json()
        session_id = data.get('session_id')
        
        if not session_id or session_id not in sessions:
            return jsonify({'error': 'Invalid session ID'}), 400
        
        session_data = sessions[session_id]
        
        # Parse documents
        resume_text = DocumentParser.parse_document(session_data['resume_path'])
        jd_text = DocumentParser.parse_document(session_data['jd_path'])
        
        # Store parsed text in session
        session_data['resume_text'] = resume_text
        session_data['jd_text'] = jd_text
        
        # Analyze using AI
        ai_service = AIService()
        analysis_result = ai_service.analyze_resume(resume_text, jd_text)
        
        # Store analysis in session
        session_data['analysis'] = analysis_result
        
        return jsonify({
            'message': 'Analysis completed successfully',
            'analysis': analysis_result
        }), 200
        
    except ValueError as e:
        return jsonify({'error': str(e)}), 400
    except Exception as e:
        return jsonify({'error': f'Analysis failed: {str(e)}'}), 500

@analysis_bp.route('/analysis/<session_id>', methods=['GET'])
def get_analysis(session_id):
    """Get previously generated analysis"""
    
    if session_id not in sessions:
        return jsonify({'error': 'Session not found'}), 404
    
    session_data = sessions[session_id]
    
    if 'analysis' not in session_data:
        return jsonify({'error': 'Analysis not yet performed'}), 404
    
    return jsonify({
        'analysis': session_data['analysis']
    }), 200
