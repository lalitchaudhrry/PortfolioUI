// Every fact on the site lives here. Change the text in this file, not in the sections.

export const person = {
  email: 'lc7906798@gmail.com',
  intro: 'I am a Java full stack developer at HCLTech in Noida. I build Spring Boot APIs, the SQL behind them and the React screens in front.',
  resume: '/Lalit_Chaudhary_Resume.pdf',
  links: [
    { label: 'LinkedIn', href: 'https://linkedin.com/in/lalit-chaudhrry' },
    { label: 'GitHub', href: 'https://github.com/lalitchaudhrry' },
    { label: 'LeetCode', href: 'https://leetcode.com/u/lalitchaudhrry' },
  ],
}

export const job = {
  title: 'Graduate Engineer Trainee',
  dates: 'Full time since July 2026, after an internship from March to June',
  points: [
    'I build and maintain modules in Java, Spring Boot, SQL and React for internal tools, used by a delivery team in a large banking environment.',
    'I take requests from report to release under agreed response times, working with developers, testers and senior stakeholders.',
    'I joined as a Java full stack intern and was converted to full time.',
  ],
}

// The stations are real places on the way: school, college, work.
export const route = [
  {
    hindi: 'अलीगढ़',
    english: 'Aligarh',
    when: '2020 to 2022',
    what: 'Gurukul Public School, CBSE',
    detail: 'Class XII 81%, Class X 87%',
  },
  {
    hindi: 'ग्रेटर नोएडा',
    english: 'Greater Noida',
    when: '2022 to 2026',
    what: 'Galgotias University',
    detail: 'B.Tech in Computer Science, CGPA 8.11',
  },
  {
    hindi: 'नोएडा',
    english: 'Noida',
    when: '2026 to now',
    what: 'HCLTech',
    detail: 'Intern in March, full time in July',
  },
]

export const projects = [
  {
    name: 'SpringBites',
    summary: 'A food ordering site with a menu, cart, orders and admin page, and food models you can turn in 3D.',
    part: 'I built login and security in our team of three: JWT, BCrypt password hashing, and admin and user roles. Later I extended it with the new frontend, and fixed a cart bug that made orders fail.',
    stack: 'Java, Spring Boot, React, MySQL, Three.js',
    live: 'https://8xpjlf3dbb.execute-api.ap-southeast-2.amazonaws.com',
    code: 'https://github.com/lalitchaudhrry/RetailOrderingWebsite',
    shots: [
      { src: '/shots/sb-home.webp', alt: 'SpringBites home page, a paper bag torn open to show a pizza' },
      { src: '/shots/sb-menu.webp', alt: 'SpringBites menu with pizzas in a grid' },
      { src: '/shots/sb-product.webp', alt: 'SpringBites pepperoni pizza page with an add to cart button' },
      { src: '/shots/sb-login.webp', alt: 'SpringBites login page' },
    ],
  },
  {
    name: 'Student Management',
    summary: 'A site for keeping student records: add, edit and delete them, or search by name, department and year.',
    part: 'I built the Spring Boot REST API in controller, service and repository layers, and the React site that uses it. The two are hosted separately, with CORS set up between them.',
    stack: 'Java 17, Spring Boot, JPA, MySQL, React',
    live: 'https://student-management-frontend-chi-six.vercel.app',
    code: 'https://github.com/lalitchaudhrry/studentManagementBackend',
    shots: [
      { src: '/shots/sm-home.webp', alt: 'Student Portal home page, yellow, with a graduation cap on a pile of books' },
      { src: '/shots/sm-list.webp', alt: 'Student list with search, department and year filters, with sample data' },
      { src: '/shots/sm-add.webp', alt: 'Form for adding a student' },
    ],
  },
]

// One login in SpringBites. The code is copied from the repository, with some lines left out and long lines broken.
// `stop` is the station the coach stands at: it goes out to the database and comes back.
export const loginStops = ['React page', 'Controller', 'Service', 'Database']
export const login = [
  {
    stop: 0,
    title: 'You press Log in',
    text: 'The React page sends your email and password to the API as JSON.',
    file: 'api.js',
    code: `login: (email, password) =>
  call('POST', '/auth/login',
    { email, password }),`,
  },
  {
    stop: 1,
    title: 'The request arrives',
    text: 'Spring checks that the JSON is valid, and the controller passes it to the service.',
    file: 'AuthController.java',
    code: `@PostMapping("/login")
public AuthResponse login(
    @Valid @RequestBody
    AuthRequest request) {
  return authService.login(request);
}`,
  },
  {
    stop: 2,
    title: 'Your email is looked up',
    text: 'The service tidies it first, so capital letters and extra spaces do not matter.',
    file: 'AuthService.java',
    code: `User user = userRepository
    .findByEmail(
        normalise(request.getEmail()))`,
  },
  {
    stop: 3,
    title: 'MySQL finds the row',
    text: 'Spring Data JPA writes the SQL query from the name of the method.',
    file: 'UserRepository.java',
    code: `public interface UserRepository
    extends JpaRepository<User, Long> {
  Optional<User> findByEmail(String email);
}`,
  },
  {
    stop: 2,
    title: 'Your password is checked',
    text: 'BCrypt compares it with the stored hash. A wrong email and a wrong password get the same answer, so nobody can test which emails exist.',
    file: 'AuthService.java',
    code: `.filter(u -> passwordEncoder.matches(
    request.getPassword(),
    u.getPassword()))
.orElseThrow(
    InvalidCredentialsException::new);`,
  },
  {
    stop: 0,
    title: 'You are in',
    text: 'The page gets a signed token with your email and role, and sends it with every later request.',
    file: 'JwtUtil.java',
    code: `return Jwts.builder()
    .setSubject(email)
    .claim("role", role)
    .signWith(key,
        SignatureAlgorithm.HS256)
    .compact();`,
  },
]

export const wall = [
  ['React', 'MySQL', 'Java', 'JWT', 'Postman'],
  ['Hibernate', 'Git', 'Spring Boot', 'Maven', 'JavaScript'],
  ['Tailwind', 'Java', 'REST APIs', 'React', 'SQL'],
  ['Postman', 'Spring Security', 'MySQL', 'Git', 'Java'],
  ['Maven', 'REST APIs', 'React', 'Hibernate', 'JWT'],
]

export const skills = [
  { name: 'Backend', items: 'Java, Spring Boot, Spring Security, Spring Data JPA (Hibernate), REST APIs, JWT, Maven' },
  { name: 'Frontend and data', items: 'React, JavaScript, Tailwind CSS, SQL, MySQL' },
  { name: 'Tools', items: 'Git, GitHub, Postman, Render, Vercel, Railway' },
  { name: 'Fundamentals', items: 'Data structures and algorithms, OOP, DBMS, operating systems, computer networks' },
]

export const achievements = [
  { title: 'Smart India Hackathon', text: 'Led my team to 12th of 130 teams at the campus round and presented our solution to the judges.' },
  { title: '500+ problems solved', text: 'Across coding platforms, shared along the way as a public daily challenge.', link: { label: 'Daily challenge', href: 'https://www.instagram.com/mahh_techlifeeee' } },
  { title: 'Research paper', text: 'Co-authored and presented a paper on online exam proctoring at the ICRACS 2026 conference.' },
  {
    title: 'Certificates',
    text: 'Java from GeeksforGeeks and SQL (Basic) from HackerRank.',
    link: { label: 'Java certificate', href: 'https://drive.google.com/file/d/1i0BpU7dIPOTzUDPc0B2vFbXKebRRtznF/view' },
    link2: { label: 'SQL certificate', href: 'https://drive.google.com/file/d/1lcU5roMGrfDlOqB2dfA45Nip7IoA_KTp/view' },
  },
]
