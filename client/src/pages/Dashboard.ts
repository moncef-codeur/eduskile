Text file: Dashboard.tsx
Latest content with line numbers:
1	import { useAuth } from "@/_core/hooks/useAuth";
2	import { trpc } from "@/lib/trpc";
3	import { Button } from "@/components/ui/button";
4	import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
5	import { Progress } from "@/components/ui/progress";
6	import { Skeleton } from "@/components/ui/skeleton";
7	import { Badge } from "@/components/ui/badge";
8	import { Link } from "wouter";
9	import { BookOpen, Award, TrendingUp, Clock, PlayCircle } from "lucide-react";
10	
11	export default function Dashboard() {
12	  const { user } = useAuth();
13	
14	  // Récupérer les cours de l'utilisateur
15	  const { data: enrolledCourses, isLoading: coursesLoading } = trpc.enrollments.getMyCourses.useQuery();
16	
17	  // Récupérer les certificats
18	  const { data: certificates, isLoading: certificatesLoading } = trpc.certificates.getMyCertificates.useQuery();
19	
20	  const completedCourses = enrolledCourses?.filter((item: any) => item.enrollment.completedAt) || [];
21	  const inProgressCourses = enrolledCourses?.filter((item: any) => !item.enrollment.completedAt) || [];
22	
23	  return (
24	    <div className="min-h-screen bg-background">
25	      {/* Header */}
26	      <div className="border-b bg-muted/30">
27	        <div className="container mx-auto px-4 py-8">
28	          <h1 className="text-3xl font-bold mb-2">Mon tableau de bord</h1>
29	          <p className="text-muted-foreground">Bienvenue, {user?.name || user?.email}</p>
30	        </div>
31	      </div>
32	
33	      <div className="container mx-auto px-4 py-8">
34	        {/* Statistiques */}
35	        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
36	          <Card>
37	            <CardHeader className="pb-3">
38	              <div className="flex items-center justify-between">
39	                <CardTitle className="text-sm font-medium">Formations en cours</CardTitle>
40	                <BookOpen className="h-4 w-4 text-muted-foreground" />
41	              </div>
42	            </CardHeader>
43	            <CardContent>
44	              <div className="text-2xl font-bold">{inProgressCourses.length}</div>
45	            </CardContent>
46	          </Card>
47	
48	          <Card>
49	            <CardHeader className="pb-3">
50	              <div className="flex items-center justify-between">
51	                <CardTitle className="text-sm font-medium">Formations terminées</CardTitle>
52	                <TrendingUp className="h-4 w-4 text-muted-foreground" />
53	              </div>
54	            </CardHeader>
55	            <CardContent>
56	              <div className="text-2xl font-bold">{completedCourses.length}</div>
57	            </CardContent>
58	          </Card>
59	
60	          <Card>
61	            <CardHeader className="pb-3">
62	              <div className="flex items-center justify-between">
63	                <CardTitle className="text-sm font-medium">Certificats obtenus</CardTitle>
64	                <Award className="h-4 w-4 text-muted-foreground" />
65	              </div>
66	            </CardHeader>
67	            <CardContent>
68	              <div className="text-2xl font-bold">{certificates?.length || 0}</div>
69	            </CardContent>
70	          </Card>
71	
72	          <Card>
73	            <CardHeader className="pb-3">
74	              <div className="flex items-center justify-between">
75	                <CardTitle className="text-sm font-medium">Temps total</CardTitle>
76	                <Clock className="h-4 w-4 text-muted-foreground" />
77	              </div>
78	            </CardHeader>
79	            <CardContent>
80	              <div className="text-2xl font-bold">-</div>
81	            </CardContent>
82	          </Card>
83	        </div>
84	
85	        {/* Formations en cours */}
86	        <div className="mb-8">
87	          <div className="flex items-center justify-between mb-4">
88	            <h2 className="text-2xl font-bold">Formations en cours</h2>
89	            <Button variant="outline" asChild>
90	              <Link href="/courses">
91	                <a>Parcourir le catalogue</a>
92	              </Link>
93	            </Button>
94	          </div>
95	
96	          {coursesLoading ? (
97	            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
98	              {[1, 2, 3].map((i) => (
99	                <Card key={i}>
100	                  <CardHeader>
101	                    <Skeleton className="h-40 w-full mb-4" />
102	                    <Skeleton className="h-6 w-3/4 mb-2" />
103	                    <Skeleton className="h-4 w-full" />
104	                  </CardHeader>
105	                </Card>
106	              ))}
107	            </div>
108	          ) : inProgressCourses.length > 0 ? (
109	            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
110	              {inProgressCourses.map((item: any) => {
111	                const course = item.course;
112	                const enrollment = item.enrollment;
113	                const progress = parseInt(enrollment.progress || "0");
114	
115	                return (
116	                  <Card key={enrollment.id} className="hover:shadow-lg transition-shadow">
117	                    <CardHeader>
118	                      {/* Thumbnail */}
119	                      <div className="relative h-40 bg-muted rounded-md mb-4 overflow-hidden">
120	                        {course?.thumbnailUrl ? (
121	                          <img
122	                            src={course.thumbnailUrl}
123	                            alt={course.title}
124	                            className="w-full h-full object-cover"
125	                          />
126	                        ) : (
127	                          <div className="w-full h-full flex items-center justify-center">
128	                            <BookOpen className="h-16 w-16 text-muted-foreground" />
129	                          </div>
130	                        )}
131	                      </div>
132	
133	                      <CardTitle className="line-clamp-2">{course?.title}</CardTitle>
134	                      <CardDescription className="line-clamp-2">
135	                        {course?.description || "Aucune description"}
136	                      </CardDescription>
137	                    </CardHeader>
138	
139	                    <CardContent className="space-y-4">
140	                      {/* Progression */}
141	                      <div className="space-y-2">
142	                        <div className="flex items-center justify-between text-sm">
143	                          <span className="text-muted-foreground">Progression</span>
144	                          <span className="font-medium">{progress}%</span>
145	                        </div>
146	                        <Progress value={progress} />
147	                      </div>
148	
149	                      <Button asChild className="w-full">
150	                        <Link href={`/learn/${course?.id}`}>
151	                          <a className="flex items-center gap-2">
152	                            <PlayCircle className="h-4 w-4" />
153	                            Continuer
154	                          </a>
155	                        </Link>
156	                      </Button>
157	                    </CardContent>
158	                  </Card>
159	                );
160	              })}
161	            </div>
162	          ) : (
163	            <Card>
164	              <CardContent className="flex flex-col items-center justify-center py-12">
165	                <BookOpen className="h-16 w-16 text-muted-foreground mb-4" />
166	                <h3 className="text-lg font-semibold mb-2">Aucune formation en cours</h3>
167	                <p className="text-muted-foreground mb-4 text-center">
168	                  Commencez votre parcours d'apprentissage en vous inscrivant à une formation
169	                </p>
170	                <Button asChild>
171	                  <Link href="/courses">
172	                    <a>Explorer les formations</a>
173	                  </Link>
174	                </Button>
175	              </CardContent>
176	            </Card>
177	          )}
178	        </div>
179	
180	        {/* Certificats */}
181	        {certificates && certificates.length > 0 && (
182	          <div>
183	            <h2 className="text-2xl font-bold mb-4">Mes certificats</h2>
184	            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
185	              {certificates.map((item: any) => (
186	                <Card key={item.certificate.id} className="hover:shadow-lg transition-shadow">
187	                  <CardHeader>
188	                    <div className="flex items-center gap-2 mb-2">
189	                      <Award className="h-5 w-5 text-primary" />
190	                      <Badge>Certificat</Badge>
191	                    </div>
192	                    <CardTitle className="line-clamp-2">{item.course?.title}</CardTitle>
193	                    <CardDescription>
194	                      Obtenu le {new Date(item.certificate.issuedAt || "").toLocaleDateString("fr-FR")}
195	                    </CardDescription>
196	                  </CardHeader>
197	                  <CardContent>
198	                    <Button variant="outline" className="w-full">
199	                      Télécharger
200	                    </Button>
201	                  </CardContent>
202	                </Card>
203	              ))}
204	            </div>
205	          </div>
206	        )}
207	      </div>
208	    </div>
209	  );
210	}
211	
212	