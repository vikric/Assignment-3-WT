# Workorder ?

## Issue 3

As a developer, I want to manage dependencies and organize scripts I use often.  
Depending on the program environment used, make sure to use manifest files according to best practices.

## Issue 2

As a developer, I want to reuse code.

- [ ] I am looking for packages that solve a problem before I implement my own solution. (not general OAuth packages though)

- [ ] Before I use a package, I validate the package by checking when it was last updated and how many people use it.

## Issue 1

As a developer, I want the code to be clear and well-structured

- [ ] The code is split into well defined parts.

## Issue 5

As a developer, I want the source code to follow a coding standard.

## Issue 14

The web application must use the RESTful API you built in the previous assignment (API) as its data source. The front-end should fetch data from the API — not read directly from a database or local files.

- [ ] The application fetches data from the API built in the previous assignment.
- [ ] API requests are handled properly (loading states, error handling).

## Issue 15

As a user, I want to log in to the dashboard using a third-party OAuth provider so that I can securely access the application and its data.

The dashboard must authenticate users via OAuth 2.0 using a third-party provider (e.g. GitHub, Google, or GitLab). After the user authenticates with the OAuth provider, the dashboard maps their identity to a user in your WT1 API (via its existing register/login endpoints) and obtains a JWT. All subsequent API requests use this JWT for authorization.

![alt text](image.png)

- [ ] Users authenticate via OAuth 2.0 with a third-party provider (e.g. GitHub, Google, or GitLab).
- [ ] Unauthenticated users are redirected to the OAuth login flow.
- [ ] The OAuth authorization code exchange is handled server-side (client secret is never exposed to the browser).
- [ ] After OAuth, the user's identity is mapped to the API user (auto-register if new, or log in if existing) and a JWT is obtained.

- [ ] The JWT is stored securely and sent with all API requests.

- [ ] The application handles expired or invalid tokens gracefully (e.g. re-authenticate, show an error).

- [ ] Users can log out and their session/token is cleared.

## Issue 8

As a developer and end-user, I want the keys and tokens to be handled correctly.

- [ ] The keys and tokens should not be version controlled by git.

- [ ] Different keys and secrets are used in development and in production.

## Issue 11

As a user, I want to see an interactive graphical representation of the data

The application must include at least one data visualization (chart, map, graph, etc.) that is interactive.

- [ ] At least one visualization is rendered using a visualization library (e.g. D3.js, Chart.js, Plotly, or similar).
- [ ] The visualization updates dynamically based on the data fetched from the API.
- [ ] The user can interact with the visualization in a meaningful way (e.g. hover for details, click to drill down, zoom, pan, or filter).
- [ ] The visualization handles 10 000+ data points without dumping all raw data into a single chart — data is aggregated, summarized, grouped, or otherwise adapted for meaningful display.

- [ ] The chosen aggregation/adaptation strategy is appropriate for the data type (e.g. averages over time periods, counts per category, geographic clustering, top-N with drill-down, etc.).

- [ ] The user can navigate from high-level overviews to more detailed views of the data (e.g. zoom into a time range, click a category to see its items, paginate through results).

## Issue 13

As an end-user, I want the web application to load efficiently even with a large amount of data.

- [ ] The application does not fetch the entire dataset at once — use pagination, lazy loading, or on-demand requests to load only the data that is needed.
- [ ] Filtering, sorting, and other interactions respond without excessive delay.
- [ ] Long-running operations show a loading indicator or progress feedback to the user.
- [ ] The application uses at least one deliberate performance strategy (e.g. efficient API queries, caching, background processing, debounced requests, or server-side aggregation).

## Issue 4

As a developer, I want to document the source code.

- [ ] All classes are documented.
- [ ] All functions/methods, except anonymous ones, are documented.

- [ ] Code hard to understand is documented with line comments.

## Issue 7

As an end-user, I want to access the service over the internet.

The services created need to be accessible over the public internet.

- [ ] HTTPS must be enforced. The application should respond on HTTP, but this should result in a redirect to HTTPS.

- [ ] The services must be resilient against application crashes. The services should restart automatically.

- [ ] The services must be operational in a "production" environment. Only packages necessary for the operational needs should be installed (no development dependencies).

## Issue 6

As a student, I want it to be possible for the examiner to follow the creation of the application.

There must be a complete commit history in all projects when submitting the assignment. To ensure this, make commits often and follow the guidelines at Coursepress Manual, Git Commit Messages.

- [ ] I can show a complete commit history in all projects.

- [ ] I have at least 20 commits (negotiable) in total.
- [ ] I have a .gitignore file in every project to control that no unnecessary files are committed.

## Issue 12

## Closed?

As a developer, I want to use a specific version of Elastic Search

- [ ] Use Elasticsearch version 6.8.22 or higher
