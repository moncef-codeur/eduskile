import { useState, useEffect } from 'react';
import { useParams, Link } from 'wouter';
import { ArrowLeft, Play, CheckCircle, XCircle, Award, BookOpen, FileText, ClipboardList, Brain } from 'lucide-react';

export default function CourseLesson() {
  const { courseId, lessonId } = useParams();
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

  // Données de démonstration pour le cours "Introduction à Python"
  const course = {
    id: 'FR-001',
    title: 'Introduction à la Programmation Python',
    lesson: {
      id: 'lesson-1',
      title: 'Les Variables et Types de Données',
      duration: '25 minutes',
      progress: 45,
      videoUrl: 'https://www.youtube.com/embed/rfscVS0vtbw', // Vidéo Python pour démo
    }
  };

  const lessonContent = {
    introduction: `Dans cette leçon, nous allons explorer les fondamentaux de Python en commençant par les variables et les types de données. Les variables sont des conteneurs qui stockent des valeurs que vous pouvez utiliser et manipuler dans votre code.`,
    sections: [
      {
        title: '1. Qu\'est-ce qu\'une variable ?',
        content: `Une variable en Python est un nom qui fait référence à une valeur stockée en mémoire. Contrairement à d'autres langages, Python est dynamiquement typé, ce qui signifie que vous n'avez pas besoin de déclarer le type de la variable explicitement.`,
        code: `# Déclaration de variables
nom = "Alice"
age = 25
taille = 1.65
est_etudiant = True

print(f"{nom} a {age} ans et mesure {taille}m")`
      },
      {
        title: '2. Les Types de Données Principaux',
        content: `Python supporte plusieurs types de données de base :
        
- **str** (chaîne de caractères) : Pour le texte
- **int** (entier) : Pour les nombres entiers
- **float** (flottant) : Pour les nombres décimaux
- **bool** (booléen) : Pour True ou False
- **list** (liste) : Pour les collections ordonnées
- **dict** (dictionnaire) : Pour les paires clé-valeur`,
        code: `# Exemples de types de données
texte = "Bonjour"           # str
nombre_entier = 42          # int
nombre_decimal = 3.14       # float
vrai_ou_faux = True         # bool
ma_liste = [1, 2, 3, 4]     # list
mon_dict = {"nom": "Bob"}   # dict

# Vérifier le type
print(type(texte))          # <class 'str'>`
      },
      {
        title: '3. Conversion de Types',
        content: `Vous pouvez convertir une variable d'un type à un autre en utilisant des fonctions de conversion.`,
        code: `# Conversion de types
age_str = "25"
age_int = int(age_str)      # Convertir string en int

prix = 19.99
prix_str = str(prix)        # Convertir float en string

nombre = 10
nombre_float = float(nombre) # Convertir int en float

print(f"Type de age_int: {type(age_int)}")`
      }
    ],
    keyPoints: [
      'Les variables stockent des valeurs en mémoire',
      'Python est dynamiquement typé (pas besoin de déclarer le type)',
      'Les types principaux sont : str, int, float, bool, list, dict',
      'Utilisez int(), str(), float() pour convertir les types',
      'La fonction type() permet de vérifier le type d\'une variable'
    ]
  };

  const exercises = [
    {
      id: 1,
      title: 'Exercice 1 : Déclaration de Variables',
      description: 'Créez trois variables : votre prénom (string), votre âge (int) et votre taille en mètres (float). Affichez-les avec print().',
      solution: `prenom = "Marie"
age = 28
taille = 1.70

print(f"Je m'appelle {prenom}, j'ai {age} ans et je mesure {taille}m")`,
      hint: 'Utilisez des noms de variables descriptifs et n\'oubliez pas les guillemets pour les strings.'
    },
    {
      id: 2,
      title: 'Exercice 2 : Conversion de Types',
      description: 'Convertissez la string "123" en entier, puis multipliez-la par 2. Affichez le résultat.',
      solution: `nombre_str = "123"
nombre_int = int(nombre_str)
resultat = nombre_int * 2

print(f"Résultat: {resultat}")  # Affiche: Résultat: 246`,
      hint: 'Utilisez la fonction int() pour convertir une string en entier.'
    },
    {
      id: 3,
      title: 'Exercice 3 : Manipulation de Listes',
      description: 'Créez une liste de 5 nombres, ajoutez un 6ème nombre avec append(), puis affichez la longueur de la liste.',
      solution: `nombres = [10, 20, 30, 40, 50]
nombres.append(60)

print(f"Longueur de la liste: {len(nombres)}")  # Affiche: 6
print(f"Liste complète: {nombres}")`,
      hint: 'Utilisez la méthode .append() et la fonction len() pour obtenir la longueur.'
    }
  ];

  const quiz = [
    {
      id: 1,
      question: 'Quel est le type de la variable suivante : x = "42" ?',
      options: ['int', 'str', 'float', 'bool'],
      correctAnswer: 'str',
      explanation: 'Les guillemets indiquent qu\'il s\'agit d\'une chaîne de caractères (str), pas d\'un nombre.'
    },
    {
      id: 2,
      question: 'Comment convertir la string "3.14" en float ?',
      options: ['int("3.14")', 'float("3.14")', 'str("3.14")', 'bool("3.14")'],
      correctAnswer: 'float("3.14")',
      explanation: 'La fonction float() permet de convertir une string en nombre décimal.'
    },
    {
      id: 3,
      question: 'Que retourne type([1, 2, 3]) ?',
      options: ['<class \'tuple\'>', '<class \'list\'>', '<class \'dict\'>', '<class \'set\'>'],
      correctAnswer: '<class \'list\'>',
      explanation: 'Les crochets [] définissent une liste en Python.'
    },
    {
      id: 4,
      question: 'Quelle est la valeur de x après : x = 5 + 3 * 2 ?',
      options: ['16', '11', '13', '10'],
      correctAnswer: '11',
      explanation: 'Python respecte l\'ordre des opérations : 3 * 2 = 6, puis 5 + 6 = 11.'
    }
  ];

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const getQuizScore = () => {
    let correct = 0;
    quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return { correct, total: quiz.length, percentage: Math.round((correct / quiz.length) * 100) };
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/courses" className="text-blue-600 hover:text-blue-700">
                <ArrowLeft className="w-6 h-6" />
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{course.lesson.title}</h1>
                <p className="text-sm text-gray-600">{course.title} • {course.lesson.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              {/* Badge temps gratuit restant */}
              {!showPaywall && freeTimeRemaining > 0 && (
                <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-lg">
                  <p className="text-xs font-medium">Essai Gratuit</p>
                  <p className="text-lg font-bold">{formatTime(freeTimeRemaining)}</p>
                </div>
              )}
              <div className="text-right">
                <p className="text-sm text-gray-600">Progression</p>
                <p className="text-lg font-bold text-blue-600">{course.lesson.progress}%</p>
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
              className="h-full bg-gradient-to-r from-blue-600 to-violet-600"
              style={{ width: `${course.lesson.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('video')}
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${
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
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${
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
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${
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
              className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center gap-2 ${
                activeTab === 'quiz'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Brain className="w-4 h-4" />
              Quiz d'Évaluation
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Video Tab */}
        {activeTab === 'video' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="aspect-video bg-black">
                <iframe
                  width="100%"
                  height="100%"
                  src={course.lesson.videoUrl}
                  title="Cours vidéo"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                    AI
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Avatar IA - Professeur Python</h3>
                    <p className="text-gray-600 mb-4">
                      Bonjour ! Je suis votre instructeur virtuel pour ce cours de Python. Je vais vous guider pas à pas dans l'apprentissage des variables et des types de données. N'hésitez pas à mettre en pause et à revoir les sections si nécessaire.
                    </p>
                    <div className="flex gap-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                                <span>Adapté à votre niveau</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Explications claires</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Exemples pratiques</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Fonctionnalités IA Avancées
              </h4>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span><strong>Adaptation automatique :</strong> L'avatar ajuste son rythme selon votre progression</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span><strong>Détection de difficulté :</strong> Si vous bloquez, l'IA propose des explications supplémentaires</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span><strong>Exemples personnalisés :</strong> Les exemples s'adaptent à vos centres d'intérêt</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-8">
              <div className="prose max-w-none">
                <p className="text-lg text-gray-700 mb-6">{lessonContent.introduction}</p>

                {lessonContent.sections.map((section, index) => (
                  <div key={index} className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                    <p className="text-gray-700 mb-4 whitespace-pre-line">{section.content}</p>
                    {section.code && (
                      <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                        <pre className="text-green-400 text-sm font-mono">{section.code}</pre>
                      </div>
                    )}
                  </div>
                ))}

                <div className="bg-violet-50 border border-violet-200 rounded-lg p-6 mt-8">
                  <h3 className="text-xl font-bold text-violet-900 mb-4 flex items-center gap-2">
                    <Award className="w-6 h-6" />
                    Points Clés à Retenir
                  </h3>
                  <ul className="space-y-2">
                    {lessonContent.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-3 text-violet-800">
                        <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Exercises Tab */}
        {activeTab === 'exercises' && (
          <div className="space-y-6">
            {exercises.map((exercise) => (
              <div key={exercise.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold flex-shrink-0">
                    {exercise.id}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{exercise.title}</h3>
                    <p className="text-gray-700 mb-4">{exercise.description}</p>

                    <div className="bg-gray-50 rounded-lg p-4 mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Votre code :
                      </label>
                      <textarea
                        className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Écrivez votre code ici..."
                        value={exerciseAnswers[exercise.id] || ''}
                        onChange={(e) => setExerciseAnswers({ ...exerciseAnswers, [exercise.id]: e.target.value })}
                      />
                    </div>

                    <details className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <summary className="cursor-pointer font-medium text-yellow-900 flex items-center gap-2">
                        💡 Indice
                      </summary>
                      <p className="mt-2 text-yellow-800">{exercise.hint}</p>
                    </details>

                    <details className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                      <summary className="cursor-pointer font-medium text-green-900 flex items-center gap-2">
                        ✅ Solution
                      </summary>
                      <div className="mt-2">
                        <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
                          <pre className="text-green-400 text-sm font-mono">{exercise.solution}</pre>
                        </div>
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="font-bold text-blue-900 mb-2">💬 Besoin d'aide ?</h4>
              <p className="text-blue-800 mb-4">
                Notre chat tuteur IA est disponible 24/7 pour répondre à vos questions et vous débloquer si vous êtes coincé sur un exercice.
              </p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                Ouvrir le Chat Tuteur
              </button>
            </div>
          </div>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Quiz d'Évaluation</h2>
              <p className="text-gray-600 mb-6">
                Testez vos connaissances sur les variables et types de données en Python. Vous devez obtenir au moins 75% pour valider cette leçon.
              </p>

              <div className="space-y-6">
                {quiz.map((q) => (
                  <div key={q.id} className="border border-gray-200 rounded-lg p-6">
                    <h3 className="font-bold text-gray-900 mb-4">
                      Question {q.id} : {q.question}
                    </h3>
                    <div className="space-y-3">
                      {q.options.map((option) => (
                        <label
                          key={option}
                          className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer ${
                            quizSubmitted
                              ? option === q.correctAnswer
                                ? 'border-green-500 bg-green-50'
                                : quizAnswers[q.id] === option
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200'
                              : quizAnswers[q.id] === option
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${q.id}`}
                            value={option}
                            checked={quizAnswers[q.id] === option}
                            onChange={(e) => setQuizAnswers({ ...quizAnswers, [q.id]: e.target.value })}
                            disabled={quizSubmitted}
                            className="w-4 h-4"
                          />
                          <span className="flex-1">{option}</span>
                          {quizSubmitted && option === q.correctAnswer && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                          {quizSubmitted && quizAnswers[q.id] === option && option !== q.correctAnswer && (
                            <XCircle className="w-5 h-5 text-red-600" />
                          )}
                        </label>
                      ))}
                    </div>
                    {quizSubmitted && (
                      <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-900">
                          <strong>Explication :</strong> {q.explanation}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!quizSubmitted ? (
                <button
                  onClick={handleQuizSubmit}
                  disabled={Object.keys(quizAnswers).length !== quiz.length}
                  className="mt-6 w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  Soumettre le Quiz
                </button>
              ) : (
                <div className="mt-6 bg-gradient-to-r from-blue-600 to-violet-600 rounded-lg p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Résultat du Quiz</h3>
                      <p className="text-blue-100">
                        Vous avez obtenu {getQuizScore().correct} sur {getQuizScore().total} bonnes réponses
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-5xl font-black">{getQuizScore().percentage}%</div>
                      <div className="text-blue-100">Score</div>
                    </div>
                  </div>
                  {getQuizScore().percentage >= 75 ? (
                    <div className="mt-4 flex items-center gap-2 text-green-100">
                      <Award className="w-6 h-6" />
                      <span className="font-medium">Félicitations ! Vous avez validé cette leçon.</span>
                    </div>
                  ) : (
                    <div className="mt-4 text-yellow-100">
                      <p>Vous devez obtenir au moins 75% pour valider. Révisez le contenu et réessayez !</p>
                    </div>
                  )}
                </div>
              )}
            </div>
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
                <Link href="/pricing" className="flex-1">
                  <button className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white rounded-lg font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                    Passer à Premium
                  </button>
                </Link>
                <Link href="/courses" className="flex-1">
                  <button className="w-full px-8 py-4 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium text-lg transition-all">
                    Retour au Catalogue
                  </button>
                </Link>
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
