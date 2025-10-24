Text file: Home.tsx
Latest content with line numbers:
2	import { Button } from "@/components/ui/button";
3	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
4	import { Badge } from "@/components/ui/badge";
5	import { APP_TITLE, getLoginUrl } from "@/const";
6	import { Link } from "wouter";
7	import { BookOpen, Users, Award, TrendingUp, Globe, Video, CheckCircle2, Star } from "lucide-react";
8	
9	export default function Home() {
10	  const { user, isAuthenticated } = useAuth();
11	
12	  return (
13	    <div className="min-h-screen flex flex-col">
14	      {/* Header / Navbar */}
15	      <header className="border-b bg-white/95 backdrop-blur sticky top-0 z-50">
16	        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
17	          <div className="flex items-center gap-2">
18	            <BookOpen className="h-8 w-8 text-primary" />
19	            <h1 className="text-2xl font-bold">{APP_TITLE}</h1>
20	          </div>
21	          <nav className="hidden md:flex items-center gap-6">
22	            <Link href="/">
23	              <a className="text-sm font-medium hover:text-primary transition-colors">Accueil</a>
24	            </Link>
25	            <Link href="/courses">
26	              <a className="text-sm font-medium hover:text-primary transition-colors">Formations</a>
27	            </Link>
28	            <Link href="/about">
29	              <a className="text-sm font-medium hover:text-primary transition-colors">À propos</a>
30	            </Link>
31	            {isAuthenticated ? (
32	              <>
33	                <Link href="/dashboard">
34	                  <a className="text-sm font-medium hover:text-primary transition-colors">Mon espace</a>
35	                </Link>
36	                {user?.role === "admin" && (
37	                  <Link href="/admin">
38	                    <a className="text-sm font-medium hover:text-primary transition-colors">Admin</a>
39	                  </Link>
40	                )}
41	              </>
42	            ) : (
43	              <Button asChild>
44	                <a href={getLoginUrl()}>Connexion</a>
45	              </Button>
46	            )}
47	          </nav>
48	        </div>
49	      </header>
50	
51	      {/* Hero Section */}
52	      <section className="bg-gradient-to-br from-primary/10 via-primary/5 to-background py-20">
53	        <div className="container mx-auto px-4">
54	          <div className="max-w-3xl mx-auto text-center">
55	            <Badge className="mb-4" variant="secondary">
56	              Plateforme d'apprentissage en ligne
57	            </Badge>
58	            <h2 className="text-4xl md:text-5xl font-bold mb-6">
59	              Développez vos compétences avec {APP_TITLE}
60	            </h2>
61	            <p className="text-xl text-muted-foreground mb-8">
62	              Accédez à des formations de qualité professionnelle dans les domaines du développement web,
63	              du design, du marketing digital et bien plus encore.
64	            </p>
65	            <div className="flex flex-col sm:flex-row gap-4 justify-center">
66	              <Button size="lg" asChild>
67	                <Link href="/courses">
68	                  <a>Explorer les formations</a>
69	                </Link>
70	              </Button>
71	              {!isAuthenticated && (
72	                <Button size="lg" variant="outline" asChild>
73	                  <a href={getLoginUrl()}>Commencer gratuitement</a>
74	                </Button>
75	              )}
76	            </div>
77	          </div>
78	        </div>
79	      </section>
80	
81	      {/* Stats Section */}
82	      <section className="py-16 bg-muted/50">
83	        <div className="container mx-auto px-4">
84	          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
85	            <div className="text-center">
86	              <div className="flex justify-center mb-4">
87	                <BookOpen className="h-12 w-12 text-primary" />
88	              </div>
89	              <div className="text-3xl font-bold mb-2">100+</div>
90	              <div className="text-muted-foreground">Formations</div>
91	            </div>
92	            <div className="text-center">
93	              <div className="flex justify-center mb-4">
94	                <Users className="h-12 w-12 text-primary" />
95	              </div>
96	              <div className="text-3xl font-bold mb-2">10,000+</div>
97	              <div className="text-muted-foreground">Étudiants</div>
98	            </div>
99	            <div className="text-center">
100	              <div className="flex justify-center mb-4">