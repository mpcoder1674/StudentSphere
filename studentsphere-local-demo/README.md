# StudentSphere

StudentSphere is a student profile and discovery app served by a Node.js API. Accounts, profile information, and login sessions are stored in MongoDB Atlas. Passwords are hashed before they are saved.

## Deploy on Render with MongoDB Atlas

The GitHub Pages or Render Static Site version cannot run the database API. The root `render.yaml` defines a separate Render Web Service that serves both the app and its API from one URL.

1. Create a MongoDB Atlas cluster, then create a dedicated database user with a strong password. MongoDB creates the `studentsphere` database when the app first writes a record; the database does not need to be provisioned separately.
2. Copy the Atlas application connection string. Replace its username, password, and host, and use the database name `studentsphere`, for example: `mongodb+srv://<db-user>:<encoded-password>@<cluster-host>/studentsphere?retryWrites=true&w=majority`.
3. In Render, create a **Blueprint** from this GitHub repository and apply the root `render.yaml`. Enter the connection string as `MONGODB_URI` when prompted. Render generates `SESSION_SECRET` and `INSTITUTION_ADMIN_INVITE_CODE`.
4. After the Web Service is created, open its **Connect → Outbound** panel and add the listed IP ranges to Atlas **Network Access**. Keep access limited to the ranges Render provides. See [Render outbound IPs](https://render.com/docs/outbound-ip-addresses) and [Atlas IP access lists](https://www.mongodb.com/docs/atlas/security/ip-access-list/). Restart the Render service after changing Atlas access so it reconnects.
5. Open the new Web Service URL and create an account there. To register an institution administrator, copy the invitation code from the service's environment settings and enter it on the signup form.

The existing `https://studentsphere-g7f6.onrender.com` URL currently serves the static build. The Web Service created from this Blueprint will have its own Render URL; use that URL for database-backed signups and logins. The Static Site can remain deployed separately.

If the database password contains characters such as `@`, `:`, `/`, or `#`, URL-encode the password in the connection string. Never commit `.env` or paste database credentials into chat.

## Run locally

Install Node.js 20.19 or newer. From this folder, copy `.env.example` to `.env`, fill in your Atlas `MONGODB_URI` and a random `SESSION_SECRET` of at least 32 characters, then run:

```sh
npm install
npm start
```

Open `http://localhost:3000`. The app requires MongoDB Atlas; it does not silently fall back to browser storage or a local database.

## Features

- Account registration and login with hashed passwords and MongoDB-backed sessions
- Student profiles, projects, achievements, skills, and experience saved to MongoDB
- Public student profiles and authenticated student discovery
- Recruiter overview and institution dashboard
- Print-ready resume view

## Notes

- Accounts created in the earlier browser-storage demo are not migrated. Create a new account on the new Web Service URL after MongoDB is configured.
- Passwords must be at least 8 characters. Institution administrator registration requires the configured invitation code.
- The app does not include email verification, password reset, institution identity verification, or file uploads.
