import { useState, useRef, useEffect } from "react";
import {
  Search, ChevronDown, ChevronRight, Star, Users, BookOpen,
  Award, Globe, Play, X, Menu, ArrowRight, CheckCircle,
  Clock, BarChart2, Briefcase, TrendingUp, Shield, Code2,
  Database, Cloud, Cpu, PenTool, MonitorPlay, Building2,
  Quote, Mail, Phone, MapPin, Youtube, Linkedin, Twitter,
  Facebook, Instagram, ChevronLeft, ExternalLink, Zap,
  GraduationCap, BadgeCheck, ThumbsUp,
} from "lucide-react";

// ── DATA ──────────────────────────────────────────────────────────────────────

const CATEGORIES = [
  { label: "AI & Machine Learning", icon: Cpu, count: 42, hot: true },
  { label: "Cloud Computing", icon: Cloud, count: 38, hot: true },
  { label: "Data Science", icon: Database, count: 51, hot: false },
  { label: "Cybersecurity", icon: Shield, count: 29, hot: false },
  { label: "Project Management", icon: Briefcase, count: 24, hot: false },
  { label: "Software Development", icon: Code2, count: 67, hot: false },
  { label: "Digital Marketing", icon: TrendingUp, count: 33, hot: false },
  { label: "Business & Leadership", icon: Building2, count: 28, hot: false },
  { label: "DevOps", icon: BarChart2, count: 19, hot: false },
  { label: "UI/UX Design", icon: PenTool, count: 22, hot: false },
];

const NAV_MENUS = [
  {
    label: "Programs",
    children: [
      { group: "AI & Data", items: ["AI Engineer", "Data Scientist", "ML Engineer", "NLP Specialist"] },
      { group: "Cloud & DevOps", items: ["AWS Solutions Architect", "Azure Administrator", "DevOps Engineer", "Kubernetes Admin"] },
      { group: "Cybersecurity", items: ["Ethical Hacking", "CISSP", "CompTIA Security+", "CEH"] },
      { group: "Management", items: ["PMP Certification", "Agile Scrum Master", "ITIL 4 Foundation", "Prince2"] },
    ],
  },
  { label: "For Business", children: null },
  { label: "Resources", children: null },
];

const COURSE_TABS = ["All", "AI & ML", "Cloud", "Data Science", "Cybersecurity", "DevOps", "Management"];

const COURSES = [
  {
    id: 1,
    tab: ["All", "AI & ML"],
    title: "Post Graduate Program in AI and Machine Learning",
    partner: "Purdue University",
    partnerLogo: "PU",
    rating: 4.8,
    reviews: 3241,
    duration: "11 Months",
    lessons: 32,
    level: "Beginner",
    price: "₹1,99,000",
    badge: "Top Rated",
    badgeColor: "bg-green-600",
    img: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 2,
    tab: ["All", "Cloud"],
    title: "AWS Cloud Architect Master Program",
    partner: "Amazon Web Services",
    partnerLogo: "AWS",
    rating: 4.7,
    reviews: 2894,
    duration: "8 Months",
    lessons: 28,
    level: "Intermediate",
    price: "₹1,49,000",
    badge: "Bestseller",
    badgeColor: "bg-orange-500",
    img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 3,
    tab: ["All", "Data Science"],
    title: "Data Science Bootcamp with Python & R",
    partner: "Caltech CTME",
    partnerLogo: "CT",
    rating: 4.9,
    reviews: 4102,
    duration: "9 Months",
    lessons: 36,
    level: "Beginner",
    price: "₹1,75,000",
    badge: "New",
    badgeColor: "bg-blue-600",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 4,
    tab: ["All", "Cybersecurity"],
    title: "Cyber Security Expert Master Program",
    partner: "EC-Council",
    partnerLogo: "EC",
    rating: 4.7,
    reviews: 1872,
    duration: "6 Months",
    lessons: 22,
    level: "Advanced",
    price: "₹1,25,000",
    badge: "Hot",
    badgeColor: "bg-red-500",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 5,
    tab: ["All", "DevOps"],
    title: "DevOps Engineer Master Program",
    partner: "KodeKloud",
    partnerLogo: "KK",
    rating: 4.6,
    reviews: 1543,
    duration: "7 Months",
    lessons: 26,
    level: "Intermediate",
    price: "₹99,000",
    badge: "Trending",
    badgeColor: "bg-purple-600",
    img: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 6,
    tab: ["All", "Management"],
    title: "PMP® Certification Training Program",
    partner: "PMI Authorized",
    partnerLogo: "PM",
    rating: 4.8,
    reviews: 5310,
    duration: "3 Months",
    lessons: 15,
    level: "Intermediate",
    price: "₹49,000",
    badge: "Bestseller",
    badgeColor: "bg-orange-500",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 7,
    tab: ["All", "AI & ML"],
    title: "Generative AI & Prompt Engineering",
    partner: "Google Cloud",
    partnerLogo: "GC",
    rating: 4.9,
    reviews: 2188,
    duration: "4 Months",
    lessons: 18,
    level: "Beginner",
    price: "₹79,000",
    badge: "New",
    badgeColor: "bg-blue-600",
    img: "https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 8,
    tab: ["All", "Cloud"],
    title: "Microsoft Azure Data Engineer",
    partner: "Microsoft",
    partnerLogo: "MS",
    rating: 4.7,
    reviews: 1621,
    duration: "5 Months",
    lessons: 20,
    level: "Intermediate",
    price: "₹1,10,000",
    badge: "Top Rated",
    badgeColor: "bg-green-600",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=220&fit=crop&auto=format",
  },
];

const PARTNERS = [
  { name: "Caltech CTME", short: "Caltech" },
  { name: "Purdue University", short: "Purdue" },
  { name: "MIT xPRO", short: "MIT" },
  { name: "IBM", short: "IBM" },
  { name: "Google Cloud", short: "Google" },
  { name: "Amazon AWS", short: "AWS" },
  { name: "Microsoft", short: "MSFT" },
  { name: "EC-Council", short: "EC" },
];

const STATS = [
  { value: "40M+", label: "Learners Worldwide" },
  { value: "500+", label: "Courses & Programs" },
  { value: "2,000+", label: "Hiring Partners" },
  { value: "150+", label: "Countries" },
];

const TESTIMONIALS = [
  {
    name: "Rahul Verma",
    role: "Data Engineer at Microsoft",
    avatar: "RV",
    course: "Data Science Bootcamp",
    rating: 5,
    text: "The Data Science Bootcamp completely transformed my career. I went from a marketing analyst to a Data Engineer at Microsoft within 9 months of completing the program. The live sessions, mentor support, and hands-on projects were exceptional.",
    salary: "120% hike",
  },
  {
    name: "Sneha Patel",
    role: "Cloud Architect at Infosys",
    avatar: "SP",
    course: "AWS Cloud Architect",
    rating: 5,
    text: "I cleared my AWS Solutions Architect – Professional exam in the first attempt thanks to the rigorous practice tests and live doubt-clearing sessions. The instructors have real-world experience and it really shows.",
    salary: "85% hike",
  },
  {
    name: "Arjun Krishnan",
    role: "AI Engineer at Flipkart",
    avatar: "AK",
    course: "PG Program in AI & ML",
    rating: 5,
    text: "Purdue University's PG Program gave me the academic credibility and practical skills to land my dream job. The capstone project I built directly became part of my portfolio and impressed my interviewers.",
    salary: "140% hike",
  },
  {
    name: "Priya Nambiar",
    role: "Security Analyst at Wipro",
    avatar: "PN",
    course: "Cyber Security Expert",
    rating: 5,
    text: "The CEH certification training was thorough, current, and incredibly practical. Lab simulations were exactly what I needed to build confidence before stepping into a real SOC environment.",
    salary: "70% hike",
  },
];

const SEARCH_SUGGESTIONS = [
  "Data Science", "Machine Learning", "AWS Certification", "Python",
  "PMP Certification", "Cyber Security", "DevOps", "Power BI",
  "Artificial Intelligence", "SQL for Beginners",
];

const BLOGS = [
  {
    tag: "AI & ML",
    title: "Top 10 Machine Learning Algorithms Every Data Scientist Must Know",
    date: "Jun 18, 2026",
    readTime: "8 min read",
    img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=220&fit=crop&auto=format",
  },
  {
    tag: "Cloud",
    title: "AWS vs Azure vs GCP: Which Cloud Platform Should You Choose in 2026?",
    date: "Jun 12, 2026",
    readTime: "11 min read",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=220&fit=crop&auto=format",
  },
  {
    tag: "Career",
    title: "How to Land a Six-Figure Data Engineering Job Without a CS Degree",
    date: "Jun 5, 2026",
    readTime: "6 min read",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=220&fit=crop&auto=format",
  },
];

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function StarRating({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={size}
          className={s <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"}
        />
      ))}
    </span>
  );
}

function CourseCard({ course }: { course: (typeof COURSES)[0] }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="bg-white rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden">
        <img
          src={course.img}
          alt={course.title}
          className={`w-full h-44 object-cover transition-transform duration-500 ${hovered ? "scale-105" : "scale-100"}`}
        />
        <span className={`absolute top-3 left-3 text-white text-[10px] font-bold px-2 py-0.5 rounded-full ${course.badgeColor}`}>
          {course.badge}
        </span>
        {hovered && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <button className="bg-white text-primary font-semibold text-sm px-4 py-2 rounded-full flex items-center gap-2 hover:bg-primary hover:text-white transition-colors">
              <Play size={14} className="fill-current" /> Preview Course
            </button>
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-7 h-7 rounded-md bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center">
            {course.partnerLogo}
          </span>
          <span className="text-xs text-muted-foreground font-medium">{course.partner}</span>
        </div>
        <h3 className="font-bold text-foreground text-sm leading-snug mb-3 flex-1">{course.title}</h3>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-amber-500 text-xs font-bold">{course.rating}</span>
          <StarRating rating={course.rating} />
          <span className="text-xs text-muted-foreground">({course.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1"><Clock size={11} />{course.duration}</span>
          <span className="flex items-center gap-1"><BookOpen size={11} />{course.lessons} lessons</span>
          <span className="flex items-center gap-1"><BarChart2 size={11} />{course.level}</span>
        </div>
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="font-bold text-foreground text-base">{course.price}</span>
          <button className="px-3 py-1.5 bg-primary text-white text-xs font-semibold rounded-lg hover:bg-red-600 transition-colors">
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenu, setMegaMenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const searchRef = useRef<HTMLDivElement>(null);

  const filteredCourses = COURSES.filter((c) => c.tab.includes(activeTab));

  const filteredSuggestions = searchQuery
    ? SEARCH_SUGGESTIONS.filter((s) => s.toLowerCase().includes(searchQuery.toLowerCase()))
    : SEARCH_SUGGESTIONS.slice(0, 6);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'Nunito Sans', sans-serif" }}>

      {/* ── ANNOUNCEMENT BAR ── */}
      {announcementVisible && (
        <div className="bg-gradient-to-r from-orange-600 to-primary text-white text-xs py-2 px-4 text-center relative">
          <span className="font-semibold">🎉 Limited Offer:</span> Get up to{" "}
          <span className="font-bold underline cursor-pointer">30% off</span> on all Master Programs. Ends June 30!{" "}
          <button className="ml-2 underline font-semibold hover:text-orange-200">Claim Now</button>
          <button
            onClick={() => setAnnouncementVisible(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 opacity-70 hover:opacity-100"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* ── NAVBAR ── */}
      <header
        className="sticky top-0 z-50 bg-white border-b border-border shadow-sm"
        onMouseLeave={() => setMegaMenu(null)}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center h-16 gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <GraduationCap size={18} className="text-white" />
            </div>
            <span className="text-xl font-black text-foreground" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Simpli<span className="text-primary">learn</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 flex-1">
            {NAV_MENUS.map((m) => (
              <div key={m.label} className="relative">
                <button
                  className="flex items-center gap-1 px-3 py-2 text-sm font-semibold text-foreground/80 hover:text-primary rounded-lg hover:bg-muted transition-colors"
                  onMouseEnter={() => m.children && setMegaMenu(m.label)}
                  onClick={() => m.children && setMegaMenu(megaMenu === m.label ? null : m.label)}
                >
                  {m.label}
                  {m.children && <ChevronDown size={14} className={`transition-transform ${megaMenu === m.label ? "rotate-180" : ""}`} />}
                </button>

                {/* Mega Menu */}
                {m.children && megaMenu === m.label && (
                  <div
                    className="absolute top-full left-0 mt-1 bg-white shadow-2xl border border-border rounded-xl p-6 grid grid-cols-4 gap-6 w-[680px]"
                    onMouseEnter={() => setMegaMenu(m.label)}
                  >
                    {m.children.map((group) => (
                      <div key={group.group}>
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">{group.group}</p>
                        <ul className="space-y-2">
                          {group.items.map((item) => (
                            <li key={item}>
                              <a href="#" className="text-sm text-foreground hover:text-primary transition-colors hover:underline">{item}</a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search */}
          <div className="hidden md:flex flex-1 max-w-sm relative" ref={searchRef}>
            <div className="relative w-full">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="What do you want to learn?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-border rounded-full bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>
            {showSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-xl z-50 py-2 overflow-hidden">
                <p className="text-[10px] font-bold text-muted-foreground uppercase px-4 py-1.5">
                  {searchQuery ? "Suggestions" : "Popular Searches"}
                </p>
                {filteredSuggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSearchQuery(s); setShowSuggestions(false); }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-muted flex items-center gap-2 text-foreground"
                  >
                    <Search size={12} className="text-muted-foreground" /> {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Auth */}
          <div className="hidden lg:flex items-center gap-2 flex-shrink-0">
            <button className="px-4 py-2 text-sm font-semibold text-primary border border-primary rounded-full hover:bg-primary/5 transition-colors">
              Log In
            </button>
            <button className="px-4 py-2 text-sm font-bold bg-primary text-white rounded-full hover:bg-red-600 transition-colors">
              Sign Up Free
            </button>
          </div>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-md hover:bg-muted">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-border px-4 py-4 space-y-2">
            {NAV_MENUS.map((m) => (
              <a key={m.label} href="#" className="block py-2.5 text-sm font-semibold text-foreground border-b border-border/40 last:border-0">
                {m.label}
              </a>
            ))}
            <div className="flex gap-3 pt-3">
              <button className="flex-1 py-2.5 text-sm font-semibold text-primary border border-primary rounded-full">Log In</button>
              <button className="flex-1 py-2.5 text-sm font-bold bg-primary text-white rounded-full">Sign Up</button>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}>
        {/* decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #e84118, transparent)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5" style={{ background: "radial-gradient(circle, #e84118, transparent)" }} />

        <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center relative z-10">
          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 text-orange-300 text-xs font-bold px-3 py-1.5 rounded-full border border-orange-300/20 mb-5">
              <Zap size={12} /> #1 Online Bootcamp Provider
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Upskill for the{" "}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(90deg, #e84118, #ff9a44)" }}>
                Future of Work
              </span>
            </h1>
            <p className="text-blue-200 text-base leading-relaxed mb-8 max-w-lg">
              Join 40 million+ learners on the world"s most trusted platform for tech, data, and business skills. Programs with top university certificates.
            </p>

            {/* Search bar */}
            <div className="flex bg-white rounded-xl overflow-hidden shadow-2xl mb-6 max-w-xl">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                placeholder="Search 500+ courses (e.g. Data Science, AWS...)"
                className="flex-1 pl-5 pr-4 py-4 text-sm focus:outline-none text-foreground"
              />
              <button className="bg-primary text-white px-6 py-4 font-bold text-sm hover:bg-red-600 transition-colors flex-shrink-0">
                Search
              </button>
            </div>

            {/* popular tags */}
            <div className="flex flex-wrap gap-2">
              <span className="text-blue-300 text-xs mr-1">Trending:</span>
              {["AI Engineer", "Data Scientist", "AWS Architect", "PMP"].map((t) => (
                <button
                  key={t}
                  className="text-xs bg-white/10 text-blue-200 px-3 py-1 rounded-full border border-white/10 hover:bg-white/20 transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Hero visual — floating card stack */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative w-80">
              {/* Main card */}
              <div className="bg-white rounded-2xl shadow-2xl p-5 relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Cpu size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-foreground">AI & Machine Learning</p>
                    <p className="text-[10px] text-muted-foreground">Purdue University Certificate</p>
                  </div>
                </div>
                <div className="h-1.5 bg-muted rounded-full mb-1.5">
                  <div className="h-1.5 bg-primary rounded-full w-3/4" />
                </div>
                <p className="text-[10px] text-muted-foreground mb-4">75% Complete — Module 8 of 11</p>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {["RK", "AS", "PM"].map((a) => (
                      <div key={a} className="w-6 h-6 rounded-full bg-primary text-white text-[9px] font-bold flex items-center justify-center border-2 border-white">
                        {a}
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-muted-foreground">+2,400 learners enrolled</p>
                </div>
              </div>
              {/* Badge card */}
              <div className="absolute -top-4 -right-6 bg-green-500 text-white rounded-xl px-3 py-2 shadow-lg z-20 text-xs font-bold flex items-center gap-1.5">
                <BadgeCheck size={14} /> Certificate Awarded
              </div>
              {/* Stats card */}
              <div className="absolute -bottom-4 -left-6 bg-white rounded-xl shadow-lg p-3 z-20 flex items-center gap-2.5">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center">
                  <ThumbsUp size={14} className="text-amber-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground">96% Job Success</p>
                  <p className="text-[10px] text-muted-foreground">Rated by alumni</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map(({ value, label }) => (
              <div key={label} className="text-center">
                <p className="text-2xl md:text-3xl font-black text-white" style={{ fontFamily: "'Nunito', sans-serif" }}>{value}</p>
                <p className="text-blue-300 text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── UNIVERSITY PARTNERS ── */}
      <section className="bg-muted/50 py-8 border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">
            Programs in Partnership With World-Class Universities & Companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {PARTNERS.map((p) => (
              <div key={p.name} className="flex items-center gap-2 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <div className="w-9 h-9 rounded-lg bg-foreground/10 flex items-center justify-center text-xs font-black text-foreground">
                  {p.short}
                </div>
                <span className="text-sm font-bold text-foreground/60 hidden sm:block">{p.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">Our Programs</span>
              <h2 className="text-3xl font-black text-foreground mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                Top Picks for You
              </h2>
            </div>
            <a href="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
              View All Programs <ArrowRight size={14} />
            </a>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-8 scrollbar-hide">
            {COURSE_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-primary"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Course Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="py-16 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Browse by Category</span>
            <h2 className="text-3xl font-black text-foreground mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Explore All Domains
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {CATEGORIES.map(({ label, icon: Icon, count, hot }) => (
              <button
                key={label}
                onClick={() => {
                  const match = COURSE_TABS.find((t) => label.startsWith(t.split(" ")[0]));
                  if (match) setActiveTab(match);
                  document.getElementById("courses")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative bg-white rounded-xl border border-border p-4 text-center hover:border-primary hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                {hot && (
                  <span className="absolute -top-2 -right-2 bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    HOT
                  </span>
                )}
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <Icon size={18} className="text-primary" />
                </div>
                <p className="text-xs font-bold text-foreground leading-snug mb-1">{label}</p>
                <p className="text-[10px] text-muted-foreground">{count} courses</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Why Simplilearn</span>
            <h2 className="text-3xl font-black text-foreground mt-1 mb-4 leading-tight" style={{ fontFamily: "'Nunito', sans-serif" }}>
              The Smarter Way to Upskill
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our blended learning model combines instructor-led live sessions, self-paced content,
              real-world projects, and career support — all in one place.
            </p>
            <div className="grid grid-cols-2 gap-5">
              {[
                { icon: MonitorPlay, title: "Live Instructor Sessions", desc: "Learn from industry experts in real-time virtual classrooms." },
                { icon: Award, title: "Globally Recognized Certs", desc: "Certificates from Caltech, MIT, Purdue & top companies." },
                { icon: Briefcase, title: "Career Assistance", desc: "Resume building, mock interviews, and job placement support." },
                { icon: Globe, title: "Flexible Learning", desc: "Access anytime, from anywhere, on any device." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop&auto=format"
              alt="Students in live online class"
              className="rounded-2xl object-cover w-full h-44 col-span-2"
            />
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop&auto=format"
              alt="Certificate program"
              className="rounded-2xl object-cover w-full h-36"
            />
            <div className="bg-primary rounded-2xl p-5 flex flex-col justify-between h-36">
              <Quote size={22} className="text-white/40" />
              <div>
                <p className="text-white font-bold text-2xl" style={{ fontFamily: "'Nunito', sans-serif" }}>96%</p>
                <p className="text-orange-200 text-xs">Learner satisfaction rate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ENTERPRISE ── */}
      <section className="py-16" style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)" }}>
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <span className="text-orange-400 text-xs font-bold uppercase tracking-widest">Corporate Training</span>
            <h2 className="text-3xl font-black mt-1 mb-4 leading-tight" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Train Your Entire Organization
            </h2>
            <p className="text-blue-200 leading-relaxed mb-8">
              Simplilearn for Business delivers customized learning programs for teams of 10 to 10,000+.
              Trusted by 1,500+ enterprises including Wipro, Accenture, and Cognizant.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { num: "1,500+", label: "Enterprise Clients" },
                { num: "500K+", label: "Corporate Learners" },
                { num: "40+", label: "Industry Sectors" },
                { num: "2x", label: "Avg. ROI Reported" },
              ].map(({ num, label }) => (
                <div key={label} className="bg-white/10 rounded-xl p-4">
                  <p className="text-2xl font-black text-white" style={{ fontFamily: "'Nunito', sans-serif" }}>{num}</p>
                  <p className="text-blue-300 text-xs">{label}</p>
                </div>
              ))}
            </div>
            <button className="px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-red-600 transition-colors flex items-center gap-2">
              Get a Demo <ArrowRight size={16} />
            </button>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-white font-bold text-lg mb-5">Request a Callback</h3>
            <div className="space-y-4">
              {[
                { label: "Full Name", placeholder: "Amit Kumar", type: "text" },
                { label: "Work Email", placeholder: "amit@company.com", type: "email" },
                { label: "Phone Number", placeholder: "+91 98765 43210", type: "tel" },
              ].map(({ label, placeholder, type }) => (
                <div key={label}>
                  <label className="text-blue-200 text-xs font-semibold mb-1 block">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-white text-sm placeholder:text-blue-300/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              ))}
              <div>
                <label className="text-blue-200 text-xs font-semibold mb-1 block">Team Size</label>
                <select className="w-full px-4 py-2.5 bg-white/10 border border-white/20 rounded-lg text-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50">
                  <option>10–50 employees</option>
                  <option>51–200 employees</option>
                  <option>201–1000 employees</option>
                  <option>1000+ employees</option>
                </select>
              </div>
              <button className="w-full py-3 bg-primary text-white font-bold rounded-lg hover:bg-red-600 transition-colors">
                Request Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="text-primary text-xs font-bold uppercase tracking-widest">Success Stories</span>
            <h2 className="text-3xl font-black text-foreground mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
              Learners Who Transformed Their Careers
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl border border-border shadow-lg p-8 md:p-10">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary text-white font-black text-xl flex items-center justify-center" style={{ fontFamily: "'Nunito', sans-serif" }}>
                    {TESTIMONIALS[testimonialIdx].avatar}
                  </div>
                  <div className="mt-3 text-center">
                    <span className="inline-block bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-lg border border-green-200">
                      {TESTIMONIALS[testimonialIdx].salary}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <Quote size={28} className="text-primary/20 mb-3" />
                  <p className="text-foreground leading-relaxed text-base mb-5 italic">
                    "{TESTIMONIALS[testimonialIdx].text}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div>
                      <p className="font-bold text-foreground">{TESTIMONIALS[testimonialIdx].name}</p>
                      <p className="text-muted-foreground text-sm">{TESTIMONIALS[testimonialIdx].role}</p>
                      <p className="text-primary text-xs mt-0.5 font-semibold">Course: {TESTIMONIALS[testimonialIdx].course}</p>
                    </div>
                  </div>
                  <StarRating rating={TESTIMONIALS[testimonialIdx].rating} size={14} />
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={() => setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${i === testimonialIdx ? "bg-primary w-6" : "bg-border"}`}
                />
              ))}
              <button
                onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── HIRING COMPANIES ── */}
      <section className="py-12 bg-white border-y border-border">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest mb-6">
            Our Learners Work At Top Companies
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {["Google", "Amazon", "Microsoft", "Infosys", "Wipro", "TCS", "Flipkart", "IBM"].map((c) => (
              <div key={c} className="text-foreground/30 hover:text-foreground/70 transition-colors cursor-pointer">
                <span className="text-lg font-black" style={{ fontFamily: "'Nunito', sans-serif" }}>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BLOG ── */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-primary text-xs font-bold uppercase tracking-widest">Learning Resources</span>
              <h2 className="text-3xl font-black text-foreground mt-1" style={{ fontFamily: "'Nunito', sans-serif" }}>
                From Our Blog
              </h2>
            </div>
            <a href="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
              All Articles <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {BLOGS.map((b) => (
              <article key={b.title} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all hover:-translate-y-0.5 group">
                <div className="overflow-hidden">
                  <img
                    src={b.img}
                    alt={b.title}
                    className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2 py-1 rounded-full">
                    {b.tag}
                  </span>
                  <h3 className="font-bold text-foreground text-sm leading-snug mt-3 mb-3 group-hover:text-primary transition-colors">
                    {b.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{b.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1"><Clock size={10} />{b.readTime}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-16 bg-primary">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-black mb-4" style={{ fontFamily: "'Nunito', sans-serif" }}>
            Start Your Learning Journey Today
          </h2>
          <p className="text-orange-100 text-base mb-8 leading-relaxed">
            Join 40 million learners. Access 500+ courses, live classes, and expert mentorship.
            Get certified and hired — your career transformation starts now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3.5 bg-white text-primary font-black rounded-full hover:bg-orange-50 transition-colors flex items-center gap-2 justify-center">
              Explore Programs <ArrowRight size={16} />
            </button>
            <button className="px-8 py-3.5 border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors flex items-center gap-2 justify-center">
              <Play size={16} className="fill-current" /> Watch Demo
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1a1a2e] text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-5 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap size={18} className="text-white" />
                </div>
                <span className="text-xl font-black" style={{ fontFamily: "'Nunito', sans-serif" }}>
                  Simpli<span className="text-primary">learn</span>
                </span>
              </div>
              <p className="text-blue-300 text-sm leading-relaxed mb-5 max-w-xs">
                The world"s most trusted online bootcamp platform, empowering professionals with real-world skills since 2009.
              </p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                  <button key={i} className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary transition-colors">
                    <Icon size={13} />
                  </button>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              {
                title: "Programs",
                links: ["AI & Machine Learning", "Cloud Computing", "Data Science", "Cybersecurity", "DevOps", "Project Management"],
              },
              {
                title: "Company",
                links: ["About Us", "Careers", "Press & Media", "Partners", "Blog", "Sitemap"],
              },
              {
                title: "Support",
                links: ["Help Center", "Learner Reviews", "Refund Policy", "Accessibility", "Terms of Use", "Privacy Policy"],
              },
            ].map(({ title, links }) => (
              <div key={title}>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">{title}</p>
                <ul className="space-y-2.5">
                  {links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-blue-300 text-sm hover:text-white transition-colors">{l}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Contact row */}
          <div className="border-t border-white/10 pt-8 mb-6 flex flex-wrap gap-6 text-blue-300 text-sm">
            <span className="flex items-center gap-2"><Phone size={13} /> +1 (844) 532-7688</span>
            <span className="flex items-center gap-2"><Mail size={13} /> support@simplilearn.com</span>
            <span className="flex items-center gap-2"><MapPin size={13} /> 201 Spear St, Suite 1100, San Francisco, CA</span>
          </div>

          {/* Bottom */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-blue-400 text-xs">
            <p>© 2026 Simplilearn Solutions Pvt. Ltd. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
              <a href="#" className="hover:text-white transition-colors">Do Not Sell My Info</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
