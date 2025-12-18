# MS Pilot Application Structure

This document outlines the complete architecture of the MS Pilot application, including the sitemap, the purpose of each component, the Genkit AI flows, and the data schema that ties everything together.

---

## I. Sitemap & Page Descriptions

The application follows a simple, flat routing structure.

-   **/ (Root)**
    -   **File:** `src/app/page.tsx`
    -   **Purpose:** A minimalist, black splash page that acts as the primary entry point. It presents the project's title and offers two clear choices: "Read White Paper" or "Make Algorithm." It is designed to be a simple, focused choice for the user.

-   **/dashboard**
    -   **File:** `src/app/dashboard/page.tsx`
    -   **Purpose:** The main interactive hub of the application where algorithm co-creation happens. This page contains two primary modes of creation:
        1.  **AI-Led Co-Creation:** A conversational interface where the user can "spin the wheel" to start a dialogue with the AI. The AI asks questions to explore a topic, and the conversation history is used to synthesize a new algorithm.
        2.  **Human-Led Creation:** A form-based interface where a user can manually define the steps of an algorithm from scratch.

-   **/case-studies**
    -   **File:** `src/app/case-studies/page.tsx`
    -   **Purpose:** Demonstrates how the core MS Pilot algorithms can be combined to solve complex, real-world business problems for companies like Airbnb and DHL.

-   **/whitepaper**
    -   **File:** `src/app/whitepaper/page.tsx`
    -   **Purpose:** Displays the full `whitepaper.md` content, explaining the core philosophy of MS Pilot and the theory of creating algorithms through vector concepts.

-   **/about**
    -   **File:** `src/app/about/page.tsx`
    -   **Purpose:** Provides background information on the MS Pilot project and its core principles.

-   **/partnership** & **/speaking**
    -   **Files:** `src/app/partnership/page.tsx`, `src/app/speaking/page.tsx`
    -   **Purpose:** Informational pages outlining opportunities for collaboration, investment, and speaking engagements with the project's creator.

-   **/[tool-name] (e.g., /dimensional-analysis)**
    -   **Files:** `src/app/dimensional-analysis/page.tsx`, etc.
    -   **Purpose:** Each of the eight core algorithms has its own dedicated page. These pages serve as interactive tools allowing users to experiment with a specific mode of algorithmic reasoning. The interaction history from these tools is saved to be used by the Serendipity Engine.

---

## II. Genkit Flows & Their Purpose

Each Genkit flow is an atomic AI skill designed to perform a specific task. They are defined in the `src/ai/flows/` directory.

-   **`spontaneous-conversation.ts`**:
    -   **Purpose:** Kicks off the AI-led dialogue on the dashboard. It takes a random topic and generates an engaging opening line and a set of related questions to set the stage.

-   **`continue-conversation.ts`**:
    -   **Purpose:** The heart of the co-creation dialogue. It takes the current conversation history and generates the AI's next intelligent response, creating a dynamic, back-and-forth exchange.

-   **`propose-summation.ts`**:
    -   **Purpose:** The core AI for the "Human-Led Creation" path. It takes a user's defined problem title and description and proposes a full mathematical summation.

-   **`serendipity-engine.ts`**:
    -   **Purpose:** The core AI for the "AI-Led Co-Creation" path. It analyzes the user's `(Question, Answer)` tuple from the spinner dialogue and synthesizes a new, structured `AlgorithmicSolution` that reflects the user's unique insight. This is the "Spinner's classification engine".

-   **`classify-algorithm-step.ts`**:
    -   **Purpose:** This flow is a lower-level utility that could be used in a more manual algorithm builder. It takes a single step and maps it to a core algorithm. *Note: This is different from `propose-summation`, which generates all steps at once.*

-   **Tool-Specific Flows (`dimensional-analysis.ts`, `comparative-analysis.ts`, etc.)**:
    -   **Purpose:** Each of the eight tool pages is powered by its own dedicated Genkit flow. Each flow is prompted to take specific user inputs and return a structured JSON object containing its analysis, which is then displayed to the user and saved in local storage.

---

## III. Data Flow & Schema (`src/lib/types.ts`)

The entire system is designed to capture user and AI interactions as structured data, which ultimately forms a complete `AlgorithmicSolution`.

1.  **Interaction & Insight Capture:**
    -   As a user interacts with any tool (e.g., Comparative Analysis) or the co-creation dialogue, the inputs and the AI's structured JSON output are saved to the browser's **Local Storage**. Each tool has its own history key (e.g., `comparativeAnalysisHistory`).

2.  **The `AlgorithmicSolution` Schema:**
    -   This is the master schema defined in `src/lib/types.ts`. It's designed to capture the full story of an algorithm's creation.
    -   **`sourceHistory`**: This field holds the raw JSON data pulled from Local Storage. It's the complete, unfiltered record of the user's journey.
    -   **`synthesizedAlgorithm`**: This field holds the clean, structured algorithm produced by either the `serendipityEngine` (for AI-led creation) or the `proposeSummation` flow (for human-led creation).
        -   **`summation`**: This is an array of steps. Each step includes the user's `title`, `description`, and `formula`.

3.  **Synthesis & Saving:**
    -   **AI-Led:** When the user clicks "Send & Synthesize," the `serendipityEngine` flow is called with the `(Question, Answer)` tuple. It returns a fully formed `synthesizedAlgorithm` object.
    -   **Human-Led:** When the user clicks "Propose Summation," the `proposeSummation` flow is called with the user's defined problem. It returns a fully formed `synthesizedAlgorithm` object.
    -   In both cases, a complete `AlgorithmicSolution` object is constructed and saved to the `src/lib/algorithmic-solutions.json` file via the `saveAlgorithm` server action.

This structure ensures that every insight, whether from a human or an AI, is captured in a consistent format, allowing for the final, elegant synthesis of a new algorithm.
