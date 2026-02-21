#!/usr/bin/env python3
"""
ReWear Setup Verification Script
Checks if all required components are properly configured
"""

import os
import sys
import json
from pathlib import Path

def check_file(path, description):
    """Check if a file exists"""
    if os.path.exists(path):
        print(f"✓ {description}: {path}")
        return True
    else:
        print(f"✗ {description} missing: {path}")
        return False

def check_directory(path, description):
    """Check if a directory exists"""
    if os.path.isdir(path):
        print(f"✓ {description}: {path}")
        return True
    else:
        print(f"✗ {description} missing: {path}")
        return False

def check_python_version():
    """Check Python version"""
    version = sys.version_info
    if version.major >= 3 and version.minor >= 8:
        print(f"✓ Python version: {version.major}.{version.minor}.{version.micro}")
        return True
    else:
        print(f"✗ Python version too old: {version.major}.{version.minor}.{version.micro} (need 3.8+)")
        return False

def check_node():
    """Check if Node.js is installed"""
    try:
        import subprocess
        result = subprocess.run(['node', '--version'], capture_output=True, text=True)
        if result.returncode == 0:
            print(f"✓ Node.js installed: {result.stdout.strip()}")
            return True
    except:
        pass
    print("✗ Node.js not found (required for frontend)")
    return False

def main():
    print("=" * 60)
    print("ReWear Setup Verification")
    print("=" * 60)
    print()
    
    checks = []
    
    # System checks
    print("System Requirements:")
    checks.append(check_python_version())
    checks.append(check_node())
    print()
    
    # Backend checks
    print("Backend Files:")
    checks.append(check_directory("backend", "Backend directory"))
    checks.append(check_file("backend/main.py", "Main FastAPI app"))
    checks.append(check_file("backend/models.py", "Database models"))
    checks.append(check_file("backend/schemas.py", "Pydantic schemas"))
    checks.append(check_file("backend/database.py", "Database config"))
    checks.append(check_file("backend/requirements.txt", "Python dependencies"))
    checks.append(check_file("backend/.env", "Environment variables"))
    checks.append(check_directory("backend/auth", "Auth module"))
    checks.append(check_directory("backend/items", "Items module"))
    checks.append(check_directory("backend/utils", "Utils module"))
    print()
    
    # Frontend checks
    print("Frontend Files:")
    checks.append(check_directory("frontend", "Frontend directory"))
    checks.append(check_file("frontend/package.json", "Package config"))
    checks.append(check_file("frontend/vite.config.ts", "Vite config"))
    checks.append(check_file("frontend/index.html", "HTML entry point"))
    checks.append(check_directory("frontend/src", "Source directory"))
    checks.append(check_directory("frontend/src/app", "App directory"))
    checks.append(check_file("frontend/src/app/App.tsx", "Main App component"))
    checks.append(check_directory("frontend/src/app/api", "API client"))
    checks.append(check_directory("frontend/src/app/pages", "Pages"))
    checks.append(check_directory("frontend/src/app/components", "Components"))
    checks.append(check_directory("frontend/src/app/context", "Context"))
    print()
    
    # Documentation checks
    print("Documentation:")
    checks.append(check_file("README.md", "Main README"))
    checks.append(check_file("SETUP.md", "Setup guide"))
    checks.append(check_file("API_TESTING.md", "API testing guide"))
    checks.append(check_file("backend/README.md", "Backend README"))
    checks.append(check_file("frontend/README.md", "Frontend README"))
    print()
    
    # Scripts checks
    print("Setup Scripts:")
    checks.append(check_file("setup-backend.bat", "Backend setup (Windows)"))
    checks.append(check_file("setup-frontend.bat", "Frontend setup (Windows)"))
    checks.append(check_file("start-backend.bat", "Backend start (Windows)"))
    checks.append(check_file("start-frontend.bat", "Frontend start (Windows)"))
    checks.append(check_file("setup-backend.sh", "Backend setup (Unix)"))
    checks.append(check_file("setup-frontend.sh", "Frontend setup (Unix)"))
    checks.append(check_file("start-backend.sh", "Backend start (Unix)"))
    checks.append(check_file("start-frontend.sh", "Frontend start (Unix)"))
    print()
    
    # Summary
    print("=" * 60)
    passed = sum(checks)
    total = len(checks)
    percentage = (passed / total) * 100
    
    print(f"Results: {passed}/{total} checks passed ({percentage:.1f}%)")
    print()
    
    if passed == total:
        print("✓ All checks passed! Your setup is complete.")
        print()
        print("Next steps:")
        print("1. Run setup scripts (setup-backend and setup-frontend)")
        print("2. Start backend server (start-backend)")
        print("3. Start frontend server (start-frontend)")
        print("4. Open http://localhost:5173 in your browser")
        return 0
    else:
        print("✗ Some checks failed. Please review the output above.")
        print()
        print("Common fixes:")
        print("- Install Python 3.8+ from python.org")
        print("- Install Node.js 18+ from nodejs.org")
        print("- Ensure you're in the project root directory")
        return 1

if __name__ == "__main__":
    sys.exit(main())
