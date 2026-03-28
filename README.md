# BadMonkey

This project is a .NET 10 AI-enabled ASP.NET application with a React front-end, designed for building the BadMonkey engine. It includes integration with Google Stitch for UI design capabilities.

## Project Structure

The solution consists of two main parts:

*   **`BadMonkey/Api/`**: This directory contains the .NET 10 ASP.NET Core Web API project. It acts as the backend engine for the application.
*   **`BadMonkey/ClientApp/`**: This directory contains the React front-end application. It is built using Vite and TypeScript, and it integrates the `@google/stitch-sdk` to demonstrate UI design generation.

## Workflows

The repository includes GitHub Actions workflows located in `.github/workflows/`:

*   **`build-test.yml`**: Automatically builds the .NET API and builds/lints the React front-end on pushes and pull requests to the `master`/`main` branches.
*   **`ui-design-stitch.yml`**: A manual workflow (workflow_dispatch) designed to demonstrate integration with Google Stitch for generating UI components based on text prompts. (Note: Requires proper API key configuration to function fully).

## Update Strategy

To modify the application, follow these guidelines:

1.  **Backend Changes:** Modify the C# code in the `BadMonkey/Api` directory. Use the .NET CLI (`dotnet`) for adding packages, building, and testing.
2.  **Frontend Changes:** Modify the TypeScript/React code in the `BadMonkey/ClientApp` directory. Use npm (`npm install`, `npm run build`, etc.) for managing dependencies and building the UI.
3.  **UI Design with Stitch:** To generate new UI designs, utilize the `StitchComponent` located in `BadMonkey/ClientApp/src/components/` or trigger the GitHub Actions workflow. Ensure you have obtained and configured the necessary API keys from stitch.withgoogle.com.

## Runtime Invocations

### Running the Backend (API)

1.  Navigate to the API directory:
    ```bash
    cd BadMonkey/Api
    ```
2.  Run the application using the .NET CLI:
    ```bash
    dotnet run
    ```
    The API will start listening on the configured ports (usually `http://localhost:5000` or `https://localhost:5001`, check `Properties/launchSettings.json`).

### Running the Frontend (ClientApp)

1.  Navigate to the ClientApp directory:
    ```bash
    cd BadMonkey/ClientApp
    ```
2.  Install dependencies (if not already done):
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    The Vite development server will start, typically available at `http://localhost:5173`.
