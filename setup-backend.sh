#!/bin/bash
echo "Setting up ReWear Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
echo ""
echo "Backend setup complete!"
echo "Run './start-backend.sh' to start the server."
