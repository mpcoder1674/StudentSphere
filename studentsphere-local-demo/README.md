# StudentSphere — Local College Demo

A browser-based demonstration of a multi-college student digital identity platform.

## Run locally

### Easiest method
1. Extract the ZIP.
2. Open the `studentsphere-local-demo` folder.
3. Double-click `index.html`.

For best results, use a local static server rather than opening the file directly.

### Using Python
Open a terminal inside this folder and run:

```bash
python -m http.server 5500
```

Then open:

`http://localhost:5500`

Stop the server with `Ctrl + C`.

### Using VS Code
Install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**.

## Demo accounts

All demo passwords are `demo123`.

| Role | Email |
|---|---|
| Student | aarav@demo.edu |
| Student | meera@demo.edu |
| Student | rohan@demo.edu |
| Faculty | faculty@demo.edu |
| Recruiter | recruiter@demo.com |
| Institution admin | admin@demo.edu |

## Included workflows

- Landing page and registration
- Login with demo accounts
- Role-specific navigation and overview screens
- Student profile editing and public/private visibility
- Projects: create, edit and delete
- Achievements: create, edit and delete
- Skills: add and remove
- Experience: create, edit and delete
- Public student profile pages with unique usernames
- Student discovery with keyword and institution filters
- Recruiter overview and candidate discovery
- Institution overview
- Print-ready resume using the browser's Print → Save as PDF

## Data and limitations — important

This is a **local demonstration build**, not a production deployment.

- Data is stored in the browser's `localStorage`.
- Data is not shared between different computers or browser profiles.
- Demo login is for demonstrating role-based screens only. Passwords are not securely authenticated.
- No real email verification, cloud database, institution verification, recruiter permissions, file uploads or server-side authorization are implemented.
- Do not enter real student personal information or sensitive records.
- Use the Reset demo data action below if you want to restore the initial sample accounts and records.

## Reset demo data

Open browser Developer Tools → Console and run:

```js
localStorage.removeItem("studentsphere_demo_v1");
location.reload();
```

## Suggested live college demo

1. Start at the landing page.
2. Log in as the sample student.
3. Edit the profile and add a project, skill and achievement.
4. Open the public profile.
5. Sign out and log in as recruiter.
6. Use Discover students to search the sample student.
7. Sign out and log in as institution admin to show the institution dashboard.

The sample data is fictional and intended only for demonstration.
