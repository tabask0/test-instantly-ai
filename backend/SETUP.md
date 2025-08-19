# Backend Setup

## OpenAI Configuration

1. Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Update the `config.js` file with your API key:
   ```javascript
   export const config = {
     openai: {
       apiKey: "your-actual-openai-api-key-here",
     },
   };
   ```

## Installation

1. Install dependencies:

   ```bash
   yarn install
   ```

2. Run database migrations:

   ```bash
   yarn migrate
   ```

3. Start the development server:
   ```bash
   yarn dev
   ```

The server will run on http://localhost:3001
