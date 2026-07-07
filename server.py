# My Shoes Hub - Local Development Server
# Run with: py server.py
# Serves static files on http://localhost:8000 and processes contact form submissions.

import os
import json
from http.server import SimpleHTTPRequestHandler, HTTPServer
from datetime import datetime

PORT = 8000

class MyShoesHubHandler(SimpleHTTPRequestHandler):
    def do_POST(self):
        """Handle contact form submissions and mock API routes"""
        if self.path == '/api/contact':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                # Parse request data
                data = json.loads(post_data.decode('utf-8'))
                
                name = data.get('name', '').strip()
                phone = data.get('phone', '').strip()
                interest = data.get('interest', '').strip()
                message = data.get('message', '').strip()
                
                # Server-side validation (matching Zod requirements)
                errors = {}
                if not name or len(name) < 3:
                    errors['name'] = "Name must be at least 3 characters."
                if not phone or not phone.isdigit() or len(phone) != 10:
                    errors['phone'] = "Phone must be exactly 10 digits."
                if not interest:
                    errors['interest'] = "Interest category must be specified."
                if not message or len(message) < 10:
                    errors['message'] = "Message must be at least 10 characters."
                
                if errors:
                    self.send_response(400)
                    self.send_header('Content-Type', 'application/json')
                    self.end_headers()
                    response = {'success': False, 'errors': errors}
                    self.wfile.write(json.dumps(response).encode('utf-8'))
                    return
                
                # Save enquiry locally to enquiries.json
                enquiries_path = os.path.join(os.getcwd(), 'enquiries.json')
                enquiries = []
                
                if os.path.exists(enquiries_path):
                    try:
                        with open(enquiries_path, 'r', encoding='utf-8') as f:
                            enquiries = json.load(f)
                    except Exception as e:
                        print(f"Error reading enquiries file: {e}")
                
                # Append new submission
                new_enquiry = {
                    'name': name,
                    'phone': phone,
                    'interest': interest,
                    'message': message,
                    'timestamp': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                }
                enquiries.append(new_enquiry)
                
                # Save back to file
                with open(enquiries_path, 'w', encoding='utf-8') as f:
                    json.dump(enquiries, f, indent=2, ensure_ascii=False)
                
                # Send success response
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                response = {
                    'success': True,
                    'message': f"Thank you {name}! Your request has been stored locally."
                }
                self.wfile.write(json.dumps(response).encode('utf-8'))
                print(f"[API SUCCESS] Saved enquiry from {name} for {interest}.")
                
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-Type', 'application/json')
                self.end_headers()
                response = {'success': False, 'error': f"Internal Server Error: {str(e)}"}
                self.wfile.write(json.dumps(response).encode('utf-8'))
                print(f"[API ERROR] {str(e)}")
        else:
            self.send_response(404)
            self.end_headers()
            
    def end_headers(self):
        """Add custom headers for CORS & cache-busting during local dev"""
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        super().end_headers()

def run_server():
    server_address = ('', PORT)
    httpd = HTTPServer(server_address, MyShoesHubHandler)
    print(f"\n=======================================================")
    print(f"  My Shoes Hub Local Development Server Active")
    print(f"  Url: http://localhost:{PORT}")
    print(f"  Press Ctrl+C to shut down")
    print(f"=======================================================\n")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
        httpd.server_close()
        print("Server stopped.")

if __name__ == '__main__':
    run_server()
