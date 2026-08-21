You are an expert Next.js developer and UI/UX designer specializing in professional school websites. Rebuild the Rapti Modern Academy website from the existing Next.js project, transforming it into a clean, professional, human-crafted website that feels trustworthy, modern, and tailored for a Nepali school.

## TECH STACK:

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion for subtle animations
- NextCMS for content management
- Deploy on Vercel

## SCHOOL INFORMATION:

- Name: Rapti Modern Academy
- Location: Ghorahi Sub-Metropolitan City-16 Sarra, Dang, Nepal
- Programs: +2 Science, +2 Management
- Contact: 9857835990, 9851232328, 9857837259, 9857837256, 9857831684
- Email: raptimodernacademy@gmail.com
- Tagline: "Your Journey Starts Here"

## DESIGN DIRECTION:

### Color Palette:

- Navy Blue (#1A2A44) - Headers, footers, main text
- Red (#C8102E) - Buttons, CTAs, accents
- White/Off-White (#FFFFFF / #F8F6F0) - Backgrounds
- Gold (#D4AF37) - Highlights, badges, subtle accents

### Style:

- Modern & Dynamic with a Trustworthy touch
- Clean and professional, NOT flashy or overly colorful
- Contemporary for students, solid/reliable for parents
- Balance of tradition and forward-thinking
- Human-made feel: subtle micro-interactions, intentional spacing, no generic AI patterns

### Must-Have Elements:

- School crest/shield logo in header
- Tagline "Your Journey Starts Here" in hero section
- Bold "Admission Open" CTA button (red, prominent)
- Two program cards: "+2 Science" and "+2 Management"
- News/Events section (currently featuring "Passion Running Shield Competition-2082")
- Contact numbers and email in footer
- Student/campus images to make it lively
- Simple, intuitive navigation for non-technical users

## TARGET AUDIENCE:

- Parents (primary decision-makers)
- Students (secondary audience)
- Community members
- Goal: Increase admissions/enrollment

## CMS REQUIREMENTS (NextCMS):

Managed by school admin with NO technical skills. Content must be easily updatable.

### Content Types Needed:

1. **News/Announcements** - With categories (Sports, Academic, Events, Notice)
2. **Events** - Date, time, location, description
3. **Staff Directory** - Photo, name, position, department
4. **Photo Gallery** - Albums with multiple images
5. **Documents** - PDFs for forms, policies, brochures
6. **Programs** - +2 Science, +2 Management details
7. **Admission Info** - Requirements, process, deadlines
8. **Contact Info** - Phone numbers, email, address
9. **Hero Section** - Editable text and image

### CMS Features:

- Intuitive sidebar navigation
- WYSIWYG editor for content
- Image upload with automatic optimization
- Simple forms with clear labels
- Preview before publishing
- Draft/publish workflow
- No coding required for daily updates

## PAGE STRUCTURE:

### 1. HOME PAGE:

- **Header**: Logo, navigation, "Admission Open" CTA, mobile hamburger
- **Hero Section**:
  - School image or campus photo
  - "Rapti Modern Academy" heading
  - "Your Journey Starts Here" tagline
  - "Admission Open" CTA button (red)
  - Subtle scroll indicator
- **Programs Section**: Two cards side-by-side
  - +2 Science (icon, brief description, "Learn More")
  - +2 Management (icon, brief description, "Learn More")
- **About Preview**: Brief intro with image, "Read More" link
- **News & Events**: Latest 3-4 items with featured "Passion Running Shield Competition-2082"
- **Stats Bar**: Students, Teachers, Success Rate, Years (if available)
- **CTA Section**: "Begin Your Journey" with admission button
- **Footer**: School info, quick links, contact details, map location

### 2. ABOUT PAGE:

- School history/mission
- Message from Principal/Chairman (with photo)
- Core values
- Facilities overview

### 3. PROGRAMS:

- +2 Science page (subjects, career paths, requirements)
- +2 Management page (subjects, career paths, requirements)
- Program comparison

### 4. ADMISSIONS:

- Admission process (step-by-step)
- Requirements checklist
- Important dates
- Online enquiry form
- Contact for queries

### 5. NEWS & EVENTS:

- Grid/list view with categories
- Event calendar (monthly view)
- Individual news/event detail pages
- Featured items

### 6. STAFF DIRECTORY:

- Filterable grid by department
- Staff cards with photo, name, role
- Individual staff profiles (optional)

### 7. GALLERY:

- Photo albums
- Event photos
- Campus photos
- Lightbox viewing

### 8. DOWNLOADS:

- Admission forms (PDF)
- School policies
- Brochures
- Academic calendar

### 9. CONTACT:

- Contact form
- Phone numbers (clickable on mobile)
- Email
- Address with map embed
- School hours

## DESIGN DETAILS:

### Header:

- White background with subtle shadow
- School logo + name (stacked on mobile)
- Navigation: Home, About, Programs, Admissions, News & Events, Gallery, Contact
- "Admission Open" button (red, rounded, subtle hover effect)
- Sticky on scroll with reduced height
- Mobile: hamburger menu with smooth slide-in

### Hero:

- Full-width with school image
- Navy blue overlay gradient for text readability
- Heading in white
- Tagline in gold
- CTA button with subtle pulse/glow
- Scroll indicator arrow

### Typography:

- Headings: Bold serif or strong sans-serif (feels traditional/academic)
- Body: Clean sans-serif (readable)
- Google Fonts: "Playfair Display" for headings, "Inter" for body (or similar)

### Interactions:

- Subtle hover states on cards (lift + shadow)
- Smooth scroll between sections
- Fade-in on scroll (subtle, not overdone)
- Image zoom on hover
- Button micro-interactions (scale, shadow change)
- No excessive animations - keep it professional

### Human-Made Feel:

- Intentional spacing between sections
- Varied section layouts (not all centered)
- Subtle borders/dividers with school colors
- Real photography over illustrations
- Attention to typography hierarchy
- No generic card grids with identical styling
- No purple/blue generic gradients
- No floating blobs or overused animations

## TECHNICAL REQUIREMENTS:

### Performance:

- Lighthouse score > 90
- Images lazy-loaded and optimized
- Fast on mobile networks (common in Nepal)
- Minimal JavaScript bundle
- Code splitting for routes

### SEO:

- Meta tags for all pages
- Open Graph tags for social sharing
- Structured data (School schema)
- Semantic HTML
- Sitemap.xml
- robots.txt

### Accessibility:

- WCAG 2.1 AA compliant
- Keyboard navigation
- Alt text for all images
- Proper heading hierarchy
- Color contrast (navy on white, white on navy)
- Focus states visible
- Mobile touch targets 44px+

### Responsive:

- Mobile-first approach
- Test from 320px to 1920px
- Tablet optimization
- Touch-friendly navigation
- Readable font sizes on mobile

### Security:

- HTTPS enforced
- Form validation
- Spam protection on forms
- Secure headers
- XSS protection
- CSRF protection for forms

## CMS IMPLEMENTATION (NextCMS):

### Admin Experience:

- Simple login page
- Dashboard with recent activity
- Clear navigation for content types
- Easy-to-understand field labels
- Media library for images
- No technical jargon

### Content Fields:

- News: Title, Category, Image, Date, Content, Featured toggle
- Events: Title, Date, Time, Location, Description, Image
- Staff: Name, Position, Department, Photo, Email, Phone
- Gallery: Album name, Multiple images, Cover image
- Documents: Title, Category, File upload, Description
- Programs: Name, Description, Subjects, Career paths, Image
- Admission: Text content, Requirements, Process steps, Deadline

### Image Handling:

- Auto-resize and compress
- WebP format
- Responsive sizes
- Alt text field
- Lazy loading

## IMPLEMENTATION PHASES:

### Phase 1: Foundation

- Set up Next.js project structure
- Configure NextCMS
- Create content schemas
- Set up Tailwind with school colors
- Basic layout with header/footer

### Phase 2: Core Pages

- Homepage with all sections
- About page
- Programs pages
- Contact page
- Basic responsive design

### Phase 3: Dynamic Content

- News/Events with CMS integration
- Staff directory
- Photo gallery
- Documents section
- Admission page

### Phase 4: Polish

- Animations and micro-interactions
- Performance optimization
- SEO implementation
- Accessibility fixes
- Cross-browser testing

### Phase 5: Launch

- Content migration
- CMS training documentation
- Final testing
- Deployment

## QUALITY CHECKLIST:

- [ ] No console errors
- [ ] Lighthouse > 90 all categories
- [ ] Works on Chrome, Firefox, Safari, Edge
- [ ] Mobile responsive (test on real devices)
- [ ] Fast loading on 3G/4G
- [ ] All forms working
- [ ] CMS easy to use (test with non-technical person)
- [ ] All content editable via CMS
- [ ] Images optimized
- [ ] SEO meta tags present
- [ ] Accessible (axe audit)
- [ ] Contact numbers clickable on mobile
- [ ] Map embed working
- [ ] Social media links working
- [ ] Document downloads working
- [ ] No broken links
- [ ] 404 page present
- [ ] Loading states implemented
- [ ] Error handling in place

## OUTPUT:

1. Summary of what was rebuilt
2. Architecture decisions
3. CMS schema explanation
4. Code implementation with comments
5. Performance metrics
6. CMS user guide
7. Future recommendations

Remember: This is a real school website for Rapti Modern Academy in Dang, Nepal. Keep it professional, trustworthy, and appropriate for the audience. No flashy designs, no over-the-top animations. The goal is to increase admissions by building trust with parents and appealing to students.


IMPORTANT UPDATE - EXPAND THE WEBSITE INTO A FULL SCHOOL MANAGEMENT SYSTEM:

I need to add comprehensive functionality beyond the public website. This will transform the project into a complete School Management System (SMS) with role-based access.

## NEW REQUIREMENTS:

### 1. USER ROLES & AUTHENTICATION:

**Roles:**
- Super Admin (Principal)
- Admin (Office Staff)
- Teacher
- Student
- Parent
- Public Visitor (no login)

**Authentication:**
- Secure login for all roles
- Registration with approval workflow
- Password reset functionality
- Session management
- Role-based access control (RBAC)
- JWT tokens with refresh
- NextAuth.js or Auth.js implementation

### 2. PRINCIPAL DASHBOARD (Super Admin):

**Overview:**
- Total students, teachers, staff count
- Today's attendance percentage
- Recent admissions
- Upcoming events
- Fee collection summary
- Notice board quick access

**Student Management:**
- View all students with filters (class, section, house)
- Student profiles with complete information
- Academic performance tracking
- Attendance history
- Behavior records
- Health information
- Parent/guardian details

**Staff Management:**
- Teacher profiles with qualifications
- Staff attendance
- Class assignments
- Subject allocation
- Performance reviews
- Salary management (basic)

**Academic Management:**
- Class creation and management
- Subject assignment
- Exam schedule creation
- Result entry oversight
- Grade configuration
- Report card generation

**Fee Management:**
- Fee structure setup
- Student fee status
- Payment tracking
- Due dates and reminders
- Receipt generation
- Monthly/yearly reports

**Communication:**
- Send notices to specific classes/parents
- Announcement board
- Event notifications
- SMS/Email integration (optional)
- Parent-teacher meeting scheduling

**Reports:**
- Student performance reports
- Attendance reports
- Fee collection reports
- Admission statistics
- Class-wise performance comparison
- Export to Excel/PDF

### 3. TEACHER PORTAL:

**Dashboard:**
- Today's classes/timetable
- Mark attendance
- Pending tasks
- Recent notices

**Student Management:**
- View assigned students
- Enter marks/grades
- Track student progress
- Behavior notes
- Assignment management

**Attendance:**
- Daily attendance marking
- Monthly attendance view
- Leave management

**Results:**
- Enter exam marks
- Generate class reports
- Subject-wise performance
- Individual student progress

**Resources:**
- Upload study materials
- Share assignments
- Create quizzes (basic)

### 4. STUDENT PORTAL:

**Dashboard:**
- Today's timetable
- Recent notices
- Assignment deadlines
- Exam schedule

**Academic:**
- View results/marks
- Subject-wise performance
- Attendance record
- Progress reports

**Assignments:**
- View assignments
- Submit work online
- Check grades/feedback

**Personal:**
- Profile information
- ID card (digital)
- Fee status (their own)

### 5. PARENT PORTAL:

**Dashboard:**
- Children overview
- Recent announcements
- Upcoming events
- Fee dues

**Child Information:**
- Academic results
- Attendance records
- Assignment completion
- Behavior reports

**Communication:**
- Messages from school
- Teacher feedback
- Meeting requests
- Notifications

**Fees:**
- View fee structure
- Payment history
- Due amounts
- Online payment (if integrated)

### 6. ADMIN/STAFF FUNCTIONS:

**Admissions:**
- Online application forms
- Applicant tracking
- Document verification
- Admission approval
- Student enrollment

**Attendance Management:**
- Daily attendance entry
- Attendance reports
- Leave tracking

**Fee Management:**
- Fee collection
- Receipt generation
- Payment tracking
- Defaulters list

**Communication:**
- Bulk SMS/Email
- Notice publishing
- Event management

**Document Management:**
- Upload documents
- Student records
- Staff records
- Circular/notices

### 7. KEY FEATURES BY MODULE:

**Academic Module:**
- Class/Section management
- Subject management
- Timetable creation
- Exam management
- Grade book
- Report cards
- Progress tracking

**Attendance Module:**
- Daily attendance (class-wise)
- Student attendance
- Staff attendance
- Leave management
- Reports

**Examination Module:**
- Exam types (Unit Test, Terminal, Final)
- Mark entry (subject-wise)
- Grade calculation
- Result publishing
- Report card generation
- Topper lists

**Fee Module:**
- Fee types (Admission, Monthly, Exam, etc.)
- Fee structure per class
- Payment recording
- Receipt printing
- Due tracking
- Reports

**Communication Module:**
- Internal messaging
- Notice board
- SMS integration
- Email notifications
- Parent communication

**HR Module (Staff):**
- Staff profiles
- Attendance
- Leave management
- Salary (basic)
- Appraisal records

**Library Module (Optional):**
- Book catalog
- Issue/Return
- Fine management
- Library cards

**Transport Module (Optional):**
- Route management
- Vehicle tracking
- Student allocation
- Fee integration

### 8. DATABASE SCHEMA (Prisma/PostgreSQL):

**Users:**
- id, name, email, password, role, phone, address, avatar, status

**Students:**
- id, user_id, admission_number, class_id, section_id, roll_number, house, DOB, gender, blood_group, admission_date

**Parents:**
- id, user_id, student_id, relationship, occupation, phone

**Teachers:**
- id, user_id, employee_code, qualification, subject_ids, class_ids, joining_date, salary

**Classes:**
- id, name, section, class_teacher_id, academic_year

**Subjects:**
- id, name, code, class_id, teacher_id

**Timetable:**
- id, class_id, day, period, subject_id, teacher_id

**Attendance:**
- id, student_id, date, status, marked_by

**Exams:**
- id, name, type, class_id, start_date, end_date

**Marks:**
- id, exam_id, student_id, subject_id, marks_obtained, total_marks, grade

**Fees:**
- id, student_id, fee_type, amount, due_date, paid_amount, status

**Notices:**
- id, title, content, audience, published_date, expiry_date

**Assignments:**
- id, class_id, subject_id, title, description, due_date, file

**Documents:**
- id, title, type, file_url, uploaded_by, category

### 9. API ROUTES (Next.js App Router):

**Auth:**
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- POST /api/auth/reset-password

**Students:**
- GET /api/students
- POST /api/students
- GET /api/students/:id
- PUT /api/students/:id
- DELETE /api/students/:id
- GET /api/students/:id/attendance
- GET /api/students/:id/marks
- GET /api/students/:id/fees

**Teachers:**
- GET /api/teachers
- POST /api/teachers
- GET /api/teachers/:id
- PUT /api/teachers/:id
- GET /api/teachers/:id/classes
- GET /api/teachers/:id/attendance

**Classes:**
- GET /api/classes
- POST /api/classes
- GET /api/classes/:id
- GET /api/classes/:id/students
- GET /api/classes/:id/timetable
- GET /api/classes/:id/attendance

**Exams:**
- GET /api/exams
- POST /api/exams
- GET /api/exams/:id
- POST /api/exams/:id/marks
- GET /api/exams/:id/results

**Attendance:**
- POST /api/attendance/mark
- GET /api/attendance/:date/:class_id
- PUT /api/attendance/:id

**Fees:**
- GET /api/fees
- POST /api/fees
- GET /api/fees/:student_id
- POST /api/fees/:id/pay

**Notices:**
- GET /api/notices
- POST /api/notices
- GET /api/notices/:id
- PUT /api/notices/:id

**Reports:**
- GET /api/reports/student/:id
- GET /api/reports/class/:id
- GET /api/reports/attendance
- GET /api/reports/fees

### 10. DASHBOARD LAYOUTS:

**Principal Dashboard:**

### 11. CHARTS & VISUALIZATION:
- Use Recharts or Chart.js
- Student performance graphs
- Attendance trends
- Fee collection charts
- Class comparison
- Gender distribution
- Enrollment trends

### 12. REPORTS (Printable PDF):
- Student report card
- Class performance sheet
- Attendance register
- Fee collection report
- Student list by class
- Teacher workload report
- Admission statistics

### 13. NOTIFICATION SYSTEM:
- In-app notifications
- Email notifications (using Resend/SendGrid)
- SMS notifications (using Twilio/Nexmo - optional)
- Real-time updates (using Pusher/Socket.io - optional)

### 14. SECURITY:
- Role-based access control
- Data encryption
- Input validation
- SQL injection prevention
- XSS protection
- CSRF tokens
- Rate limiting
- Audit logs
- Data backup

### 15. FILE UPLOADS:
- Student photos
- Documents (PDF, DOC)
- Assignment submissions
- Profile pictures
- Report cards
- Use UploadThing or S3-compatible storage

## IMPLEMENTATION PRIORITY:

### Phase 1 (Critical):
- Authentication system
- User roles
- Student management
- Teacher management
- Class management
- Basic dashboards

### Phase 2 (High):
- Attendance system
- Exam/Results system
- Fee management
- Notice board
- Parent portal

### Phase 3 (Medium):
- Timetable management
- Assignment system
- Reports generation
- Communication module
- File uploads

### Phase 4 (Optional):
- Library module
- Transport module
- SMS integration
- Online payment
- Mobile app (PWA)

## QUALITY CHECKLIST:

- [ ] All roles can login
- [ ] Principal can view everything
- [ ] Teachers can manage their classes
- [ ] Students can view their results
- [ ] Parents can see their children's information
- [ ] Attendance marking works
- [ ] Results entry and viewing works
- [ ] Fee tracking works
- [ ] Reports generate correctly
- [ ] Notices reach intended audience
- [ ] Data is secure
- [ ] Performance is good
- [ ] Mobile responsive
- [ ] Works on slow connections
- [ ] Easy to use for non-technical staff

## TECH STACK ADDITIONS:
- Database: PostgreSQL with Prisma ORM
- Auth: NextAuth.js v5
- Charts: Recharts
- PDF: @react-pdf/renderer
- Forms: React Hook Form + Zod
- Tables: TanStack Table
- Notifications: Sonner (toast)
- File Upload: UploadThing
- Email: Resend
- Icons: Lucide React
- Date handling: date-fns

Remember: This is a complete school management system, not just a website. The public website should remain as the front-facing part, while the dashboard/portal is for logged-in users. Keep everything professional, secure, and user-friendly for non-technical staff.