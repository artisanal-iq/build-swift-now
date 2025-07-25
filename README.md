# Welcome to your project

## How can I edit this code?

There are several ways of editing your application.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Build the app using `npm run build` and deploy the output with your preferred hosting provider.

## Can I connect a custom domain?

Yes, most hosting providers allow you to connect a custom domain. Follow your provider's instructions for adding DNS records and linking the domain to your deployment.

## Environment Variables

Create a `.env` file in the project root with your Supabase credentials:

```bash
VITE_SUPABASE_URL=<your-supabase-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

These keys are used by the landing page to pull dynamic content from the `page_content` table. The site will fall back to default text if the table isn't reachable.

Additional variables are needed for the intake and call flows:

```bash
VITE_ZAPIER_INTAKE_URL=<optional-zapier-webhook>
VITE_EMAIL_WEBHOOK_URL=<optional-email-webhook>
VITE_CAL_URL=<calcom-embed-url>
VITE_NEWSLETTER_WEBHOOK_URL=<optional-newsletter-endpoint>
VITE_SLACK_WEBHOOK_URL=<optional-slack-webhook>
```
