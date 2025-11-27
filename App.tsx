
import React, { useState, useEffect } from 'react';
import { 
  Plus, Play, Download, Trash2, MoveUp, MoveDown, 
  Layout, Type, Image as ImageIcon, BarChart3, Settings,
  ChevronLeft, ChevronRight, X, PanelLeft, PanelRight,
  List, LayoutTemplate
} from 'lucide-react';
import { INITIAL_SLIDES } from './constants';
import { Slide, SlideType } from './types';
import SlideRenderer from './components/SlideRenderer';

// -- Side Menu Component (Defined outside to prevent re-renders) --
interface SideMenuProps {
  menuPosition: 'left' | 'right';
  setMenuPosition: React.Dispatch<React.SetStateAction<'left' | 'right'>>;
  addSlide: (type: SlideType) => void;
  exportJSON: () => void;
  setIsPresenting: (v: boolean) => void;
}

const SideMenu: React.FC<SideMenuProps> = ({ menuPosition, setMenuPosition, addSlide, exportJSON, setIsPresenting }) => (
  <div className="w-16 bg-slate-900 text-slate-300 flex flex-col items-center py-6 gap-6 flex-shrink-0 z-40 shadow-xl border-r border-slate-800">
     {/* Brand Icon */}
     <div className="text-white p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-900/30 mb-2">
        <Layout size={24} strokeWidth={2.5} />
     </div>

     <div className="w-8 h-px bg-slate-700/50" />

     {/* Add Tools */}
     <div className="flex flex-col gap-3 w-full px-2">
         <TooltipButton position={menuPosition} icon={<Type size={20} />} label="Adicionar Título" onClick={() => addSlide('title')} />
         <TooltipButton position={menuPosition} icon={<List size={20} />} label="Adicionar Agenda" onClick={() => addSlide('agenda')} />
         <TooltipButton position={menuPosition} icon={<LayoutTemplate size={20} />} label="Texto e Imagem" onClick={() => addSlide('content_image')} />
         <TooltipButton position={menuPosition} icon={<BarChart3 size={20} />} label="Gráfico" onClick={() => addSlide('chart')} />
     </div>

     <div className="mt-auto w-8 h-px bg-slate-700/50" />

     {/* Actions */}
     <div className="flex flex-col gap-3 w-full px-2 mb-2">
          <TooltipButton 
             position={menuPosition}
             icon={menuPosition === 'left' ? <PanelRight size={20} /> : <PanelLeft size={20} />} 
             label={menuPosition === 'left' ? "Menu à Direita" : "Menu à Esquerda"} 
             onClick={() => setMenuPosition(prev => prev === 'left' ? 'right' : 'left')} 
          />
          <TooltipButton position={menuPosition} icon={<Download size={20} />} label="Exportar JSON" onClick={exportJSON} />
          
          <div className="pt-2">
             <button 
               onClick={() => setIsPresenting(true)}
               className="w-full aspect-square rounded-xl bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg transition-all hover:scale-110 active:scale-95 duration-200"
               title="Apresentar"
             >
               <Play size={20} fill="currentColor" />
             </button>
          </div>
     </div>
  </div>
);

const TooltipButton = ({ icon, label, onClick, position }: { icon: React.ReactNode, label: string, onClick: () => void, position: 'left' | 'right' }) => (
  <button onClick={onClick} className="w-full aspect-square rounded-xl hover:bg-slate-800 flex items-center justify-center group relative transition-colors text-slate-400 hover:text-white">
     {icon}
     <span className={`absolute ${position === 'left' ? 'left-full ml-3' : 'right-full mr-3'} px-2.5 py-1.5 bg-slate-900 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-all ${position === 'left' ? 'translate-x-[-10px] group-hover:translate-x-0' : 'translate-x-[10px] group-hover:translate-x-0'} shadow-xl border border-slate-700/50`}>
       {label}
       <span className={`absolute top-1/2 -translate-y-1/2 border-y-4 border-y-transparent ${position === 'left' ? 'left-0 -translate-x-full border-r-4 border-r-slate-900' : 'right-0 translate-x-full border-l-4 border-l-slate-900'}`}></span>
     </span>
  </button>
);

function App() {
  const [slides, setSlides] = useState<Slide[]>(INITIAL_SLIDES);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);
  const [menuPosition, setMenuPosition] = useState<'left' | 'right'>('left');

  const currentSlide = slides[currentSlideIndex];

  // -- Actions --

  const addSlide = (type: SlideType) => {
    const newSlide: Slide = {
      id: Date.now().toString(),
      type,
      title: 'Novo Slide',
      subtitle: 'Adicione um subtítulo',
      body: 'Clique para editar o texto deste slide.',
      listItems: ['Tópico 1', 'Tópico 2', 'Tópico 3'],
    };

    // Add specific defaults based on type
    if (type === 'chart') {
      newSlide.title = 'Análise de Dados';
      newSlide.chartData = [
        { name: 'Jan', value: 400 }, 
        { name: 'Fev', value: 300 },
        { name: 'Mar', value: 550 },
        { name: 'Abr', value: 480 }
      ];
      newSlide.chartConfig = { type: 'bar', color: '#3b82f6', dataKey: 'value', xAxisKey: 'name' };
    } else if (type === 'content_image') {
      newSlide.imageSrc = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80';
      newSlide.title = 'Conceito Visual';
      newSlide.body = 'Explique o conceito ilustrado na imagem ao lado. A visualização ajuda na retenção do conhecimento.';
    } else if (type === 'title') {
       newSlide.metadata = {
          presenterName: 'Seu Nome',
          department: 'Seu Departamento',
          date: new Date().toLocaleDateString('pt-BR')
       };
    }

    const newSlides = [...slides];
    newSlides.splice(currentSlideIndex + 1, 0, newSlide);
    setSlides(newSlides);
    setCurrentSlideIndex(currentSlideIndex + 1);
  };

  const updateSlide = (id: string, updates: Partial<Slide>) => {
    setSlides(slides.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const deleteSlide = (index: number) => {
    if (slides.length <= 1) return;
    const newSlides = slides.filter((_, i) => i !== index);
    setSlides(newSlides);
    if (currentSlideIndex >= newSlides.length) {
      setCurrentSlideIndex(newSlides.length - 1);
    }
  };

  const moveSlide = (direction: 'up' | 'down') => {
    if (direction === 'up' && currentSlideIndex > 0) {
      const newSlides = [...slides];
      [newSlides[currentSlideIndex], newSlides[currentSlideIndex - 1]] = [newSlides[currentSlideIndex - 1], newSlides[currentSlideIndex]];
      setSlides(newSlides);
      setCurrentSlideIndex(currentSlideIndex - 1);
    } else if (direction === 'down' && currentSlideIndex < slides.length - 1) {
      const newSlides = [...slides];
      [newSlides[currentSlideIndex], newSlides[currentSlideIndex + 1]] = [newSlides[currentSlideIndex + 1], newSlides[currentSlideIndex]];
      setSlides(newSlides);
      setCurrentSlideIndex(currentSlideIndex + 1);
    }
  };

  const exportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(slides, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "apresentacao_academica.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  // -- Keyboard Navigation for Presentation Mode --
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPresenting) return;
      if (e.key === 'ArrowRight' || e.key === 'Space') {
         setCurrentSlideIndex(prev => Math.min(prev + 1, slides.length - 1));
      } else if (e.key === 'ArrowLeft') {
         setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
      } else if (e.key === 'Escape') {
         setIsPresenting(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresenting, slides.length]);


  // -- Presentation Overlay --
  if (isPresenting) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex flex-col">
        <div className="flex-1 relative">
           <SlideRenderer 
              slide={currentSlide} 
              slideIndex={currentSlideIndex} 
              totalSlides={slides.length} 
              mode="present"
           />
           {/* Navigation Hit Areas */}
           <div className="absolute inset-y-0 left-0 w-24 hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-center group" onClick={() => setCurrentSlideIndex(p => Math.max(0, p - 1))}>
              <ChevronLeft className="text-white/20 group-hover:text-white transition-colors" size={48} />
           </div>
           <div className="absolute inset-y-0 right-0 w-24 hover:bg-white/5 transition-colors cursor-pointer flex items-center justify-center group" onClick={() => setCurrentSlideIndex(p => Math.min(slides.length - 1, p + 1))}>
              <ChevronRight className="text-white/20 group-hover:text-white transition-colors" size={48} />
           </div>
        </div>
        <div className="h-12 bg-gray-900 flex items-center justify-between px-6 border-t border-gray-800">
           <span className="text-gray-400 text-sm font-medium">Apresentando: {currentSlideIndex + 1}/{slides.length}</span>
           <button onClick={() => setIsPresenting(false)} className="text-white hover:text-red-400 flex items-center gap-2 text-sm font-medium transition-colors">
             <X size={16} /> Sair
           </button>
        </div>
      </div>
    );
  }

  // -- Editor Interface --
  return (
    <div className={`flex h-screen w-full bg-slate-100 overflow-hidden font-sans text-slate-900 ${menuPosition === 'right' ? 'flex-row-reverse' : 'flex-row'}`}>
      
      <SideMenu 
        menuPosition={menuPosition}
        setMenuPosition={setMenuPosition}
        addSlide={addSlide}
        exportJSON={exportJSON}
        setIsPresenting={setIsPresenting}
      />
      
      {/* 1. Slide List Sidebar */}
      <div className="w-64 bg-white border-x border-slate-200 flex flex-col flex-shrink-0 z-20">
        <div className="h-16 border-b border-slate-100 flex items-center justify-between px-4 bg-slate-50/80 backdrop-blur-sm">
           <span className="font-bold text-slate-700 text-xs uppercase tracking-wider">Slides ({slides.length})</span>
           <div className="flex bg-slate-200/50 rounded-lg p-1 gap-1">
              <button 
                onClick={() => moveSlide('up')} 
                disabled={currentSlideIndex === 0} 
                className="p-1.5 hover:bg-white rounded-md shadow-sm disabled:opacity-30 disabled:shadow-none transition-all text-slate-600"
                title="Mover para cima"
              >
                <MoveUp size={14}/>
              </button>
              <button 
                onClick={() => moveSlide('down')} 
                disabled={currentSlideIndex === slides.length - 1} 
                className="p-1.5 hover:bg-white rounded-md shadow-sm disabled:opacity-30 disabled:shadow-none transition-all text-slate-600"
                title="Mover para baixo"
              >
                <MoveDown size={14}/>
              </button>
           </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
           {slides.map((slide, idx) => (
             <div 
                key={slide.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`p-3 rounded-xl border-2 cursor-pointer transition-all group relative ${
                  idx === currentSlideIndex 
                    ? 'border-blue-500 bg-blue-50/50 shadow-md ring-1 ring-blue-200' 
                    : 'border-transparent hover:border-slate-200 hover:bg-slate-50'
                }`}
             >
                <div className="flex justify-between items-center mb-2">
                   <div className={`text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center ${idx === currentSlideIndex ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-400'}`}>
                     {idx + 1}
                   </div>
                   {idx === currentSlideIndex && (
                     <button onClick={(e) => { e.stopPropagation(); deleteSlide(idx); }} className="text-slate-400 hover:text-red-500 transition-colors p-1 hover:bg-red-50 rounded">
                        <Trash2 size={13} />
                     </button>
                   )}
                </div>
                {/* Mini Preview Thumbnail */}
                <div className="w-full aspect-video bg-white border border-slate-100 rounded-lg overflow-hidden flex items-center justify-center shadow-sm">
                   <div className="text-[9px] text-slate-400 font-medium uppercase tracking-wider px-2 text-center truncate w-full">
                     {slide.title}
                   </div>
                </div>
             </div>
           ))}
           
           <div className="flex justify-center pt-4 pb-8">
              <button onClick={() => addSlide('content_image')} className="flex items-center gap-2 text-xs font-bold text-blue-600/80 hover:text-blue-700 uppercase tracking-widest hover:bg-blue-50 px-4 py-2.5 rounded-full border border-blue-100 hover:border-blue-200 transition-all">
                 <Plus size={14} /> Novo Slide
              </button>
           </div>
        </div>
      </div>

      {/* 2. Main Stage: Editor/Preview */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-100/50 relative">
        <div className="absolute inset-0 flex items-center justify-center p-8 lg:p-12 overflow-auto">
           <div className="aspect-video w-full max-w-6xl bg-white shadow-2xl shadow-slate-200/50 rounded-xl overflow-hidden ring-1 ring-slate-900/5 transition-all duration-300">
              <SlideRenderer 
                slide={currentSlide} 
                slideIndex={currentSlideIndex} 
                totalSlides={slides.length} 
              />
           </div>
        </div>
      </div>

      {/* 3. Properties Panel */}
      <div className="w-80 bg-white border-x border-slate-200 flex flex-col flex-shrink-0 overflow-y-auto z-20">
         <div className="h-16 border-b border-slate-100 bg-slate-50/80 backdrop-blur-sm flex items-center px-6">
            <h2 className="font-bold text-slate-700 flex items-center gap-2 text-sm uppercase tracking-wider">
               <Settings size={16} /> Propriedades
            </h2>
         </div>
         
         <div className="p-6 space-y-8">
            {/* Common Fields */}
            <div className="space-y-4">
               <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Título do Slide</label>
                  <input 
                      type="text" 
                      value={currentSlide.title} 
                      onChange={(e) => updateSlide(currentSlide.id, { title: e.target.value })}
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-700 font-medium"
                      placeholder="Digite o título..."
                  />
               </div>
               
               {currentSlide.subtitle !== undefined && (
                 <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Subtítulo</label>
                    <textarea 
                       value={currentSlide.subtitle} 
                       onChange={(e) => updateSlide(currentSlide.id, { subtitle: e.target.value })}
                       className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all h-20 resize-none text-slate-600"
                       placeholder="Digite o subtítulo..."
                    />
                 </div>
               )}

               {currentSlide.body !== undefined && (
                 <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Texto Principal</label>
                    <textarea 
                       value={currentSlide.body} 
                       onChange={(e) => updateSlide(currentSlide.id, { body: e.target.value })}
                       className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all h-32 resize-none text-slate-600 leading-relaxed"
                       placeholder="Digite o conteúdo..."
                    />
                 </div>
               )}
            </div>

            {/* List Items Editor */}
            {currentSlide.listItems && (
               <div className="space-y-3 pt-2 border-t border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase">Lista de Itens</label>
                  <div className="space-y-2">
                     {currentSlide.listItems.map((item, i) => (
                        <div key={i} className="flex gap-2">
                           <div className="w-1.5 rounded-full bg-blue-200 my-2 flex-shrink-0" />
                           <input 
                              type="text" 
                              value={item}
                              onChange={(e) => {
                                 const newList = [...(currentSlide.listItems || [])];
                                 newList[i] = e.target.value;
                                 updateSlide(currentSlide.id, { listItems: newList });
                              }}
                              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-md text-sm focus:outline-none focus:border-blue-400 transition-colors"
                           />
                        </div>
                     ))}
                     <button 
                        onClick={() => updateSlide(currentSlide.id, { listItems: [...currentSlide.listItems!, "Novo Item"] })}
                        className="text-xs text-blue-600 font-bold hover:bg-blue-50 px-3 py-2 rounded-lg transition-colors flex items-center gap-1 w-full justify-center border border-dashed border-blue-200 mt-2"
                     >
                        <Plus size={12} /> Adicionar Item
                     </button>
                  </div>
               </div>
            )}

            {/* Image Editor */}
            {currentSlide.imageSrc !== undefined && (
               <div className="space-y-3 pt-2 border-t border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                     <ImageIcon size={14} /> Imagem
                  </label>
                  <input 
                     type="text" 
                     value={currentSlide.imageSrc} 
                     onChange={(e) => updateSlide(currentSlide.id, { imageSrc: e.target.value })}
                     className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-500 focus:outline-none focus:border-blue-500 transition-all truncate"
                     placeholder="URL da imagem (https://...)"
                  />
                  <div className="relative w-full aspect-video bg-slate-100 rounded-lg overflow-hidden border border-slate-200 shadow-inner group">
                     {currentSlide.imageSrc ? (
                        <img src={currentSlide.imageSrc} className="w-full h-full object-cover" alt="Preview" />
                     ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-slate-300">
                           <ImageIcon size={32} />
                        </div>
                     )}
                     <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-medium">
                        Preview
                     </div>
                  </div>
               </div>
            )}

            {/* Chart Editor */}
            {currentSlide.chartData && (
               <div className="space-y-4 pt-4 border-t border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase flex items-center gap-2">
                     <BarChart3 size={14} /> Configuração do Gráfico
                  </label>
                  
                  <div className="grid grid-cols-2 gap-3">
                     <select 
                        value={currentSlide.chartConfig?.type}
                        onChange={(e) => updateSlide(currentSlide.id, { chartConfig: { ...currentSlide.chartConfig!, type: e.target.value as any } })}
                        className="px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:outline-none focus:border-blue-500"
                     >
                        <option value="area">Área</option>
                        <option value="bar">Barra</option>
                        <option value="line">Linha</option>
                     </select>
                     <div className="relative">
                        <input 
                           type="color" 
                           value={currentSlide.chartConfig?.color}
                           onChange={(e) => updateSlide(currentSlide.id, { chartConfig: { ...currentSlide.chartConfig!, color: e.target.value } })}
                           className="w-full h-full absolute opacity-0 cursor-pointer z-10"
                        />
                        <div className="w-full h-full border border-slate-200 rounded-lg flex items-center gap-2 px-2 bg-white">
                           <div className="w-4 h-4 rounded-full border border-slate-200 shadow-sm" style={{ backgroundColor: currentSlide.chartConfig?.color }}></div>
                           <span className="text-xs text-slate-500 font-mono">{currentSlide.chartConfig?.color}</span>
                        </div>
                     </div>
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                     {currentSlide.chartData.map((data, i) => (
                        <div key={i} className="flex gap-2 items-center">
                           <input 
                              type="text" 
                              value={data.name} 
                              onChange={(e) => {
                                 const newData = [...currentSlide.chartData!];
                                 newData[i].name = e.target.value;
                                 updateSlide(currentSlide.id, { chartData: newData });
                              }}
                              className="w-1/2 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white transition-colors"
                              placeholder="Eixo X"
                           />
                           <input 
                              type="number" 
                              value={data.value} 
                              onChange={(e) => {
                                 const newData = [...currentSlide.chartData!];
                                 newData[i].value = Number(e.target.value);
                                 updateSlide(currentSlide.id, { chartData: newData });
                              }}
                              className="w-1/2 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs focus:bg-white transition-colors"
                              placeholder="Valor"
                           />
                        </div>
                     ))}
                  </div>
                  <button 
                        onClick={() => updateSlide(currentSlide.id, { chartData: [...currentSlide.chartData!, { name: 'Novo', value: 50 }] })}
                        className="text-xs text-blue-600 font-bold hover:underline w-full text-center py-2"
                     >
                        + Adicionar Ponto
                  </button>
               </div>
            )}

            {/* Metadata Editor */}
            {currentSlide.metadata && (
               <div className="space-y-4 pt-4 border-t border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase">Metadados</label>
                  {Object.entries(currentSlide.metadata).map(([key, val]) => (
                     <div key={key}>
                        <label className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1 block">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
                        <input 
                           type="text" 
                           value={val as string}
                           onChange={(e) => {
                              const newMeta = { ...currentSlide.metadata, [key]: e.target.value };
                              updateSlide(currentSlide.id, { metadata: newMeta });
                           }}
                           className="w-full px-3 py-2 border border-slate-200 rounded-md text-sm text-slate-600 bg-slate-50 focus:bg-white transition-colors"
                        />
                     </div>
                  ))}
               </div>
            )}

         </div>
      </div>
    </div>
  );
}

export default App;
