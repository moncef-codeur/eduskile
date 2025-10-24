import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, Play, CheckCircle, XCircle, Award, BookOpen, FileText, ClipboardList, Brain, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CourseDemo() {
  const [activeTab, setActiveTab] = useState<'video' | 'content' | 'exercises' | 'quiz'>('video');
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: string }>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [exerciseAnswers, setExerciseAnswers] = useState<{ [key: number]: string }>({});
  const [freeTimeRemaining, setFreeTimeRemaining] = useState(300); // 5 minutes = 300 secondes
  const [showPaywall, setShowPaywall] = useState(false);

  // Décompte du temps gratuit
  useEffect(() => {
    const timer = setInterval(() => {
      setFreeTimeRemaining((prev) => {
        if (prev <= 1) {
          setShowPaywall(true);
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const quizQuestions = [
    {
      id: 1,
      question: "Quel est le type de données de la variable x = 42 ?",
      options: ["string", "int", "float", "bool"],
      correct: "int",
      explanation: "42 est un nombre entier, donc son type est 'int' (integer)."
    },
    {
      id: 2,
      question: "Comment déclarer une chaîne de caractères en Python ?",
      options: ["x = 'Hello'", "x = (Hello)", "x = [Hello]", "x = {Hello}"],
      correct: "x = 'Hello'",
      explanation: "Les chaînes de caractères se déclarent avec des guillemets simples ou doubles."
    },
    {
      id: 3,
      question: "Que retourne type(3.14) ?",
      options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'decimal'>"],
      correct: "<class 'float'>",
      explanation: "3.14 est un nombre à virgule flottante, donc type() retourne 'float'."
    },
    {
      id: 4,
      question: "Quelle est la valeur de bool(0) ?",
      options: ["True", "False", "0", "None"],
      correct: "False",
      explanation: "En Python, 0 est considéré comme False, tous les autres nombres sont True."
    }
  ];

  const calculateScore = () => {
    let correct = 0;
    quizQuestions.forEach(q => {
      if (quizAnswers[q.id] === q.correct) correct++;
    });
    return (correct / quizQuestions.length) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/">
                  <a className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Retour à l'accueil
                  </a>
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Introduction à Python - Variables et Types</h1>
                <p className="text-sm text-gray-600">Formation Python • 45 min</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Badge temps gratuit restant */}
              {!showPaywall && freeTimeRemaining > 0 && (
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg animate-pulse">
                  <p className="text-xs font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Essai Gratuit
                  </p>
                  <p className="text-lg font-bold">{formatTime(freeTimeRemaining)}</p>
                </div>
              )}
              <div className="text-right">
                <p className="text-sm text-gray-600">Progression</p>
                <p className="text-lg font-bold text-blue-600">25%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-violet-600 transition-all duration-500"
              style={{ width: '25%' }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-[73px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('video')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'video'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Play className="w-4 h-4" />
              Vidéo avec Avatar
            </button>
            <button
              onClick={() => setActiveTab('content')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'content'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              Contenu du Cours
            </button>
            <button
              onClick={() => setActiveTab('exercises')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'exercises'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <FileText className="w-4 h-4" />
              Exercices Pratiques
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                activeTab === 'quiz'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <ClipboardList className="w-4 h-4" />
              Quiz d'Évaluation
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Video Tab */}
        {activeTab === 'video' && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="aspect-video bg-gradient-to-br from-blue-600 to-violet-600 rounded-lg mb-6 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="relative z-10 text-center text-white">
                <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mx-auto mb-4">
                  <Play className="w-12 h-12" />
                </div>
                <p className="text-xl font-bold mb-2">Vidéo du Cours avec Avatar IA</p>
                <p className="text-sm opacity-90">Cliquez pour lancer la vidéo (15 min)</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                <Brain className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Avatar IA Adaptatif</h4>
                  <p className="text-sm text-gray-600">
                    Notre avatar intelligent s'adapte à votre niveau et votre rythme d'apprentissage. 
                    Il détecte vos difficultés et ajuste ses explications en temps réel.
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-blue-600">HD/4K</p>
                  <p className="text-sm text-gray-600">Qualité vidéo</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-violet-600">15 min</p>
                  <p className="text-sm text-gray-600">Durée</p>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-pink-600">FR/EN</p>
                  <p className="text-sm text-gray-600">Sous-titres</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Les Variables et Types de Données en Python</h2>
            
            <div className="prose max-w-none">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction aux Variables</h3>
              <p className="text-gray-700 mb-4">
                Une variable en Python est un espace mémoire qui stocke une valeur. Contrairement à d'autres langages, 
                Python est dynamiquement typé, ce qui signifie que vous n'avez pas besoin de déclarer le type de la variable.
              </p>
              
              <div className="bg-gray-900 text-gray-100 p-6 rounded-lg mb-6 font-mono text-sm">
                <code>
                  # Déclaration de variables<br/>
                  nom = "Alice"  # String (chaîne de caractères)<br/>
                  age = 25       # Integer (nombre entier)<br/>
                  taille = 1.75  # Float (nombre à virgule)<br/>
                  est_etudiant = True  # Boolean (booléen)
                </code>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">2. Les Types de Données Principaux</h3>
              
              <div className="space-y-4 mb-6">
                <div className="border-l-4 border-blue-600 pl-4 py-2">
                  <h4 className="font-bold text-lg">String (str)</h4>
                  <p className="text-gray-700">Chaînes de caractères entre guillemets simples ou doubles.</p>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">message = "Bonjour Python!"</code>
                </div>
                
                <div className="border-l-4 border-violet-600 pl-4 py-2">
                  <h4 className="font-bold text-lg">Integer (int)</h4>
                  <p className="text-gray-700">Nombres entiers positifs ou négatifs.</p>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">compteur = 42</code>
                </div>
                
                <div className="border-l-4 border-pink-600 pl-4 py-2">
                  <h4 className="font-bold text-lg">Float (float)</h4>
                  <p className="text-gray-700">Nombres à virgule flottante.</p>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">prix = 19.99</code>
                </div>
                
                <div className="border-l-4 border-green-600 pl-4 py-2">
                  <h4 className="font-bold text-lg">Boolean (bool)</h4>
                  <p className="text-gray-700">Valeurs True ou False.</p>
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm">est_actif = True</code>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">3. Vérifier le Type d'une Variable</h3>
              <p className="text-gray-700 mb-4">
                Utilisez la fonction <code className="bg-gray-100 px-2 py-1 rounded">type()</code> pour connaître le type d'une variable :
              </p>
              
              <div className="bg-gray-900 text-gray-100 p-6 rounded-lg mb-6 font-mono text-sm">
                <code>
                  x = 42<br/>
                  print(type(x))  # &lt;class 'int'&gt;<br/><br/>
                  
                  y = "Hello"<br/>
                  print(type(y))  # &lt;class 'str'&gt;<br/><br/>
                  
                  z = 3.14<br/>
                  print(type(z))  # &lt;class 'float'&gt;
                </code>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-lg">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Award className="w-5 h-5 text-blue-600" />
                  Points Clés à Retenir
                </h4>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  <li>Python est dynamiquement typé (pas besoin de déclarer le type)</li>
                  <li>Les variables peuvent changer de type pendant l'exécution</li>
                  <li>Utilisez des noms de variables descriptifs (snake_case)</li>
                  <li>La fonction type() permet de vérifier le type d'une variable</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Exercises Tab */}
        {activeTab === 'exercises' && (
          <div className="space-y-6">
            {[1, 2, 3].map((num) => (
              <div key={num} className="bg-white rounded-lg shadow-lg p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Exercice {num}</h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    Débutant
                  </span>
                </div>
                
                <p className="text-gray-700 mb-6">
                  {num === 1 && "Créez une variable 'prenom' contenant votre prénom et affichez-la avec print()."}
                  {num === 2 && "Déclarez deux variables 'a' et 'b' avec les valeurs 10 et 20, puis calculez leur somme."}
                  {num === 3 && "Créez une variable booléenne 'majeur' qui vaut True si l'âge est >= 18, False sinon."}
                </p>
                
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg mb-4 font-mono text-sm">
                  <textarea
                    className="w-full bg-transparent border-none outline-none resize-none"
                    rows={4}
                    placeholder="# Écrivez votre code ici..."
                    value={exerciseAnswers[num] || ''}
                    onChange={(e) => setExerciseAnswers({...exerciseAnswers, [num]: e.target.value})}
                  />
                </div>
                
                <div className="flex gap-3">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <Play className="w-4 h-4 mr-2" />
                    Exécuter le Code
                  </Button>
                  <Button variant="outline">
                    Voir la Solution
                  </Button>
                  <Button variant="ghost">
                    <Brain className="w-4 h-4 mr-2" />
                    Indice
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Quiz d'Évaluation</h2>
              <p className="text-gray-600">
                Testez vos connaissances sur les variables et types de données. 
                Score minimum requis : <strong>75%</strong>
              </p>
            </div>

            <div className="space-y-6 mb-8">
              {quizQuestions.map((q) => (
                <div key={q.id} className="border rounded-lg p-6">
                  <h4 className="font-bold text-lg mb-4">
                    Question {q.id}: {q.question}
                  </h4>
                  <div className="space-y-3">
                    {q.options.map((option) => (
                      <label
                        key={option}
                        className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          quizAnswers[q.id] === option
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        } ${
                          quizSubmitted && option === q.correct
                            ? 'border-green-600 bg-green-50'
                            : ''
                        } ${
                          quizSubmitted && quizAnswers[q.id] === option && option !== q.correct
                            ? 'border-red-600 bg-red-50'
                            : ''
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${q.id}`}
                          value={option}
                          checked={quizAnswers[q.id] === option}
                          onChange={(e) => setQuizAnswers({...quizAnswers, [q.id]: e.target.value})}
                          disabled={quizSubmitted}
                          className="mr-3"
                        />
                        <span className="font-mono text-sm">{option}</span>
                        {quizSubmitted && option === q.correct && (
                          <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />
                        )}
                        {quizSubmitted && quizAnswers[q.id] === option && option !== q.correct && (
                          <XCircle className="w-5 h-5 text-red-600 ml-auto" />
                        )}
                      </label>
                    ))}
                  </div>
                  {quizSubmitted && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-700">
                        <strong>Explication :</strong> {q.explanation}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {!quizSubmitted ? (
              <Button
                onClick={() => setQuizSubmitted(true)}
                disabled={Object.keys(quizAnswers).length < quizQuestions.length}
                className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 py-6 text-lg"
              >
                Valider mes Réponses
              </Button>
            ) : (
              <div className="text-center">
                <div className={`inline-block px-8 py-6 rounded-lg ${
                  calculateScore() >= 75 ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <p className="text-sm text-gray-600 mb-2">Votre Score</p>
                  <p className={`text-5xl font-black mb-2 ${
                    calculateScore() >= 75 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {calculateScore()}%
                  </p>
                  <p className="text-sm font-medium">
                    {calculateScore() >= 75 ? (
                      <span className="text-green-700 flex items-center gap-2 justify-center">
                        <CheckCircle className="w-5 h-5" />
                        Félicitations ! Quiz réussi
                      </span>
                    ) : (
                      <span className="text-red-700 flex items-center gap-2 justify-center">
                        <XCircle className="w-5 h-5" />
                        Score insuffisant (75% requis)
                      </span>
                    )}
                  </p>
                </div>
                <Button
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  variant="outline"
                  className="mt-6"
                >
                  Recommencer le Quiz
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Popup Paywall */}
      {showPaywall && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-violet-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-10 h-10 text-white" />
              </div>
              
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Votre essai gratuit est terminé !
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                Vous avez utilisé vos <strong>5 minutes gratuites</strong>. Passez à Premium pour continuer à apprendre et débloquer :
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Accès Illimité</h4>
                    <p className="text-sm text-gray-600">205 formations complètes sans limite de temps</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-violet-50 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-violet-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Avatars Vidéos HD</h4>
                    <p className="text-sm text-gray-600">Instructeurs virtuels en haute définition</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-pink-50 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-pink-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Chat Tuteur 24/7</h4>
                    <p className="text-sm text-gray-600">Support IA personnalisé à tout moment</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-gray-900">Certificats Reconnus</h4>
                    <p className="text-sm text-gray-600">Validez vos compétences officiellement</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-xl p-6 mb-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-sm opacity-90">Offre Spéciale</p>
                    <p className="text-3xl font-black">29€/mois</p>
                    <p className="text-sm opacity-90">ou 290€/an (économisez 58€)</p>
                  </div>
                  <div className="text-right">
                    <p className="text-5xl font-black">-50%</p>
                    <p className="text-sm opacity-90">Premier mois</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button asChild className="flex-1 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 py-6 text-lg">
                  <Link href="/pricing">
                    <a>Passer à Premium</a>
                  </Link>
                </Button>
                <Button asChild variant="outline" className="flex-1 py-6 text-lg">
                  <Link href="/courses">
                    <a>Retour au Catalogue</a>
                  </Link>
                </Button>
              </div>

              <p className="text-sm text-gray-500 mt-6">
                ✓ Sans engagement • ✓ Annulation à tout moment • ✓ Garantie satisfait ou remboursé 14 jours
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

