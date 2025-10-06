from flask import Blueprint, request, jsonify, current_app
from app.utils.file_handler import save_file, allowed_file
import os

upload_bp = Blueprint('upload', __name__)

# Temporary storage for session data (in production, use a database)
sessions = {}

@upload_bp.route('/upload', methods=['POST'])
def upload_files():
    """Upload resume and job description files"""
    
    try:
        # Check if files are present
        if 'resume' not in request.files or 'jd' not in request.files:
            return jsonify({
                'error': 'Both resume and job description files are required'
            }), 400
        
        resume_file = request.files['resume']
        jd_file = request.files['jd']
        
        # Validate files
        if resume_file.filename == '' or jd_file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not (allowed_file(resume_file.filename) and allowed_file(jd_file.filename)):
            return jsonify({'error': 'Invalid file format. Only PDF and DOCX allowed'}), 400
        
        # Save files
        upload_folder = current_app.config['UPLOAD_FOLDER']
        
        resume_path = save_file(resume_file, upload_folder, prefix='resume')
        jd_path = save_file(jd_file, upload_folder, prefix='jd')
        
        if not resume_path or not jd_path:
            return jsonify({'error': 'Error saving files'}), 500
        
        # Create session ID
        session_id = os.urandom(16).hex()
        
        # Store session data
        sessions[session_id] = {
            'resume_path': resume_path,
            'jd_path': jd_path,
            'resume_filename': resume_file.filename,
            'jd_filename': jd_file.filename
        }
        
        return jsonify({
            'message': 'Files uploaded successfully',
            'session_id': session_id,
            'resume_filename': resume_file.filename,
            'jd_filename': jd_file.filename
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@upload_bp.route('/session/<session_id>', methods=['GET'])
def get_session(session_id):
    """Get session information"""
    
    if session_id not in sessions:
        return jsonify({'error': 'Session not found'}), 404
    
    session_data = sessions[session_id]
    
    return jsonify({
        'session_id': session_id,
        'resume_filename': session_data.get('resume_filename'),
        'jd_filename': session_data.get('jd_filename')
    }), 200
