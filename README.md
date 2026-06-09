# Iterate: AI-Powered Document Evolution System

Iterate is a local web-based AI collaboration platform that transforms how individuals refine ideas and documents. Built on the principle of human-centered AI assistance, Iterate empowers users to iteratively improve their work through structured, atomic modifications with complete transparency and control.

## Core Features

- **Complete Local Control**: All data stays on your machine (MongoDB).
- **Human-in-the-Loop**: AI proposes, humans decide—every single change.
- **Atomic Modifications**: Review and approve discrete changes individually.
- **Complete Version Control**: Checkpoint-based history with instant restoration.
- **Zero Dependencies**: No external services required (other than Gemini API).

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS, shadcn/ui.
- **Backend**: Next.js API Routes, MongoDB.
- **AI**: Google Gemini 2.0 Flash.
- **Editor**: Monaco Editor.

## Getting Started

### Prerequisites

- Node.js 18.0 or higher
- MongoDB 6.0 or higher (Running locally on port 27017)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Okashanadeem/iterate.git
   cd iterate
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment**:
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/iterate
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the application**:
   ```bash
   npm run dev
   ```

5. **Access the app**:
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `src/app`: Next.js pages and API routes.
- `src/components`: React components (UI, Editor, AI).
- `src/lib`: Shared utilities, AI client, and database connection.
- `src/types`: TypeScript definitions.
- `specs`: Technical specifications and project roadmap.

## License

MIT