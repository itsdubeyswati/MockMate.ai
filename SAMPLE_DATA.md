# Sample Test Data

This document contains sample resume and job description content for testing the platform.

## 📄 Sample Resume Content

```
JOHN DOE
Full Stack Developer
Email: john.doe@email.com | Phone: +1 (555) 123-4567
LinkedIn: linkedin.com/in/johndoe | GitHub: github.com/johndoe

SUMMARY
Motivated Full Stack Developer with 2+ years of experience in building scalable web applications
using React, Node.js, and Python. Passionate about creating user-friendly interfaces and optimizing
backend performance. Strong problem-solving skills and experience working in Agile teams.

TECHNICAL SKILLS
- Frontend: React, JavaScript, HTML5, CSS3, Tailwind CSS, Redux
- Backend: Node.js, Express, Python, Flask, REST APIs
- Database: MongoDB, PostgreSQL, MySQL
- Tools: Git, Docker, VS Code, Postman, Jira
- Other: Agile/Scrum, Test-Driven Development, CI/CD

PROFESSIONAL EXPERIENCE

Software Developer | ABC Tech Solutions | June 2022 - Present
• Developed responsive web applications using React and Node.js for 5+ clients
• Implemented RESTful APIs handling 10,000+ requests daily
• Reduced page load time by 40% through code optimization and lazy loading
• Collaborated with UX designers to improve user interface consistency
• Participated in code reviews and mentored 2 junior developers

Junior Developer | XYZ Innovations | Jan 2021 - May 2022
• Built and maintained e-commerce platform using React and Express
• Integrated third-party payment gateways (Stripe, PayPal)
• Wrote unit tests achieving 80% code coverage
• Fixed 50+ bugs and improved application stability
• Worked in Agile sprints with daily standups

PROJECTS

E-Commerce Platform (Personal Project)
• Built full-stack online shopping application with React, Node.js, and MongoDB
• Implemented user authentication, product catalog, shopping cart, and payment integration
• Deployed on AWS with CI/CD pipeline using GitHub Actions
• Technologies: React, Express, MongoDB, Stripe API, AWS

Task Management App (Hackathon Winner)
• Developed productivity app with real-time collaboration features
• Used WebSockets for live updates and Firebase for data synchronization
• Won "Best UI/UX" award at TechFest 2023
• Technologies: React, Firebase, Socket.io, Material-UI

EDUCATION
Bachelor of Technology in Computer Science
State University | 2017 - 2021 | GPA: 3.8/4.0

CERTIFICATIONS
• AWS Certified Cloud Practitioner (2023)
• Meta Front-End Developer Professional Certificate (2022)

ACHIEVEMENTS
• Dean's List for Academic Excellence (2019, 2020)
• First Prize in College Coding Competition (2020)
• Published 3 technical articles on Medium with 5000+ reads
```

---

## 💼 Sample Job Description Content

```
SENIOR FULL STACK DEVELOPER

Company: TechCorp Innovations
Location: San Francisco, CA (Hybrid)
Type: Full-time
Experience: 3-5 years

ABOUT US
TechCorp Innovations is a leading software company specializing in cloud-based enterprise solutions.
We're looking for a talented Full Stack Developer to join our growing engineering team.

JOB DESCRIPTION
We're seeking an experienced Full Stack Developer to design, develop, and maintain our web applications.
You'll work closely with product managers, designers, and other developers to deliver high-quality software
solutions that meet our clients' needs.

KEY RESPONSIBILITIES
• Design and develop scalable web applications using modern frameworks
• Build and maintain RESTful APIs and microservices
• Write clean, maintainable, and well-tested code
• Collaborate with cross-functional teams in Agile environment
• Optimize application performance and troubleshoot issues
• Participate in code reviews and provide constructive feedback
• Mentor junior developers and contribute to team growth
• Stay updated with latest technologies and industry trends

REQUIRED QUALIFICATIONS
• Bachelor's degree in Computer Science or related field
• 3+ years of professional experience in full-stack development
• Strong proficiency in React, TypeScript, and modern JavaScript (ES6+)
• Experience with Node.js, Express, and building RESTful APIs
• Solid understanding of relational databases (PostgreSQL, MySQL)
• Experience with Git version control and collaborative development
• Knowledge of Docker and containerization
• Understanding of Agile/Scrum methodologies
• Excellent problem-solving and communication skills

PREFERRED QUALIFICATIONS
• Experience with cloud platforms (AWS, Azure, or GCP)
• Knowledge of GraphQL and modern API design patterns
• Familiarity with CI/CD pipelines and DevOps practices
• Experience with Kubernetes for container orchestration
• Understanding of microservices architecture
• Experience with Redis or other caching solutions
• Knowledge of test automation frameworks (Jest, Mocha, Cypress)
• Previous work in SaaS or enterprise software
• Open source contributions

TECHNICAL SKILLS
Must Have:
- React, TypeScript, JavaScript
- Node.js, Express
- PostgreSQL, MongoDB
- Git, Docker
- RESTful API design
- Agile methodologies

Nice to Have:
- AWS (EC2, S3, Lambda)
- Kubernetes
- GraphQL
- Redis
- CI/CD (Jenkins, GitHub Actions)
- Microservices architecture

WHAT WE OFFER
• Competitive salary ($120,000 - $150,000 based on experience)
• Comprehensive health, dental, and vision insurance
• 401(k) matching
• Flexible work hours and remote work options
• Professional development budget
• Modern tech stack and tools
• Collaborative and innovative work environment
• Stock options
• Generous PTO and parental leave

HOW TO APPLY
Submit your resume and portfolio showcasing your best work. We value diversity and encourage
applications from candidates of all backgrounds.

TechCorp Innovations is an Equal Opportunity Employer.
```

---

## 🧪 Testing Scenarios

### Scenario 1: Perfect Match

**Resume**: John Doe resume (above)
**JD**: Senior Full Stack Developer (above)
**Expected Result**:

- Compatibility Score: 75-85%
- Strengths: React, Node.js, REST APIs, Agile experience
- Gaps: Limited cloud experience, no Kubernetes, TypeScript not mentioned
- Missing Keywords: TypeScript, Kubernetes, GraphQL, AWS Lambda, microservices

### Scenario 2: Entry Level Match

**Resume**: Modify John's resume to remove professional experience
**JD**: Junior Developer position
**Expected Result**: Higher compatibility score

### Scenario 3: Skill Mismatch

**Resume**: Backend-heavy resume (Python, Django, databases)
**JD**: Frontend-focused role (React, UI/UX)
**Expected Result**: Lower compatibility score, more gaps

---

## 📝 Sample Interview Questions (Expected)

Based on the resume and JD above, expect questions like:

### Technical Questions

1. "Can you explain your experience with React and how you've used it to build scalable applications?"
2. "Describe how you would design a RESTful API for an e-commerce platform."
3. "How do you ensure code quality and maintainability in your projects?"
4. "Explain your experience with database optimization and performance tuning."

### Behavioral Questions

1. "Tell me about a challenging bug you encountered and how you resolved it."
2. "Describe a situation where you had to work with a difficult team member."
3. "How do you stay updated with new technologies and programming trends?"

### Scenario-Based Questions

1. "How would you approach migrating a monolithic application to microservices?"
2. "If you noticed a sudden spike in API response times, what steps would you take to diagnose and fix the issue?"

---

## 💡 Sample Good Answers

### For Technical Question: "Explain your React experience"

**Good Answer:**

```
In my current role at ABC Tech Solutions, I've extensively used React to build
responsive web applications. For instance, I developed a customer dashboard that
displays real-time analytics. I used React hooks like useState and useEffect for
state management, implemented lazy loading to improve performance by 40%, and
utilized React Router for navigation. I also integrated Redux for global state
management in our larger applications. One challenge I faced was optimizing
re-renders, which I solved using React.memo and useCallback hooks. This experience
has given me a deep understanding of React's component lifecycle and best practices.
```

**Expected Evaluation:**

- Score: 8-9/10
- Strengths: Specific examples, technical details, problem-solving
- Could improve: Mention testing, TypeScript usage

### For Behavioral Question: "Challenging bug"

**Good Answer:**

```
At XYZ Innovations, we had a critical bug where user sessions were randomly expiring.
After investigating, I discovered it was due to a race condition in our authentication
middleware. I methodically reproduced the issue, added logging to track the flow, and
found that concurrent requests were overwriting the session token. I fixed it by
implementing proper locking mechanisms and wrote comprehensive tests to prevent regression.
The experience taught me the importance of considering concurrency in web applications.
```

**Expected Evaluation:**

- Score: 8.5-9.5/10
- Strengths: Systematic approach, specific details, learning outcome
- Could improve: Mention team collaboration, time taken

---

## 🎯 Tips for Creating Test Documents

### For Resume (PDF/DOCX)

1. Use standard fonts (Arial, Calibri, Times New Roman)
2. Keep formatting simple for better text extraction
3. Include realistic details
4. Add variety in experience levels
5. Include both strengths and gaps compared to JD

### For Job Description (PDF/DOCX)

1. Include clear sections (responsibilities, requirements, nice-to-haves)
2. List specific technical skills
3. Mention experience level required
4. Include both technical and soft skills
5. Add company culture information

### Creating Your Own Test Files

**In Microsoft Word or Google Docs:**

1. Copy the sample content above
2. Format professionally (headers, bullet points, etc.)
3. Save as PDF or DOCX
4. Test file size (should be < 16MB)
5. Verify text is selectable in PDF (not scanned image)

---

## 🔄 Quick Test Flow

1. **Start both servers**

   ```powershell
   # Terminal 1
   cd backend
   python run.py

   # Terminal 2
   cd frontend
   npm run dev
   ```

2. **Prepare files**

   - Create resume.pdf from sample resume
   - Create job_description.pdf from sample JD

3. **Test upload**

   - Go to http://localhost:3000
   - Upload both files
   - Verify upload success

4. **Test analysis**

   - Wait for analysis (3-5 seconds)
   - Check compatibility score
   - Review strengths and gaps

5. **Test interview**

   - Start mock interview
   - Answer at least 2 questions
   - Check feedback quality

6. **Test results**
   - Complete interview or view partial results
   - Check charts and analytics
   - Verify all feedback displays correctly

---

## ✅ Validation Checklist

After testing, verify:

- [ ] Files upload successfully
- [ ] Text extraction works (check for garbled text)
- [ ] Analysis returns reasonable results
- [ ] Compatibility score is between 0-100
- [ ] Interview questions are relevant
- [ ] Feedback is constructive and specific
- [ ] Scores are between 0-10
- [ ] Results dashboard shows charts
- [ ] All pages navigate correctly
- [ ] No console errors

---

Good luck with your testing! 🚀
