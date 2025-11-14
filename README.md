# 🔐 Post-Quantum Cryptography Comparison Demo

A full-stack web application that compares classical cryptographic algorithms with post-quantum cryptographic algorithms, demonstrating the performance differences and security implications of quantum-safe cryptography.

## 🌟 Features

- **Interactive Comparison**: Compare X25519 (classical) vs Kyber512/Kyber768 (post-quantum)
- **Real-time Performance Metrics**: Key generation, encapsulation, and decapsulation timing
- **Visual Analytics**: Interactive charts showing performance comparisons
- **Responsive Design**: Modern UI built with Next.js and Tailwind CSS
- **Fallback Support**: Mock data when backend is unavailable
- **API-First Architecture**: RESTful FastAPI backend with comprehensive endpoints

## 🏗️ Architecture

```
├── Frontend (Next.js + React + TypeScript)
│   ├── Interactive comparison interface
│   ├── Performance visualization charts
│   └── Responsive data tables
│
└── Backend (FastAPI + Python)
    ├── Cryptographic algorithm simulation
    ├── RESTful API endpoints
    └── CORS-enabled for development
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.8+
- Git

### Backend Setup
```bash
# Navigate to backend directory
cd pqc_backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\Activate.ps1
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn[standard] pydantic

# Start the server
python main.py
```
Backend runs on: `http://localhost:8000`

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```
Frontend runs on: `http://localhost:3000`

## 📡 API Endpoints

- `GET /api/compare` - Get algorithm comparison with default parameters
- `POST /api/compare` - Get algorithm comparison with custom iterations
- `GET /api/status` - Check backend health status
- `GET /health` - Basic health check

## 🔬 Algorithm Comparison

| Algorithm | Type | Security Level | Key Size | Performance |
|-----------|------|----------------|----------|-------------|
| **X25519** | Classical ECDH | Quantum-vulnerable | 32 bytes | Very Fast (0.06-0.12ms) |
| **Kyber512** | Post-Quantum KEM | Quantum-safe | 736 bytes | Moderate (0.7-0.8ms) |
| **Kyber768** | Post-Quantum KEM | High Quantum-safe | 1088 bytes | Slower (1.0-1.2ms) |

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Charts**: Recharts
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.8+
- **Data Validation**: Pydantic
- **Server**: Uvicorn ASGI

## 📊 Performance Metrics

The application measures and compares:
- **Key Generation Time**: Time to generate cryptographic keys
- **Encapsulation Time**: Time to encapsulate shared secrets
- **Decapsulation Time**: Time to decapsulate shared secrets
- **Key Sizes**: Public key, ciphertext, and shared secret sizes

## 🔒 Security Considerations

- **Classical Algorithms**: Vulnerable to quantum attacks using Shor's algorithm
- **Post-Quantum Algorithms**: Resistant to both classical and quantum attacks
- **Future-Proofing**: Preparation for the quantum computing era

## 🚧 Development

### Project Structure
```
├── app/                    # Next.js pages
├── components/            # React components
├── lib/                   # Utility functions and API client
├── pqc_backend/          # FastAPI backend
├── public/               # Static assets
└── styles/              # Global styles
```

### Adding New Algorithms
1. Update the backend `AlgorithmResult` model
2. Add algorithm implementation in `compare_algorithms()`
3. Update frontend interfaces if needed

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📚 Learn More

- [NIST Post-Quantum Cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Kyber Algorithm Specification](https://pq-crystals.org/kyber/)
- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)

---

**⚡ Built for demonstrating the importance of quantum-safe cryptography in modern applications**