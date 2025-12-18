# React UI Components v1.0.0

A basic set of React UI components for building modern web applications.

## Components

### Button
Basic button component with click handling.

```jsx
<Button onClick={handleClick}>Click Me</Button>
```

### Modal
Simple modal component with overlay.

```jsx
<Modal isOpen={showModal} title="My Modal" onClose={handleClose}>
  Modal content goes here.
</Modal>
```

## Installation

```bash
# This package is installed via Zeus Package Manager
zeus install react-ui v1.0.0
```

## Usage

Include the components in your React application:

```jsx
import { Button, Modal } from './react-ui';
```

## Version History

- v1.0.0: Initial release with basic Button and Modal components
