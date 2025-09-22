# South African Universities Explorer

A responsive and user-friendly web application to discover and explore universities across South Africa. This project fetches data from the Hipo Labs University API, displays it in a clean, card-based interface, and allows users to search and filter the results in real-time.


## Features

-   **Dynamic Data Fetching**: Asynchronously loads university data from a public API.
-   **Responsive Design**: A mobile-first design that looks great on desktops, tablets, and phones.
-   **Live Search**: Instantly search for universities by name, province, or domain.
-   **Category Filtering**: Filter universities by predefined categories like "Public", "Private", or by major provinces (Gauteng, Western Cape, etc.).
-   **Dynamic University Count**: See how many universities match your current search or filter criteria.
-   **Loading State**: A spinner indicates that data is being fetched.
-   **Smooth Animations**: Subtle fade-in animations for university cards and a smooth "scroll to top" button enhance the user experience.
-   **Error Handling**: Displays a user-friendly message if the API data fails to load.
-   **Duplicate Removal**: Cleans the incoming API data to ensure each university is listed only once.

## Tech Stack

-   **HTML5**: For the structure and content of the application.
-   **CSS3**: For styling, layout (Grid), responsiveness, and animations.
-   **JavaScript (ES6+)**: For DOM manipulation, event handling, API interaction (`fetch`), and filtering logic.

### Dependencies

-   **Font Awesome**: For icons used throughout the application.
-   **Google Fonts**: Uses 'Open Sans' and 'Montserrat' for typography.
-   **Hipo Labs University API**: As the data source for university information.

## How It Works

1.  **`index.html`**: Sets up the basic structure of the page, including the header, search bar, filter controls, university grid container, and footer.
2.  **`style.css`**: Defines the visual appearance. It uses CSS variables for a consistent color theme, Flexbox and Grid for layout, and media queries for responsiveness.
3.  **`script.js`**:
    -   On page load (`DOMContentLoaded`), it triggers the `fetchData` function.
    -   `fetchData` sends a request to `http://universities.hipolabs.com/search?country=South+Africa`.
    -   Once the data is received, it's processed by `removeDuplicates` to prevent repeat entries.
    -   `displayUniversities` dynamically creates and injects a "card" for each university into the DOM.
    -   Event listeners on the search input and filter buttons trigger `filterUniversities` or `filterByCategory` to update the displayed results based on user input.

## Getting Started

To run this project locally, you just need a modern web browser.

1.  Clone the repository or download the files (`index.html`, `style.css`, `script.js`).
2.  Open the `index.html` file in your web browser.

No special build steps or local server is required, as it's a client-side application.

## Code Structure

```
/
├── index.html      # The main HTML file
├── style.css       # All styles for the application
└── script.js       # All JavaScript logic
```

## Possible Future Improvements

-   **Advanced Filtering**: Implement multi-select filters (e.g., show results from Gauteng AND Western Cape).
-   **Pagination**: For larger datasets, add pagination to improve performance and user experience.
-   **More Data**: Enhance university cards with more details if the API provides them (e.g., university logos).
-   **Dark Mode**: Add a theme-switcher for a dark mode option.
-   **Unit Tests**: Write tests for the filtering and data manipulation functions in `script.js`.

## Acknowledgements

-   Data provided by the Hipo Labs University API.
-   Icons by Font Awesome.


