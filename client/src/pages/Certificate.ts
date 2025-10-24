import { useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { APP_TITLE } from "@/const";
import { Award, Download, Share2, CheckCircle2, Sparkles } from "lucide-react";

export default function Certificate() {
  const params = useParams();
  const certificateId = params.id;

  // Données simulées du certificat
  const certificate = {
    id: certificateId,
    studentName: "Jean Dupont",
    courseName: "Développement Web Avancé avec React",
    completionDate: new Date().toLocaleDateString("fr-FR", { 
      year: "numeric", 
      month: "long", 
      day: "numeric" 
    }),
    instructorName: "Sophie Martin",
    duration: "40 heures",
    score: "95%",
    certificateNumber: `EDSK-2025-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
  };

  const handleDownload = () => {
    // Simulation du téléchargement
    alert("Le téléchargement du certificat va commencer...");
  };

  const handleShare = () => {
    // Simulation du partage
    alert("Partagez votre certificat sur LinkedIn !");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-full mb-6">
            <Award className="w-5 h-5" />
            <span className="font-semibold">Certificat de réussite</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Félicitations ! 🎉</h1>
          <p className="text-xl text-gray-600">
            Vous avez terminé votre formation avec succès
          </p>
        </div>

        {/* Certificat */}
        <div className="max-w-5xl mx-auto mb-12">
          <Card className="border-8 border-double border-blue-600 shadow-2xl overflow-hidden">
            {/* Fond décoratif */}
            <div className="relative bg-gradient-to-br from-white via-blue-50 to-purple-50 p-16">
              {/* Motifs décoratifs */}
              <div className="absolute top-0 left-0 w-full h-full opacity-5">
                <div className="absolute top-10 left-10 w-32 h-32 bg-blue-600 rounded-full"></div>
                <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-600 rounded-full"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-600 rounded-full"></div>
              </div>

              {/* Contenu */}
              <div className="relative z-10">
                {/* Logo et titre */}
                <div className="text-center mb-12">
                  <div className="inline-flex items-center gap-3 mb-6">
                    <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-xl">
                      <Award className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {APP_TITLE}
                    </h2>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-2xl font-serif text-gray-700">
                    <Sparkles className="w-6 h-6 text-yellow-500" />
                    <span>Certificat de Réussite</span>
                    <Sparkles className="w-6 h-6 text-yellow-500" />
                  </div>
                </div>

                {/* Ligne décorative */}
                <div className="flex items-center justify-center mb-12">
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-600 to-transparent w-full max-w-md"></div>
                </div>

                {/* Texte principal */}
                <div className="text-center space-y-8 mb-12">
                  <p className="text-lg text-gray-600">
                    Décerné à
                  </p>
                  <h3 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {certificate.studentName}
                  </h3>
                  <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                    Pour avoir complété avec succès la formation
                  </p>
                  <h4 className="text-3xl font-bold text-gray-800">
                    {certificate.courseName}
                  </h4>
                </div>

                {/* Détails */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
                  <div className="text-center">
                    <div className="text-sm text-gray-500 mb-1">Date de réussite</div>
                    <div className="font-semibold text-gray-800">{certificate.completionDate}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-500 mb-1">Durée totale</div>
                    <div className="font-semibold text-gray-800">{certificate.duration}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-500 mb-1">Score final</div>
                    <div className="font-semibold text-gray-800 flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      {certificate.score}
                    </div>
                  </div>
                </div>

                {/* Ligne décorative */}
                <div className="flex items-center justify-center mb-12">
                  <div className="h-px bg-gradient-to-r from-transparent via-purple-600 to-transparent w-full max-w-md"></div>
                </div>

                {/* Signatures */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl mx-auto">
                  <div className="text-center">
                    <div className="mb-4">
                      <div className="h-px bg-gray-400 w-48 mx-auto mb-2"></div>
                      <p className="font-semibold text-gray-800">{certificate.instructorName}</p>
                      <p className="text-sm text-gray-500">Instructeur</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="mb-4">
                      <div className="h-px bg-gray-400 w-48 mx-auto mb-2"></div>
                      <p className="font-semibold text-gray-800">Direction {APP_TITLE}</p>
                      <p className="text-sm text-gray-500">Directeur Pédagogique</p>
                    </div>
                  </div>
                </div>

                {/* Numéro de certificat */}
                <div className="text-center mt-12">
                  <p className="text-xs text-gray-500 font-mono">
                    N° de certificat : {certificate.certificateNumber}
                  </p>
                </div>
              </div>

              {/* Sceau */}
              <div className="absolute bottom-8 right-8">
                <div className="relative w-24 h-24">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full opacity-20"></div>
                  <div className="absolute inset-2 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                    <Award className="w-12 h-12 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Actions */}
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              onClick={handleDownload}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8"
            >
              <Download className="w-5 h-5 mr-2" />
              Télécharger le certificat
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={handleShare}
              className="border-2 px-8"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Partager sur LinkedIn
            </Button>
          </div>

          {/* Informations supplémentaires */}
          <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-none shadow-lg p-6">
            <div className="flex items-start gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-3 rounded-lg flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Certificat vérifié et reconnu</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Ce certificat est authentique et peut être vérifié en ligne. Il est reconnu par de nombreuses 
                  entreprises et peut être ajouté à votre profil LinkedIn pour valoriser vos compétences.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

