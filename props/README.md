# Props

Notes for the props lesson: what props are, how a parent component sends data to a child, and the rules that come with them.

## 1. What props are, and why we use them

Props (properties) are the values a component receives from outside. A component is a function that returns JSX, and props are its input.

```jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>
}

<Welcome name="Menna" />
<Welcome name="Ahmed" />
```

The same `Welcome` component renders two different headings. Without props you would need a separate component for every name, so props are what keep a component reusable.

## 2. Parent and child components

Components are arranged as a tree. A component that renders another one is its parent, and the rendered one is the child.

```jsx
function App() {
  return <User />
}
```

`App` is the parent and `User` is the child. Data moves down that tree, from parent to child, through props.

The reverse does not happen: a child cannot change its parent's data directly. If the parent needs to know about something the child did, the parent passes a function as a prop and the child calls it.

## 3. Sending data from parent to child

Props are written like HTML attributes on the child element. Text goes in quotes; everything else (numbers, variables, objects, functions) goes in curly braces.

```jsx
function App() {
  const name = 'Menna'
  return <User name={name} age={24} />
}
```

`name` and `age` are now props of `User`.

## 4. Receiving and using props

The child receives one object called `props`. Most code destructures it in the parameter list:

```jsx
function User({ name, age }) {
  return (
    <p>
      {name} is {age} years old
    </p>
  )
}
```

`props.name` and `name` hold the same value. Destructuring only saves writing `props.` every time.

## 5. Data types you can pass

Props are normal JavaScript values, so almost anything works.

```jsx
<User
  name="Menna"                         // string
  age={24}                             // number
  isActive={true}                      // boolean
  skills={['React', 'JavaScript']}     // array
  address={{ city: 'Cairo' }}          // object
  onSave={() => console.log('saved')}  // function
  icon={<img src="avatar.png" />}      // JSX element
/>
```

Two things to remember: a boolean written with no value is `true` (`<User isActive />`), and `children` is a prop too. Everything between `<User>` and `</User>` arrives as `props.children`.

## 6. Sending more than one prop

Add more attributes. The child destructures the ones it needs.

```jsx
<User name="Menna" age={24} city="Cairo" />
```

When the values are already in an object, spreading saves typing:

```jsx
const user = { name: 'Menna', age: 24, city: 'Cairo' }

<User {...user} />
```

## 7. Props vs state

| | Props | State |
| --- | --- | --- |
| Where it comes from | the parent component | the component itself (`useState`) |
| Who can change it | the parent | the component, through its setter |
| Can the component change it | no, it is read-only | yes |
| What it is for | passing data in | data that changes over time |

Both cause a re-render when they change. A new prop re-renders the child; a state change re-renders the component that owns the state. When a child needs to change data that lives in the parent, the parent passes the setter down as a prop and the child calls it.

## 8. Rules and common mistakes

- Props are read-only. Do not assign to `props.name`: React will not re-render, and the parent stops being the source of the truth.
- Data flows one way, down. To change something in the parent, call a function passed down as a prop.
- Non-string values need braces: `age={24}`, not `age="24"`, which passes the string `"24"`.
- A missing prop is `undefined`, so give optional props a default in the destructuring: `function User({ name = 'Guest' })`.
- Destructure what you use instead of carrying `props` around.
- Name props in camelCase (`isActive`, `onSave`) so they stay valid in JSX.

## 9. Small practical example

Two files: the child shows one user, and the parent renders it with different data.

`src/User.jsx`

```jsx
function User({ name, age, city }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>
        {age} years old, from {city}
      </p>
    </div>
  )
}

export default User
```

`src/App.jsx`

```jsx
import User from './User'

function App() {
  return (
    <div>
      <h1>Users</h1>
      <User name="Menna" age={24} city="Cairo" />
      <User name="Ahmed" age={30} city="Alexandria" />
    </div>
  )
}

export default App
```

`User` is written once and used twice. Adding a third user is one more line in `App`, and `User` does not change at all.
