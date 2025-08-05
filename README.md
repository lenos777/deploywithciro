# Javohir Hakimov - Personal Website/Portfolio

This is the source code for Javohir Hakimov's personal website and portfolio, built with modern web technologies.

## Features

- Responsive design
- Server-side rendering
- File uploads
- MongoDB database integration
- RESTful API

## Prerequisites

- Node.js 18+
- npm 9+
- MongoDB (local or Atlas)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd javohir-hakimov
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

## Building for Production

```bash
# Build both client and server
npm run build

# Start production server
npm start
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions to a VPS.

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
PORT=4000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
UPLOAD_DIR=./public/uploads
MAX_FILE_SIZE=10485760
ALLOWED_ORIGINS=*
```

## License

This project is private and confidential.
# deploy
