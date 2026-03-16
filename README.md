# Front End Engineering Exercise – Toasty

## Background

- The repository contains a skeletal React app and some presentational components inside `src/picasso`.
- You can adjust any of the components as you see fit. We've used styled-components, but feel free to use your favourite styling solution.
- [Figma designs can be found here](https://www.figma.com/design/CIKjj081eSQL5agli1d64F/Toasty?node-id=1-2773&m=dev&t=i2zP5LG2ujpRpxVz-1).

## Goals

- We would like you to implement a **toast system** where a toast can be fired programmatically from anywhere inside the React app.
- Toasts should appear in the **bottom right corner** of the viewport.
- Users can dismiss a **dismissable** toasts by clicking its close button.
- An **undismissable** toast should not have a close button and cannot be dismissed by the user.
- A toast should automatically dismiss itself if an expiry duration was provided when it was fired.

## Stretch Goals

### Progress Toast

- Implement the progress toast design from the Figma file.
- It should be possible to update the progress from the site where the toast was triggered.

### Stacked Toasts

- Make multiple toasts stack together like the design in the Figma file.

### Rich Text

- Support **strong text** and **links** in the toast body.

## Getting Started

You will need [Node (LTS)](https://nodejs.org/en/) to run the application and either `npm` (which comes with Node) or [`yarn`](https://yarnpkg.com/).

First install the project dependencies with either

```
npm install
```

or

```
yarn install
```

Then start the application with

```
npm run dev
```

or

```
yarn dev
```

Good luck! 🚀
