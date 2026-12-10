# JSON-Driven Personal Portfolio Website

**Author:** Liezle Acita  
**Program:** Bachelor of Science in Information Technology (BSIT)  
**Institution:** Caraga State University – College of Computing and Information Sciences

## Description

A responsive personal portfolio website developed to showcase my personal information, education, skills, projects, certificates, and contact details.

The website uses a static JSON file (`data/portfolio.json`) as its primary source of portfolio information. JavaScript Fetch API retrieves and parses the JSON data, then dynamically displays the content on the webpage using DOM manipulation.

The website is built using HTML5, CSS3, vanilla JavaScript, and JSON, with responsive layouts for desktop, tablet, and mobile devices.

## Technologies Used

- HTML5
- CSS3
- CSS Flexbox
- CSS Grid
- Responsive Media Queries
- Vanilla JavaScript
- JSON
- JavaScript Fetch API
- DOM Manipulation
- Git and GitHub
- GitHub Pages

## Features

- Personal Home Section
- About Me Section
- Education Section
- Projects Showcase
- Skills and Technologies
- Certificates Section
- Contact Information
- Social Media Links
- Dynamic JSON Data Loading
- Fetch API and JSON Parsing
- Loading Feedback and Error Handling
- Responsive Mobile Navigation
- Dark and Light Theme Toggle
- Project Category Filtering
- Project Search Functionality
- Back-to-Top Button
- Active Navigation Indicator
- Responsive Desktop, Tablet, and Mobile Layout

## Folder Structure

```text
my-portfolio/
├── index.html
├── README.md
├── data/
│   └── portfolio.json
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── profile.png
    ├── project1.svg
    ├── project2.svg
    ├── project3.svg
    ├── html-certificate.jpg
    ├── css-certificate.jpg
    └── js-certificate.jpg
```

## How to Run Locally

1. Download or clone the project repository.
2. Open the project folder using Visual Studio Code.
3. Install the Live Server extension if it is not yet installed.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.
6. The portfolio website will open in your browser.

**Note:** Run the website using a local web server because JavaScript Fetch API is used to retrieve the JSON file. Do not open `index.html` directly using a `file://` URL.

## JSON Data Source

The portfolio information is stored in:

`data/portfolio.json`

The JSON file contains the following main data:

- `personalInfo`
- `socialLinks`
- `skills`
- `education`
- `projects`
- `certificates`
- `footer`

JavaScript retrieves the JSON data using `fetch()` and dynamically generates the portfolio content.

## GitHub Repository

**Repository URL:**  
[ADD YOUR GITHUB REPOSITORY LINK HERE]

## Live Website

**GitHub Pages URL:**  
[ADD YOUR GITHUB PAGES LINK HERE]

## Deployment Instructions

1. Create a public repository on GitHub.
2. Upload the complete project files to the repository root.
3. Make sure `index.html` is located in the repository root.
4. Open the repository's **Settings**.
5. Select **Pages**.
6. Under Build and Deployment, choose **Deploy from a branch**.
7. Select the `main` branch and `/(root)` folder.
8. Click **Save**.
9. Wait for GitHub Pages to publish the website.
10. Open and test the published website.

## Final Verification

Before submitting the project:

1. Verify that all personal information is accurate.
2. Test all project and social media links.
3. Check that all images load correctly.
4. Test JSON loading and dynamic content rendering.
5. Test the website on desktop, tablet, and mobile screens.
6. Verify that the project search and category filters work.
7. Check for browser console errors.
8. Capture desktop and mobile screenshots of the deployed website.
9. Test adding a new project to `data/portfolio.json` and confirm that it appears after refreshing the website without changing the HTML or JavaScript rendering code.

## Author

**Liezle Acita**  
Bachelor of Science in Information Technology (BSIT)  
Caraga State University  
College of Computing and Information Sciences

© 2026 Liezle Acita. All Rights Reserved.