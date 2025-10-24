Text file: AdminLogin.tsx
Latest content with line numbers:
1	import { useState } from "react";
2	import { useLocation } from "wouter";
3	import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
4	import { Button } from "@/components/ui/button";
5	import { Input } from "@/components/ui/input";
6	import { Label } from "@/components/ui/label";
7	import { Alert, AlertDescription } from "@/components/ui/alert";
8	import { Spinner } from "@/components/ui/spinner";
9	import { AlertCircle, Lock } from "lucide-react";
10	import { trpc } from "@/lib/trpc";
11	import { toast } from "sonner";
12	
13	export default function AdminLogin() {
14	  const [, navigate] = useLocation();
15	  const [email, setEmail] = useState("");
16	  const [password, setPassword] = useState("");
17	  const [error, setError] = useState<string | null>(null);
18	
19	  const loginMutation = trpc.auth.login.useMutation();
20	
21	  const handleSubmit = async (e: React.FormEvent) => {
22	    e.preventDefault();
23	    setError(null);
24	
25	    if (!email || !password) {
26	      setError("Veuillez remplir tous les champs");
27	      return;
28	    }
29	
30	    try {
31	      const result = await loginMutation.mutateAsync({
32	        email,
33	        password,
34	      });
35	
36	      if (!result.success) {
37	        setError(result.message || "Erreur de connexion");
38	        return;
39	      }
40	
41	      // Vérifier que l'utilisateur est admin
42	      if (result.user?.role !== "admin") {
43	        setError("Accès administrateur refusé. Vous n'avez pas les permissions nécessaires.");
44	        return;
45	      }
46	
47	      toast.success("Connecté avec succès");
48	      navigate("/admin/dashboard");
49	    } catch (err) {
50	      console.error("Login error:", err);
51	      const errorMessage =
52	        err instanceof Error ? err.message : "Erreur lors de la connexion";
53	      setError(errorMessage);
54	      toast.error(errorMessage);
55	    }
56	  };
57	
58	  return (
59	    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center p-4">
60	      <div className="w-full max-w-md">
61	        <Card className="border-0 shadow-2xl">
62	          <CardHeader className="bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-t-lg">
63	            <div className="flex items-center gap-3 mb-2">
64	              <Lock className="h-6 w-6" />
65	              <CardTitle className="text-2xl">Espace Administrateur</CardTitle>
66	            </div>
67	            <p className="text-gray-300 text-sm">
68	              Connectez-vous pour accéder au back-office
69	            </p>
70	          </CardHeader>
71	
72	          <CardContent className="pt-8">
73	            {error && (
74	              <Alert variant="destructive" className="mb-6">
75	                <AlertCircle className="h-4 w-4" />
76	                <AlertDescription>{error}</AlertDescription>
77	              </Alert>
78	            )}
79	
80	            <form onSubmit={handleSubmit} className="space-y-5">
81	              <div className="space-y-2">
82	                <Label htmlFor="email" className="text-gray-700 font-medium">
83	                  Email
84	                </Label>
85	                <Input
86	                  id="email"
87	                  type="email"
88	                  placeholder="admin@eduskile.com"
89	                  value={email}
90	                  onChange={(e) => setEmail(e.target.value)}
91	                  disabled={loginMutation.isPending}
92	                  className="border-gray-300 focus:border-gray-900 focus:ring-gray-900"
93	                />
94	              </div>
95	
96	              <div className="space-y-2">
97	                <Label htmlFor="password" className="text-gray-700 font-medium">
98	                  Mot de passe
99	                </Label>
100	                <Input
101	                  id="password"
102	                  type="password"
103	                  placeholder="••••••••"
104	                  value={password}
105	                  onChange={(e) => setPassword(e.target.value)}
106	                  disabled={loginMutation.isPending}
107	                  className="border-gray-300 focus:border-gray-900 focus:ring-gray-900"
108	                />
109	              </div>
110	
111	              <Button
112	                type="submit"
113	                disabled={loginMutation.isPending}
114	                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-medium py-2 h-10"
115	              >
116	                {loginMutation.isPending ? (
117	                  <>
118	                    <Spinner className="mr-2 h-4 w-4" />
119	                    Connexion en cours...
120	                  </>
121	                ) : (
122	                  "Se connecter"
123	                )}
124	              </Button>
125	            </form>
126	
127	            <div className="mt-6 pt-6 border-t border-gray-200">
128	              <p className="text-center text-gray-600 text-sm">
129	                Vous n'êtes pas administrateur ?{" "}
130	                <a
131	                  href="/"
132	                  className="text-gray-900 font-medium hover:underline"
133	                >
134	                  Retour à l'accueil
135	                </a>
136	              </p>
137	            </div>
138	
139	            <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
140	              <p className="text-xs text-blue-700">
141	                <strong>Note:</strong> Seuls les administrateurs peuvent accéder
142	                à cet espace. Utilisez vos identifiants administrateur pour vous
143	                connecter.
144	              </p>
145	            </div>
146	          </CardContent>
147	        </Card>
148	      </div>
149	    </div>
150	  );
151	}
152	
153	