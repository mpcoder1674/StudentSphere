# StudentSphere CSE-18 Demo Placement Dataset

## What was added

The live MongoDB Atlas `studentsphere.users` collection now contains 65 synthetic demo accounts for Sapthagiri NPS University:

- 40 student profiles in the CSE-18 cohort
- 20 faculty profiles associated with CSE-18
- 5 recruiter profiles for fictional demo organizations

An earlier account already in the database was left unchanged. The new usernames use the `cse18-` prefix.

## Demo profile content

Student profiles include a sample CGPA, CSE-18 cohort label, skills, two portfolio projects, education, and an unverified demo achievement. Faculty profiles include a teaching or mentoring focus. Recruiter profiles include a fictional organization and recruiting focus. All new profiles are public for authenticated student discovery; none are marked verified.

Names and records are synthetic. Email addresses use the reserved `.test` domain and cannot receive mail. No real phone numbers, external profile links, or work-history claims were added. Student experiences and faculty/recruiter education are left blank where no real information was provided. `Bengaluru, India` is a demonstration location, not a verified address.

## Login credentials

Each account has a unique generated password. The login table was provided in the accompanying assistant response rather than stored in this repository. Log in with the account's email and password on the database-backed Render Web Service. Do not commit plaintext passwords to GitHub or reuse them for real accounts.

The old static Render site does not use this database. Use the database-backed Web Service URL:

`https://studentsphere-mongodb-app.onrender.com`

## Placement feature scope

The current application supports student profiles and recruiter/faculty discovery. It does not yet have job-posting, application, interview, or offer-tracking screens or API models. Recruiter descriptions in this dataset are profile examples, not live vacancies or real company affiliations. Add those application features separately before treating this as a live placement portal.

## Verification

Atlas count queries confirmed 65 new `cse18-` users: 40 students, 20 faculty, and 5 recruiters. Passwords are stored as bcrypt hashes, not plaintext.

## Student roster

| Name | Login email | Username | Focus | CGPA | Sample projects |
|---|---|---|---|---:|---|
| Aarav Demo 01 | student01@demo.cse18.studentsphere.test | cse18-student-01 | JavaScript | 8.94 | Campus Resource Portal 01; CSE-18 Mini Project 01 |
| Aadhya Demo 02 | student02@demo.cse18.studentsphere.test | cse18-student-02 | Python | 8.04 | Student Outcomes Dashboard 02; CSE-18 Mini Project 02 |
| Vihaan Demo 03 | student03@demo.cse18.studentsphere.test | cse18-student-03 | Linux | 9.74 | Deployment Health Monitor 03; CSE-18 Mini Project 03 |
| Diya Demo 04 | student04@demo.cse18.studentsphere.test | cse18-student-04 | Python | 8.84 | Course Recommendation Prototype 04; CSE-18 Mini Project 04 |
| Arjun Demo 05 | student05@demo.cse18.studentsphere.test | cse18-student-05 | Python | 7.94 | Secure Login Review 05; CSE-18 Mini Project 05 |
| Ananya Demo 06 | student06@demo.cse18.studentsphere.test | cse18-student-06 | JavaScript | 9.64 | Campus Resource Portal 06; CSE-18 Mini Project 06 |
| Kabir Demo 07 | student07@demo.cse18.studentsphere.test | cse18-student-07 | Python | 8.74 | Student Outcomes Dashboard 07; CSE-18 Mini Project 07 |
| Isha Demo 08 | student08@demo.cse18.studentsphere.test | cse18-student-08 | Linux | 7.84 | Deployment Health Monitor 08; CSE-18 Mini Project 08 |
| Rohan Demo 09 | student09@demo.cse18.studentsphere.test | cse18-student-09 | Python | 9.54 | Course Recommendation Prototype 09; CSE-18 Mini Project 09 |
| Meera Demo 10 | student10@demo.cse18.studentsphere.test | cse18-student-10 | Python | 8.64 | Secure Login Review 10; CSE-18 Mini Project 10 |
| Aditya Demo 11 | student11@demo.cse18.studentsphere.test | cse18-student-11 | JavaScript | 7.74 | Campus Resource Portal 11; CSE-18 Mini Project 11 |
| Saanvi Demo 12 | student12@demo.cse18.studentsphere.test | cse18-student-12 | Python | 9.44 | Student Outcomes Dashboard 12; CSE-18 Mini Project 12 |
| Reyansh Demo 13 | student13@demo.cse18.studentsphere.test | cse18-student-13 | Linux | 8.54 | Deployment Health Monitor 13; CSE-18 Mini Project 13 |
| Nisha Demo 14 | student14@demo.cse18.studentsphere.test | cse18-student-14 | Python | 7.64 | Course Recommendation Prototype 14; CSE-18 Mini Project 14 |
| Kiran Demo 15 | student15@demo.cse18.studentsphere.test | cse18-student-15 | Python | 9.34 | Secure Login Review 15; CSE-18 Mini Project 15 |
| Kavya Demo 16 | student16@demo.cse18.studentsphere.test | cse18-student-16 | JavaScript | 8.44 | Campus Resource Portal 16; CSE-18 Mini Project 16 |
| Dev Demo 17 | student17@demo.cse18.studentsphere.test | cse18-student-17 | Python | 7.54 | Student Outcomes Dashboard 17; CSE-18 Mini Project 17 |
| Tara Demo 18 | student18@demo.cse18.studentsphere.test | cse18-student-18 | Linux | 9.24 | Deployment Health Monitor 18; CSE-18 Mini Project 18 |
| Neel Demo 19 | student19@demo.cse18.studentsphere.test | cse18-student-19 | Python | 8.34 | Course Recommendation Prototype 19; CSE-18 Mini Project 19 |
| Riya Demo 20 | student20@demo.cse18.studentsphere.test | cse18-student-20 | Python | 7.44 | Secure Login Review 20; CSE-18 Mini Project 20 |
| Ishaan Demo 21 | student21@demo.cse18.studentsphere.test | cse18-student-21 | JavaScript | 9.14 | Campus Resource Portal 21; CSE-18 Mini Project 21 |
| Myra Demo 22 | student22@demo.cse18.studentsphere.test | cse18-student-22 | Python | 8.24 | Student Outcomes Dashboard 22; CSE-18 Mini Project 22 |
| Advait Demo 23 | student23@demo.cse18.studentsphere.test | cse18-student-23 | Linux | 7.34 | Deployment Health Monitor 23; CSE-18 Mini Project 23 |
| Aarya Demo 24 | student24@demo.cse18.studentsphere.test | cse18-student-24 | Python | 9.04 | Course Recommendation Prototype 24; CSE-18 Mini Project 24 |
| Zoya Demo 25 | student25@demo.cse18.studentsphere.test | cse18-student-25 | Python | 8.14 | Secure Login Review 25; CSE-18 Mini Project 25 |
| Dhruv Demo 26 | student26@demo.cse18.studentsphere.test | cse18-student-26 | JavaScript | 7.24 | Campus Resource Portal 26; CSE-18 Mini Project 26 |
| Siya Demo 27 | student27@demo.cse18.studentsphere.test | cse18-student-27 | Python | 8.94 | Student Outcomes Dashboard 27; CSE-18 Mini Project 27 |
| Ved Demo 28 | student28@demo.cse18.studentsphere.test | cse18-student-28 | Linux | 8.04 | Deployment Health Monitor 28; CSE-18 Mini Project 28 |
| Avni Demo 29 | student29@demo.cse18.studentsphere.test | cse18-student-29 | Python | 9.74 | Course Recommendation Prototype 29; CSE-18 Mini Project 29 |
| Nikhil Demo 30 | student30@demo.cse18.studentsphere.test | cse18-student-30 | Python | 8.84 | Secure Login Review 30; CSE-18 Mini Project 30 |
| Sana Demo 31 | student31@demo.cse18.studentsphere.test | cse18-student-31 | JavaScript | 7.94 | Campus Resource Portal 31; CSE-18 Mini Project 31 |
| Karthik Demo 32 | student32@demo.cse18.studentsphere.test | cse18-student-32 | Python | 9.64 | Student Outcomes Dashboard 32; CSE-18 Mini Project 32 |
| Ira Demo 33 | student33@demo.cse18.studentsphere.test | cse18-student-33 | Linux | 8.74 | Deployment Health Monitor 33; CSE-18 Mini Project 33 |
| Yuvaan Demo 34 | student34@demo.cse18.studentsphere.test | cse18-student-34 | Python | 7.84 | Course Recommendation Prototype 34; CSE-18 Mini Project 34 |
| Navya Demo 35 | student35@demo.cse18.studentsphere.test | cse18-student-35 | Python | 9.54 | Secure Login Review 35; CSE-18 Mini Project 35 |
| Ayaan Demo 36 | student36@demo.cse18.studentsphere.test | cse18-student-36 | JavaScript | 8.64 | Campus Resource Portal 36; CSE-18 Mini Project 36 |
| Anika Demo 37 | student37@demo.cse18.studentsphere.test | cse18-student-37 | Python | 7.74 | Student Outcomes Dashboard 37; CSE-18 Mini Project 37 |
| Pranav Demo 38 | student38@demo.cse18.studentsphere.test | cse18-student-38 | Linux | 9.44 | Deployment Health Monitor 38; CSE-18 Mini Project 38 |
| Kiara Demo 39 | student39@demo.cse18.studentsphere.test | cse18-student-39 | Python | 8.54 | Course Recommendation Prototype 39; CSE-18 Mini Project 39 |
| Krish Demo 40 | student40@demo.cse18.studentsphere.test | cse18-student-40 | Python | 7.64 | Secure Login Review 40; CSE-18 Mini Project 40 |

## Faculty roster

| Name | Login email | Username | Mentoring focus |
|---|---|---|---|
| Faculty Demo 01 | faculty01@demo.cse18.studentsphere.test | cse18-faculty-01 | Data Structures |
| Faculty Demo 02 | faculty02@demo.cse18.studentsphere.test | cse18-faculty-02 | Database Systems |
| Faculty Demo 03 | faculty03@demo.cse18.studentsphere.test | cse18-faculty-03 | Software Engineering |
| Faculty Demo 04 | faculty04@demo.cse18.studentsphere.test | cse18-faculty-04 | Cloud Computing |
| Faculty Demo 05 | faculty05@demo.cse18.studentsphere.test | cse18-faculty-05 | Artificial Intelligence |
| Faculty Demo 06 | faculty06@demo.cse18.studentsphere.test | cse18-faculty-06 | Computer Networks |
| Faculty Demo 07 | faculty07@demo.cse18.studentsphere.test | cse18-faculty-07 | Cybersecurity |
| Faculty Demo 08 | faculty08@demo.cse18.studentsphere.test | cse18-faculty-08 | Operating Systems |
| Faculty Demo 09 | faculty09@demo.cse18.studentsphere.test | cse18-faculty-09 | Web Development |
| Faculty Demo 10 | faculty10@demo.cse18.studentsphere.test | cse18-faculty-10 | Data Analytics |
| Faculty Demo 11 | faculty11@demo.cse18.studentsphere.test | cse18-faculty-11 | Data Structures |
| Faculty Demo 12 | faculty12@demo.cse18.studentsphere.test | cse18-faculty-12 | Database Systems |
| Faculty Demo 13 | faculty13@demo.cse18.studentsphere.test | cse18-faculty-13 | Software Engineering |
| Faculty Demo 14 | faculty14@demo.cse18.studentsphere.test | cse18-faculty-14 | Cloud Computing |
| Faculty Demo 15 | faculty15@demo.cse18.studentsphere.test | cse18-faculty-15 | Artificial Intelligence |
| Faculty Demo 16 | faculty16@demo.cse18.studentsphere.test | cse18-faculty-16 | Computer Networks |
| Faculty Demo 17 | faculty17@demo.cse18.studentsphere.test | cse18-faculty-17 | Cybersecurity |
| Faculty Demo 18 | faculty18@demo.cse18.studentsphere.test | cse18-faculty-18 | Operating Systems |
| Faculty Demo 19 | faculty19@demo.cse18.studentsphere.test | cse18-faculty-19 | Web Development |
| Faculty Demo 20 | faculty20@demo.cse18.studentsphere.test | cse18-faculty-20 | Data Analytics |

## Recruiter roster

| Name | Login email | Username | Fictional organization | Recruiting focus |
|---|---|---|---|---|
| Recruiter Demo 01 | recruiter01@demo.cse18.studentsphere.test | cse18-recruiter-01 | Northstar Demo Systems | Software Engineering, Backend Development, Campus Hiring |
| Recruiter Demo 02 | recruiter02@demo.cse18.studentsphere.test | cse18-recruiter-02 | BluePeak Demo Analytics | Data Analytics, SQL, Internship Hiring |
| Recruiter Demo 03 | recruiter03@demo.cse18.studentsphere.test | cse18-recruiter-03 | Cedar Demo Cloud Labs | Cloud, DevOps, Graduate Hiring |
| Recruiter Demo 04 | recruiter04@demo.cse18.studentsphere.test | cse18-recruiter-04 | VertexNova Demo AI | Machine Learning, Python, Graduate Hiring |
| Recruiter Demo 05 | recruiter05@demo.cse18.studentsphere.test | cse18-recruiter-05 | BrightPath Demo Security | Cybersecurity, Application Security, Internship Hiring |
