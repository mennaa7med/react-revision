# React Revision

My React revision: small practice projects from my React course, one folder per project.

## Projects

| Folder | What it does |
| --- | --- |
| `Brand_Website/brand-website` | Vite + React scaffold: the default starter page with a hero image and a counter button. |
| `LoanApplicationForm` | Loan form with name, email and loan amount; submitting opens a modal showing the entered values, plus a reset button. |
| `formstate` | One registration form whose state object covers text inputs, a terms checkbox, gender radios, a framework select and a message textarea, all updated by a single change handler. |
| `props` | Fresh Vite scaffold for the props lesson; no components written yet. |
| `react-practice/react-practice` | Starter page with a `Header` component and inline styles. |
| `react1` | First components exercise: `Header`, `Posts`, `Tags` with a `TagButton`, and a `Post` that renders its children. |
| `react2` | `Post` extended to take `title`, `author` (defaults to "Anonymous"), `description` and children; tags rendered from a `Tag` component. |
| `react3` | Rendering arrays: posts and tasks mapped with keys, a `PostStatus` for published / not published, and a tag list per post. |
| `test` | A form component in `src/assets/Form.jsx` holding name, age and job in one state object; not imported in `App.jsx` yet. |
| `testreact` | Task list with add, edit and delete, plus a counter that increases by three through repeated functional updates. |
| `usestatehook` | Task list split into `AddTask`, `Tasks` and `TasksList`, with the tasks state in `App` and passed down as props. |

## React topics

Tracked against my course: lessons 1-51 done. Covered items are checked, the rest are still to come.

### Setup and first steps

- [x] What React is, and how a React project is structured
- [x] Setting up the environment and creating a new project

### JSX and components

- [x] Components: what they are, and building the first one
- [x] JSX
- [x] Styles in JSX: inline style objects and `className`
- [x] Components challenge

### Props

- [x] Sending props to a component
- [x] Sending JSX as props (`children`)
- [x] Props challenge

### Conditional rendering and lists

- [x] Conditional rendering
- [x] Rendering lists
- [x] `key` in list rendering
- [x] List rendering challenge

### State

- [x] What state is
- [x] The problem of changing state from inside a component
- [x] React DOM and how it works
- [x] `useState`
- [x] Managing state with inputs
- [x] State with forms
- [x] Object state: updating one field without losing the others
- [x] Other form fields with state
- [x] Select and radio inputs with state
- [x] Arrays as state: adding, updating and deleting
- [x] Repeated state updates (functional updates)

### First project

- [x] Loan application form: building the UI and components, the form logic, showing the modal

### Sharing data between components

- [x] Communicating with props
- [x] Passing an event handler through props
- [x] The prop drilling problem
- [x] `useContext` to fix prop drilling
- [x] Sharing data in the app with context
- [x] Context challenge

### Routing

- [ ] React Router: intro
- [ ] Navigating with `Link`
- [ ] Dynamic routes and route params
- [ ] 404 page
- [ ] Nested routes
- [ ] SPA vs SSR / CSR

### Styling

- [ ] Setting up the overall theme of the project
- [ ] Material UI: layout and customization
- [ ] Icons
- [ ] Material UI challenge

### Effects and APIs

- [ ] `useEffect`
- [ ] `useEffect` cleanup
- [ ] API requests in React
- [ ] Filling the page with API data
- [ ] Common dependency mistakes

### Project: todo list

- [ ] Todo app: layout, `Todo` component, adding a task
- [ ] Showing tasks, adding to completed tasks
- [ ] Deleting and editing a task
- [ ] Storing tasks in `localStorage`
- [ ] Loading tasks back with `useEffect`
- [ ] Filtering completed and uncompleted tasks
- [ ] Deploying the project

### Performance and code cleanup

- [ ] `useMemo` for caching computations
- [ ] Lifting state up
- [ ] Providers and context for toast notifications

### useReducer

- [ ] `useReducer`: intro, and applying it to the todo app
- [ ] `useReducer` on update and delete
- [ ] Combining a reducer with context
- [ ] Fixing the mutation problem
- [ ] Review: `useState`, `useEffect`, `useMemo`, `useContext`, `useReducer`

### Weather project

- [ ] Project overview, libraries and fonts, building the UI
- [ ] Reading the API response
- [ ] Formatting dates
- [ ] Translation with i18next
- [ ] Switching language and page direction

### Redux

- [ ] Redux: intro and theory
- [ ] Redux with React
- [ ] Redux DevTools
- [ ] Async logic in Redux
- [ ] Using Redux with an API
