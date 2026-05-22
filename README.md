# Framework-agnostic password strength meter web component

This project provides a fully reusable, framework-agnostic custom web component built with Lit to analyze and visually display password strength in real-time.


## Features

- Real-time validation: Evaluates password strength instantly on user input.
- Visual feedback: Pastel color-coded 4-segment status bar with micro-animations for enhanced UX.
- Internationalization: Native support for English, Hungarian, and Romanian languages.
- Cryptographic generator: Built-in secure password generator.
- Framework-agnostic: It can be used inside Vanilla HTML, React, or any other framework.
- Custom event: Emits a native "strength-changed" event to easily communicate data to parent components.


## 1. Prerequisites

To run this component locally, your system must meet the following software requirements:

- Node.js
- Package manager: npm (installed automatically with Node.js)


## 2. Installation and run demo

You can test and run this component locally with the provided demo page as follows.

### Step 1: Clone the repository
Open your terminal and run the following command to download the source code:

    git clone https://github.com/anitagorog/password-strength-meter-web-component.git

### Step 2: Navigate to the project directory
    cd password-strength-meter-web-component

### Step 3: Install dependencies
Run npm install to download all the required project dependencies (including Lit and Vite) into your local project setup:

    npm install

### Step 4: Run the local development server
Launch the development server using Vite:

    npm run dev

### Step 5: Open the demo page
Vite will provide a local network URL, typically http://localhost:5173. Open this address in any web browser to test the component.


## 3. Integration guide (How to use it via GitHub)

Developers can install this component directly from this GitHub repository into their own web projects using npm.

### Installation:

    npm install github:anitagorog/password-strength-meter-web-component


## 4. Framework usage examples and attributes

### Attribute configurations

To change the component's language, pass the targeted language code to the `lang` attribute:

```html
<!-- English interface (Default) -->
<password-strength-meter lang="en"></password-strength-meter>

<!-- Hungarian interface -->
<password-strength-meter lang="hu"></password-strength-meter>

<!-- Romanian interface -->
<password-strength-meter lang="ro"></password-strength-meter>
```


### Integration example A: Vanilla JavaScript and HTML

```html
<script type="module" src="node_modules/password-strength-meter-web-component/src/password-strength-meter.js"></script>

<password-strength-meter id="app-auth-meter" lang="hu"></password-strength-meter>

<script>
  const targetComponent = document.querySelector('#app-auth-meter');
  targetComponent.addEventListener('strength-changed', (eventData) => {
    console.log("Current numeric rating:", eventData.detail.strength);
    console.log("Current user input string:", eventData.detail.password);
  });
</script>
```


### Integration example B: React framework usage

```jsx
import React from 'react';
import 'password-strength-meter-web-component/src/password-strength-meter.js'; 

function UserRegistrationForm() {
  return (
    <div className="registration-view" style={{ maxWidth: '400px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h3>Registration</h3>
      <password-strength-meter lang="ro"></password-strength-meter>
    </div>
  );
}

export default UserRegistrationForm;
```


## 5. Component specification (Properties, Methods and Events)

### Properties

The component manages its internal state and interface rendering through the following properties:

| Property | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `password` | String | `''` | Stores the string typed in by the user. |
| `strength` | Number | `0` | Represents the calculated strength score scaling from `0` to `4`:<br>• **0**: Empty<br>• **1**: Very weak<br>• **2**: Weak<br>• **3**: Medium<br>• **4**: Strong |
| `statusText` | String | `''` | The dynamic text displayed in the user interface to show strength classification. |
| `lang` | String | `'en'` | Configures the UI language interface. Supports `'en'` (English), `'hu'` (Hungarian), and `'ro'` (Romanian). Falls back to English if the requested key does not exist. |
| `hidePassword` | Boolean | `true` | Internal state. Controls the visibility of the password input. |
| `metrics` | Object | `see description` | Internal state. Tracks password requirements checklist status: `hasLength`, `hasUpperAndLower`, `hasNumber`, `hasSpecialChar`. |

### Internal validation logic and methods

The component processes password evaluation internally through the following methods:

| Method | Scope | Description |
| :--- | :--- | :--- |
| `willUpdate(changedProperties)` | Internal | Automatically called by Lit before rendering. It monitors changes to `lang` or `password` properties to trigger the strength validation. |
| `_getWords()` | Internal | Gets the correct translations from the dictionary based on the selected language attribute. |
| `_handleInput(input)` | Internal | Triggered automatically on every keyboard input event. It captures the updated string and sets the `password` property, letting the lifecycle handle validation updates. |
| `_toggleVisibility()` | Internal | Flips the internal boolean flag state to alternate visibility of the text. |
| `_generatePassword()` | Internal | Assembles a random, strong 14-character sequence satisfying all validation checkboxes. |
| `_checkStrength()` | Internal | Contains the core validation logic. It evaluates the password string using regular expressions to check for character diversity and minimum length requirements to compute the final score. |
| `_dispatchChangeEvent()` | Internal | Triggers a custom event containing the current password and strength score. |
| `_getSuggestion(words)` | Internal | Returns the appropriate warning tip based on which password requirement is missing. |

### Custom event

The component communicates real-time state changes to parent applications using the following custom event:

**`strength-changed`** (`CustomEvent`)
* **Detail payload:** `{ password: string, strength: number }`
* **Description:** Triggers on every keystroke and bubbles up, allowing external applications to easily read the password and strength data.