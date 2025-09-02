# Import Organization Guidelines

This document outlines the comprehensive import organization system for maintaining clean, readable, and well-structured code. Follow this hierarchy when organizing imports in your modules.

## Import Order Hierarchy

Organize imports in the following order, with each group separated by a blank line:

### 1. Core Packages

Always start by importing core packages. These are essential libraries that your project depends on.

```javascript
// ** import core packages
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
```

**Guidelines:**

- Import React first if used in the component
- Follow with other core framework packages
- Alphabetize within this group

### 2. Assets

Next, import assets like images, SVGs, and icons. Grouping these together helps in identifying resource dependencies at a glance.

```javascript
// ** import icons
import BackSvg from '@icons/BackSvg';
import SearchSvg from '@icons/SearchSvg';

// ** import assets
import googleSvg from '@svg/google.svg';
import AbsoluteLogo from '@svg/AbsoluteLogo.svg';
import frontGirl from '@illustration/FrontGirl.svg';
import userImage from '@illustration/userImage.webp';
```

**Guidelines:**

- Group icons separately from other assets
- Alphabetize within each sub-group
- Use descriptive variable names

### 3. Third-Party Packages

After assets, bring in third-party packages. These are external libraries that are not part of the core packages.

```javascript
// ** import third party
import { toast } from 'react-toastify';
import { CircularProgress } from '@nextui-org/react';
```

**Guidelines:**

- Alphabetize by package name
- Group related packages together if multiple imports from same library

### 4. Shared Components

Shared components are reusable components used across different parts of your application.

```javascript
// ** import shared components
import Image from '@shared/Image';
import Button from '@shared/Button';
import Typography from '@shared/Typography';
```

**Guidelines:**

- Import from centralized shared component locations
- Alphabetize by component name
- Use consistent naming conventions

### 5. Components

Following shared components, import specific components that are used in your current module.

```javascript
// ** import components
import AddFoodItem from '@components/AddFoodItem';
import CalendarPopup from '@components/CalendarPopup';
```

**Guidelines:**

- Import components specific to the current feature/module
- Alphabetize by component name
- Organize by functionality if many components

### 6. Sub Pages/Sections

Sub-pages or section imports come next. These are often specific to the module you're working on.

```javascript
// ** import sub pages/sections
import Section1 from './Section1';
import Section2 from './Section2';
import Section3 from './Section3';
```

**Guidelines:**

- Use relative paths for local components
- Alphabetize by component name
- Group by feature if multiple related sections

### 7. Configuration Files

Configuration files like environment settings should be imported thereafter.

```javascript
// ** import config
import env from '@src/config';
```

**Guidelines:**

- Import configuration files that affect component behavior
- Keep environment and config imports together

### 8. State Management

For state management tools (like Redux), import them after your configuration files.

```javascript
// ** import state management
import { useDispatch } from 'react-redux';
import { setLocale } from '@src/redux/slices/language';
```

**Guidelines:**

- Group state management imports together
- Import hooks before actions/slices
- Alphabetize within the group

### 9. Utilities and Libraries

Utility functions or libraries are imported next. They usually provide helper functions used across components.

```javascript
// ** import utils
import { useStorableState } from '@utils/useStorable';
```

**Guidelines:**

- Import utility functions and helper libraries
- Alphabetize by utility name
- Group related utilities together

### 10. Custom Hooks

Custom hooks, which encapsulate logic, are imported following utilities.

```javascript
// ** import hooks
import useStorable from '@src/utils/useStorable';
```

**Guidelines:**

- Import custom hooks that encapsulate component logic
- Alphabetize by hook name
- Separate from utility functions for clarity

### 11. APIs

Finally, import your API functions or services. This keeps API-related imports organized and easily identifiable.

```javascript
// ** import apis
import { getUserProfileApi } from '@api/auth';
import { confirmOrderApi } from '@api/cart';
```

**Guidelines:**

- Import API functions and service calls
- Group by feature/module (auth, cart, etc.)
- Alphabetize within each API group

## Complete Example

Here's a complete example showing all import categories:

```javascript
// ** import core packages
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// ** import assets
import BackSvg from '@icons/BackSvg';
import SearchSvg from '@icons/SearchSvg';
import userImage from '@illustration/userImage.webp';

// ** import third party
import { toast } from 'react-toastify';
import { CircularProgress } from '@nextui-org/react';

// ** import shared components
import Button from '@shared/Button';
import Image from '@shared/Image';
import Typography from '@shared/Typography';

// ** import components
import AddFoodItem from '@components/AddFoodItem';
import CalendarPopup from '@components/CalendarPopup';

// ** import sub pages/sections
import Section1 from './Section1';
import Section2 from './Section2';

// ** import config
import env from '@src/config';

// ** import state management
import { useDispatch } from 'react-redux';
import { setLocale } from '@src/redux/slices/language';

// ** import utils
import { useStorableState } from '@utils/useStorable';

// ** import hooks
import useStorable from '@src/utils/useStorable';

// ** import apis
import { confirmOrderApi } from '@api/cart';
import { getUserProfileApi } from '@api/auth';
```

## General Rules

1. **Alphabetize within groups**: Sort imports alphabetically within each category
2. **Blank line separation**: Always separate each import group with a blank line
3. **Consistent commenting**: Use `// **` comments to label each import section
4. **Remove unused imports**: Always remove imports that are not used in the component
5. **Consistent quote style**: Use single quotes (`'`) for all import statements
6. **Path aliases**: Use configured path aliases (@components, @utils, etc.) when available
7. **Relative vs Absolute**: Use relative paths for local components, absolute paths for shared resources

## Benefits

This organization system provides:

- **Improved readability**: Clear separation of concerns
- **Better maintainability**: Easy to locate and manage imports
- **Reduced conflicts**: Consistent ordering reduces merge conflicts
- **Enhanced debugging**: Quick identification of dependencies
- **Code review efficiency**: Reviewers can quickly understand component dependencies

## Tools and Automation

Consider using:

- ESLint rules for import ordering
- Prettier for consistent formatting
- IDE extensions for automatic import organization
- Custom scripts to validate import order in CI/CD

---

_Follow this guide consistently across all project files to maintain clean and organized codebases._
