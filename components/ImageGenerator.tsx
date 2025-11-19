import React, { useState, useRef } from 'react';
import { generateImage, editImage } from '../services/geminiService';
import { SparklesIcon, UploadIcon, DownloadIcon, MagicWandIcon, LayersIcon } from './Icons';

type ImageData = { data: string; mimeType: string; url: string };

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('Abriendo el portal...');
  const [error, setError] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<string>('1:1');
  const [uploadedImage, setUploadedImage] = useState<ImageData | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const aspectRatios = ['1:1', '16:9', '9:16', '4:3', '3:4'];

  const loadingMessages = [
    "Tejiendo las sombras...",
    "Forjando la pesadilla...",
    "Invocando demonios antiguos...",
    "Abriendo la grieta del abismo...",
    "Materializando el miedo puro...",
    "Corrompiendo la realidad...",
    "Escuchando susurros oscuros...",
    "Extrayendo oscuridad del vacío...",
    "La entidad está despertando...",
    "Conectando con el otro lado..."
  ];

  const executeGeneration = async (promptToUse: string, imageToEdit: ImageData | null) => {
    if (!promptToUse.trim() || isLoading) return;

    // Set a random scary message
    setLoadingMessage(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]);
    setIsLoading(true);
    setError(null);

    try {
      let url;
      if (imageToEdit) {
        url = await editImage(promptToUse, imageToEdit);
      } else {
        url = await generateImage(promptToUse, aspectRatio);
      }
      setGeneratedImageUrl(url);
    } catch (err: any) {
      setError(err.message || 'Ocurrió un error inesperado. Intenta con un prompt menos explícito si persiste.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerate = async () => {
    executeGeneration(prompt, uploadedImage);
  };

  const handleCreateVariation = async () => {
    if (!uploadedImage) return;
    // Updated to ensure strong horror transformation as requested
    executeGeneration("Transforma esta imagen en una visión del infierno absoluta. Añade texturas de piel de demonio, fuego oscuro, sombras profundas y un ambiente de pesadilla aterradora. Estilo horror realista.", uploadedImage);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };
  
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        const [header, data] = result.split(',');
        const mimeType = header.match(/:(.*?);/)?.[1] || 'image/jpeg';
        setUploadedImage({ data, mimeType, url: result });
        setGeneratedImageUrl(null); // Clear previous generation
        setError(null);
      };
      reader.onerror = () => {
          setError("Error al leer el archivo.");
      }
      reader.readAsDataURL(file);
    }
  };

  const removeUploadedImage = () => {
      setUploadedImage(null);
      setGeneratedImageUrl(null);
      if(fileInputRef.current) fileInputRef.current.value = "";
  }
  
  const handleDownload = () => {
      if (!generatedImageUrl) return;

      try {
        // Convert Base64 to Blob for reliable download on all devices
        const byteString = atob(generatedImageUrl.split(',')[1]);
        const mimeString = generatedImageUrl.split(',')[0].split(':')[1].split(';')[0];
        const ab = new ArrayBuffer(byteString.length);
        const ia = new Uint8Array(ab);
        for (let i = 0; i < byteString.length; i++) {
            ia[i] = byteString.charCodeAt(i);
        }
        const blob = new Blob([ab], { type: mimeString });
        const url = URL.createObjectURL(blob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `horror_demon_${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch (e) {
        // Fallback logic
        console.error("Blob download failed", e);
        const link = document.createElement('a');
        link.href = generatedImageUrl;
        link.download = `horror_demon_${Date.now()}.jpg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
  }

  const generarPromptTerror = () => {
    // Pure Horror & Demon Prompts
    const sujetos = [
        "Un señor de los demonios con armadura de huesos y fuego", 
        "Una entidad de sombras pura con ojos rojos brillantes", 
        "Un zombi grotesco gritando en la oscuridad", 
        "Baphomet sentado en un trono de calaveras humanas", 
        "Un espectro macabro flotando sobre tumbas abiertas", 
        "Una bruja anciana con piel podrida realizando un ritual",
        "Un monstruo lovecraftiano con tentáculos viscosos",
        "Un payaso asesino con dientes de tiburón y sangre",
        "Un ángel caído con alas negras quemadas"
    ];
    
    const detalles = [
        "sosteniendo un corazón humano palpitante", 
        "emergiendo de un portal de sangre viscosa", 
        "rodeado de almas en pena gritando", 
        "con una sonrisa malévola de oreja a oreja", 
        "con cuernos de obsidiana retorcidos", 
        "llorando sangre negra",
        "envuelto en cadenas oxidadas",
        "con la piel agrietada revelando fuego interior"
    ];
    
    const lugares = [
        "en las profundidades del infierno de Dante", 
        "en un manicomio abandonado lleno de óxido", 
        "en un bosque prohibido con niebla espesa", 
        "en una catacumba oscura y claustrofóbica", 
        "en una iglesia profanada con cruces invertidas", 
        "en un pasillo infinito de pesadilla",
        "en un paisaje post-apocalíptico de ceniza"
    ];
    
    const estilos = [
        "fotografía de terror cinematográfica 8k, iluminación dramática", 
        "estilo arte oscuro de fantasía, hiperrealista y detallado", 
        "estilo body horror grotesco, texturas húmedas y viscerales", 
        "iluminación de alto contraste, sombras profundas (chiaroscuro)", 
        "estilo metraje encontrado (found footage), borroso y aterrador", 
        "estilo pintura al óleo maldita de los años 1800"
    ];

    const getRandomElement = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

    const promptGenerado = `${getRandomElement(sujetos)} ${getRandomElement(detalles)} ${getRandomElement(lugares)}. ${getRandomElement(estilos)}`;
    
    setPrompt(promptGenerado);
  };

  const currentImageToShow = generatedImageUrl || uploadedImage?.url;

  return (
    <div className="flex flex-col h-full animate-fade-in">
      <div className="flex-grow flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-2xl bg-dark-surface rounded-lg shadow-xl shadow-red-900/20 border border-dark-border">
          <div className="p-6">
            <h2 className="text-xl font-semibold text-center text-red-500 mb-4 tracking-widest uppercase">Invocador de Demonios</h2>
            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={uploadedImage ? "Ej: Transforma esto en una pesadilla..." : "Ej: Un demonio antiguo..."}
                className="w-full p-4 pr-12 bg-dark-bg border border-dark-border rounded-lg focus:ring-2 focus:ring-brand-primary focus:outline-none resize-none text-dark-text-secondary placeholder-red-900/50 font-mono"
                rows={3}
                disabled={isLoading}
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-dark-text-secondary mb-2 text-center">Ritual (Relación de Aspecto)</label>
              <div className={`flex justify-center flex-wrap gap-2 ${uploadedImage ? 'opacity-50' : ''}`} title={uploadedImage ? "La relación de aspecto no se puede cambiar al editar una imagen." : ""}>
                {aspectRatios.map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setAspectRatio(ratio)}
                    disabled={isLoading || !!uploadedImage}
                    className={`px-3 py-1.5 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-surface focus:ring-brand-primary ${
                      aspectRatio === ratio && !uploadedImage
                        ? 'bg-brand-primary text-white shadow-[0_0_10px_rgba(220,38,38,0.5)]'
                        : 'bg-dark-bg hover:bg-dark-border text-dark-text-secondary border border-dark-border'
                    } ${!!uploadedImage ? 'cursor-not-allowed' : ''}`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-dark-border pt-4 space-y-4">
               <button
                    onClick={generarPromptTerror}
                    disabled={isLoading}
                    className="w-full flex items-center justify-center bg-brand-secondary/50 hover:bg-brand-secondary text-red-200 hover:text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out border border-red-900/50 group"
                >
                    <MagicWandIcon className="w-5 h-5 mr-2 group-hover:animate-spin" />
                    Invocar Idea Demoníaca
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                    <button
                        onClick={handleUploadClick}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center bg-dark-bg hover:bg-dark-border text-dark-text-secondary font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out border border-dark-border"
                    >
                        <UploadIcon className="w-5 h-5 mr-2" />
                        {uploadedImage ? 'Cambiar Ofrenda' : 'Subir Imagen Base'}
                    </button>
                    {uploadedImage ? (
                      <button
                        onClick={handleCreateVariation}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center bg-dark-bg hover:bg-brand-secondary/30 text-red-400 font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out border border-red-900/30"
                      >
                          <LayersIcon className="w-5 h-5 mr-2" />
                          Variación Maldita
                      </button>
                    ) : (
                      <button
                        onClick={handleGenerate}
                        disabled={isLoading || !prompt.trim()}
                        className="w-full flex items-center justify-center bg-brand-primary hover:bg-red-700 disabled:bg-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out shadow-[0_0_15px_rgba(220,38,38,0.4)] hover:shadow-[0_0_25px_rgba(220,38,38,0.6)]"
                        >
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        {isLoading ? 'Invocando...' : 'Generar Terror'}
                      </button>
                    )}
                </div>
                 {uploadedImage && (
                    <button
                        onClick={handleGenerate}
                        disabled={isLoading || !prompt.trim()}
                        className="w-full flex items-center justify-center bg-brand-primary hover:bg-red-700 disabled:bg-gray-800 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out"
                    >
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        {isLoading ? 'Corrompiendo...' : 'Editar con Prompt'}
                    </button>
                 )}
            </div>
            {error && <p className="text-red-500 mt-4 text-center font-mono bg-red-900/20 p-2 rounded border border-red-900 text-sm">{error}</p>}
          </div>
        </div>
        
        <div className="w-full max-w-2xl mt-6 relative">
          <div className="aspect-square w-full bg-dark-surface rounded-lg border-2 border-dashed border-dark-border flex items-center justify-center overflow-hidden relative group">
            {isLoading ? (
              <div className="text-center text-red-500">
                <div className="animate-pulse-fast">
                    <SparklesIcon className="w-16 h-16 mx-auto text-brand-primary drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]"/>
                </div>
                <p className="mt-4 text-lg font-medium font-mono animate-pulse">{loadingMessage}</p>
                <p className="text-sm text-red-400 mt-2">No mires directamente.</p>
              </div>
            ) : currentImageToShow ? (
              <>
                  <img src={currentImageToShow} alt={prompt} className="object-contain w-full h-full animate-fade-in" />
                  <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_50px_rgba(0,0,0,0.8)]"></div>
              </>
            ) : (
              <div className="text-center text-dark-text-secondary opacity-50">
                <p className="text-lg font-medium">El lienzo está vacío</p>
                <p className="text-sm">Invoca tus miedos para comenzar</p>
              </div>
            )}
          </div>
          {uploadedImage && !isLoading && (
            <button onClick={removeUploadedImage} className="absolute top-2 right-2 bg-red-900 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-700 transition-colors z-10 border border-red-500">
                X
            </button>
          )}
        </div>
         {generatedImageUrl && !isLoading && (
            <div className="w-full max-w-2xl mt-4">
                 <button
                    onClick={handleDownload}
                    className="w-full flex items-center justify-center bg-green-900 hover:bg-green-800 text-green-100 font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out border border-green-700 shadow-[0_0_10px_rgba(20,83,45,0.5)]"
                >
                    <DownloadIcon className="w-5 h-5 mr-2" />
                    Descargar Pesadilla
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;